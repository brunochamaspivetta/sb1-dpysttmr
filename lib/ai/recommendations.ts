'use client'

import { supabase } from '@/lib/supabase/client'

export interface ProductRecommendation {
  produto_id: string
  score: number
  tipo: 'similar' | 'complementar' | 'upsell' | 'cross_sell'
  razao: string
  produto: {
    id: string
    nome: string
    codigo: string
    preco_base: number
    imagem_url?: string
    categoria: string
  }
}

export interface RecommendationContext {
  pagina_atual?: string
  produtos_carrinho?: string[]
  produtos_visualizados?: string[]
  historico_compras?: string[]
  categoria_interesse?: string
  faixa_preco?: { min: number; max: number }
}

class RecommendationEngine {
  // Gerar recomendações personalizadas
  async getRecommendations(
    clienteId: string,
    context: RecommendationContext = {},
    limit: number = 10
  ): Promise<ProductRecommendation[]> {
    try {
      // Buscar recomendações existentes (cache)
      const cachedRecommendations = await this.getCachedRecommendations(clienteId, context)
      
      if (cachedRecommendations.length > 0) {
        return cachedRecommendations.slice(0, limit)
      }

      // Gerar novas recomendações
      const recommendations = await this.generateRecommendations(clienteId, context, limit)
      
      // Salvar no cache
      await this.cacheRecommendations(clienteId, recommendations, context)
      
      return recommendations
    } catch (error) {
      console.error('Erro ao gerar recomendações:', error)
      return []
    }
  }

  // Recomendações baseadas em produtos similares
  async getSimilarProducts(
    produtoId: string,
    clienteId?: string,
    limit: number = 5
  ): Promise<ProductRecommendation[]> {
    try {
      const { data: produto, error } = await supabase
        .from('produtos')
        .select('categoria, subcategoria, marca, preco_base')
        .eq('id', produtoId)
        .single()

      if (error || !produto) return []

      // Buscar produtos similares
      const { data: produtosSimilares, error: similarError } = await supabase
        .from('produtos')
        .select('id, nome, codigo, preco_base, categoria, imagens')
        .eq('categoria', produto.categoria)
        .neq('id', produtoId)
        .eq('ativo', true)
        .limit(limit * 2) // Buscar mais para filtrar

      if (similarError || !produtosSimilares) return []

      // Calcular score de similaridade
      const recommendations: ProductRecommendation[] = produtosSimilares
        .map(p => ({
          produto_id: p.id,
          score: this.calculateSimilarityScore(produto, p),
          tipo: 'similar' as const,
          razao: `Produto similar na categoria ${p.categoria}`,
          produto: {
            id: p.id,
            nome: p.nome,
            codigo: p.codigo,
            preco_base: p.preco_base,
            imagem_url: p.imagens?.[0],
            categoria: p.categoria
          }
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)

      // Salvar recomendações
      await this.saveRecommendations(recommendations, clienteId)

      return recommendations
    } catch (error) {
      console.error('Erro ao buscar produtos similares:', error)
      return []
    }
  }

  // Recomendações complementares (cross-sell)
  async getComplementaryProducts(
    produtoIds: string[],
    clienteId?: string,
    limit: number = 5
  ): Promise<ProductRecommendation[]> {
    try {
      // Buscar produtos frequentemente comprados juntos
      const { data: coOccurrences, error } = await supabase
        .rpc('get_frequently_bought_together', {
          product_ids: produtoIds,
          limit_param: limit
        })

      if (error || !coOccurrences) return []

      const recommendations: ProductRecommendation[] = coOccurrences.map((item: any) => ({
        produto_id: item.produto_id,
        score: item.frequency_score,
        tipo: 'complementar' as const,
        razao: `Frequentemente comprado junto (${item.frequency}x)`,
        produto: {
          id: item.produto_id,
          nome: item.nome,
          codigo: item.codigo,
          preco_base: item.preco_base,
          imagem_url: item.imagem_url,
          categoria: item.categoria
        }
      }))

      await this.saveRecommendations(recommendations, clienteId)
      return recommendations
    } catch (error) {
      console.error('Erro ao buscar produtos complementares:', error)
      return []
    }
  }

  // Recomendações de upsell
  async getUpsellProducts(
    produtoId: string,
    clienteId?: string,
    limit: number = 3
  ): Promise<ProductRecommendation[]> {
    try {
      const { data: produto, error } = await supabase
        .from('produtos')
        .select('categoria, subcategoria, preco_base')
        .eq('id', produtoId)
        .single()

      if (error || !produto) return []

      // Buscar produtos na mesma categoria com preço maior
      const { data: upsellProducts, error: upsellError } = await supabase
        .from('produtos')
        .select('id, nome, codigo, preco_base, categoria, imagens')
        .eq('categoria', produto.categoria)
        .gt('preco_base', produto.preco_base)
        .lte('preco_base', produto.preco_base * 1.5) // Até 50% mais caro
        .eq('ativo', true)
        .order('preco_base', { ascending: true })
        .limit(limit)

      if (upsellError || !upsellProducts) return []

      const recommendations: ProductRecommendation[] = upsellProducts.map(p => ({
        produto_id: p.id,
        score: this.calculateUpsellScore(produto.preco_base, p.preco_base),
        tipo: 'upsell' as const,
        razao: `Versão premium com melhor custo-benefício`,
        produto: {
          id: p.id,
          nome: p.nome,
          codigo: p.codigo,
          preco_base: p.preco_base,
          imagem_url: p.imagens?.[0],
          categoria: p.categoria
        }
      }))

      await this.saveRecommendations(recommendations, clienteId)
      return recommendations
    } catch (error) {
      console.error('Erro ao buscar produtos upsell:', error)
      return []
    }
  }

  // Recomendações baseadas em histórico
  async getHistoryBasedRecommendations(
    clienteId: string,
    limit: number = 8
  ): Promise<ProductRecommendation[]> {
    try {
      // Buscar categorias mais compradas pelo cliente
      const { data: categorias, error } = await supabase
        .rpc('get_customer_favorite_categories', {
          cliente_id_param: clienteId,
          limit_param: 5
        })

      if (error || !categorias) return []

      const recommendations: ProductRecommendation[] = []

      for (const categoria of categorias) {
        // Buscar produtos novos ou em promoção nessas categorias
        const { data: produtos, error: produtosError } = await supabase
          .from('produtos')
          .select('id, nome, codigo, preco_base, categoria, imagens, created_at')
          .eq('categoria', categoria.categoria)
          .eq('ativo', true)
          .order('created_at', { ascending: false })
          .limit(2)

        if (!produtosError && produtos) {
          produtos.forEach(p => {
            recommendations.push({
              produto_id: p.id,
              score: categoria.frequency_score,
              tipo: 'similar' as const,
              razao: `Baseado no seu histórico em ${categoria.categoria}`,
              produto: {
                id: p.id,
                nome: p.nome,
                codigo: p.codigo,
                preco_base: p.preco_base,
                imagem_url: p.imagens?.[0],
                categoria: p.categoria
              }
            })
          })
        }
      }

      const finalRecommendations = recommendations
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)

      await this.saveRecommendations(finalRecommendations, clienteId)
      return finalRecommendations
    } catch (error) {
      console.error('Erro ao gerar recomendações baseadas em histórico:', error)
      return []
    }
  }

  // Calcular score de similaridade
  private calculateSimilarityScore(produto1: any, produto2: any): number {
    let score = 0

    // Mesma categoria
    if (produto1.categoria === produto2.categoria) score += 40

    // Mesma subcategoria
    if (produto1.subcategoria === produto2.subcategoria) score += 30

    // Mesma marca
    if (produto1.marca === produto2.marca) score += 20

    // Faixa de preço similar (±30%)
    const precoRatio = Math.abs(produto1.preco_base - produto2.preco_base) / produto1.preco_base
    if (precoRatio <= 0.3) score += 10

    return Math.min(score, 100)
  }

  // Calcular score de upsell
  private calculateUpsellScore(precoOriginal: number, precoUpsell: number): number {
    const ratio = precoUpsell / precoOriginal
    
    // Score maior para produtos 20-40% mais caros
    if (ratio >= 1.2 && ratio <= 1.4) return 90
    if (ratio >= 1.1 && ratio <= 1.5) return 75
    
    return Math.max(50, 100 - (ratio - 1) * 100)
  }

  // Cache de recomendações
  private async getCachedRecommendations(
    clienteId: string,
    context: RecommendationContext
  ): Promise<ProductRecommendation[]> {
    try {
      const { data, error } = await supabase
        .from('recomendacoes_produtos')
        .select(`
          *,
          produtos (id, nome, codigo, preco_base, categoria, imagens)
        `)
        .eq('cliente_id', clienteId)
        .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()) // Últimas 24h
        .order('score', { ascending: false })

      if (error || !data) return []

      return data.map(item => ({
        produto_id: item.produto_id,
        score: item.score,
        tipo: item.tipo_recomendacao as any,
        razao: `Recomendação personalizada`,
        produto: {
          id: item.produtos.id,
          nome: item.produtos.nome,
          codigo: item.produtos.codigo,
          preco_base: item.produtos.preco_base,
          imagem_url: item.produtos.imagens?.[0],
          categoria: item.produtos.categoria
        }
      }))
    } catch (error) {
      console.error('Erro ao buscar recomendações em cache:', error)
      return []
    }
  }

  // Salvar recomendações no banco
  private async saveRecommendations(
    recommendations: ProductRecommendation[],
    clienteId?: string
  ): Promise<void> {
    if (!clienteId || recommendations.length === 0) return

    try {
      const records = recommendations.map(rec => ({
        cliente_id: clienteId,
        produto_id: rec.produto_id,
        tipo_recomendacao: rec.tipo,
        score: rec.score,
        algoritmo: 'hybrid',
        contexto: { razao: rec.razao }
      }))

      await supabase
        .from('recomendacoes_produtos')
        .insert(records)
    } catch (error) {
      console.error('Erro ao salvar recomendações:', error)
    }
  }

  // Cache de recomendações
  private async cacheRecommendations(
    clienteId: string,
    recommendations: ProductRecommendation[],
    context: RecommendationContext
  ): Promise<void> {
    // Implementar cache mais sofisticado se necessário
    await this.saveRecommendations(recommendations, clienteId)
  }

  // Gerar recomendações usando múltiplos algoritmos
  private async generateRecommendations(
    clienteId: string,
    context: RecommendationContext,
    limit: number
  ): Promise<ProductRecommendation[]> {
    const allRecommendations: ProductRecommendation[] = []

    // Recomendações baseadas em histórico (40% do peso)
    const historyRecs = await this.getHistoryBasedRecommendations(clienteId, Math.ceil(limit * 0.4))
    allRecommendations.push(...historyRecs)

    // Produtos similares aos do carrinho (30% do peso)
    if (context.produtos_carrinho && context.produtos_carrinho.length > 0) {
      for (const produtoId of context.produtos_carrinho.slice(0, 2)) {
        const similarRecs = await this.getSimilarProducts(produtoId, clienteId, 2)
        allRecommendations.push(...similarRecs)
      }
    }

    // Produtos complementares (20% do peso)
    if (context.produtos_carrinho && context.produtos_carrinho.length > 0) {
      const complementaryRecs = await this.getComplementaryProducts(
        context.produtos_carrinho, 
        clienteId, 
        Math.ceil(limit * 0.2)
      )
      allRecommendations.push(...complementaryRecs)
    }

    // Upsell (10% do peso)
    if (context.produtos_visualizados && context.produtos_visualizados.length > 0) {
      const upsellRecs = await this.getUpsellProducts(
        context.produtos_visualizados[0], 
        clienteId, 
        Math.ceil(limit * 0.1)
      )
      allRecommendations.push(...upsellRecs)
    }

    // Remover duplicatas e ordenar por score
    const uniqueRecommendations = allRecommendations
      .filter((rec, index, self) => 
        index === self.findIndex(r => r.produto_id === rec.produto_id)
      )
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

    return uniqueRecommendations
  }
}

export const recommendationEngine = new RecommendationEngine()