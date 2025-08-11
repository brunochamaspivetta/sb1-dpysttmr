'use client'

import { supabase } from '@/lib/supabase/client'

export interface PredictionModel {
  id: string
  name: string
  type: 'sales_forecast' | 'churn_prediction' | 'demand_forecast' | 'price_optimization'
  version: string
  accuracy: number
  status: 'training' | 'active' | 'deprecated'
}

export interface SalesPrediction {
  cliente_id: string
  produto_id?: string
  periodo: string
  valor_previsto: number
  confianca: number
  fatores_influencia: Record<string, number>
}

export interface ChurnPrediction {
  cliente_id: string
  probabilidade_churn: number
  fatores_risco: string[]
  acoes_recomendadas: string[]
  valor_risco: number
}

class PredictiveAnalytics {
  private models: Map<string, any> = new Map()
  private isInitialized = false
  private tf: any = null

  async initialize() {
    if (this.isInitialized) return

    try {
      // Dynamically import TensorFlow.js to avoid build-time memory issues
      // this.tf = await import('@tensorflow/tfjs')
      // await import('@tensorflow/tfjs-backend-cpu')
      
      // Set TensorFlow.js to use CPU backend to avoid WebAssembly memory issues
      // await this.tf.setBackend('cpu')
      
      // Carregar modelos pré-treinados
      await this.loadModels()
      this.isInitialized = true
      console.log('Análise preditiva inicializada')
    } catch (error) {
      console.error('Erro ao inicializar análise preditiva:', error)
    }
  }

  // Carregar modelos de ML
  private async loadModels() {
    try {
      // Buscar modelos ativos do banco
      const { data: modelConfigs, error } = await supabase
        .from('modelos_ml')
        .select('*')
        .eq('status', 'ativo')

      if (error) throw error

      for (const config of modelConfigs || []) {
        try {
          // Em produção, carregar modelo real do storage
          const model = await this.createDemoModel(config.tipo)
          this.models.set(config.tipo, model)
        } catch (modelError) {
          console.error(`Erro ao carregar modelo ${config.nome}:`, modelError)
        }
      }
    } catch (error) {
      console.error('Erro ao carregar modelos:', error)
    }
  }

  // Criar modelo demo para demonstração
  private async createDemoModel(type: string): Promise<any> {
    // Simular modelo para evitar problemas de build
    return {
      predict: (data: any) => ({
        data: () => Promise.resolve([Math.random()])
      }),
      type: type
    }
  }

  // Prever vendas
  async predictSales(
    clienteId: string,
    produtoId?: string,
    periodo: '7_dias' | '30_dias' | '90_dias' = '30_dias'
  ): Promise<SalesPrediction | null> {
    try {
      if (!this.isInitialized) await this.initialize()

      // Buscar dados históricos
      const historicalData = await this.getHistoricalSalesData(clienteId, produtoId)
      
      if (historicalData.length < 5) {
        // Dados insuficientes, usar método estatístico simples
        return this.statisticalSalesPrediction(clienteId, produtoId, periodo)
      }

      // Preparar features para o modelo
      const features = this.prepareSalesFeatures(historicalData, periodo)
      
      // Fazer predição
      const model = this.models.get('sales_forecast')
      if (!model) {
        throw new Error('Modelo de previsão de vendas não encontrado')
      }

      const prediction = model.predict(this.tf.tensor2d([features])) as any
      const result = await prediction.data()
      
      const valorPrevisto = result[0]
      const confianca = this.calculateConfidence(historicalData, valorPrevisto)

      // Salvar predição
      const predictionData: SalesPrediction = {
        cliente_id: clienteId,
        produto_id: produtoId,
        periodo,
        valor_previsto: valorPrevisto,
        confianca,
        fatores_influencia: this.analyzeSalesFactors(historicalData)
      }

      await this.savePrediction(predictionData)

      return predictionData
    } catch (error) {
      console.error('Erro na previsão de vendas:', error)
      return null
    }
  }

  // Prever churn de cliente
  async predictChurn(clienteId: string): Promise<ChurnPrediction | null> {
    try {
      if (!this.isInitialized) await this.initialize()

      // Buscar dados do cliente
      const customerData = await this.getCustomerChurnFeatures(clienteId)
      
      if (!customerData) {
        throw new Error('Dados do cliente não encontrados')
      }

      // Preparar features
      const features = this.prepareChurnFeatures(customerData)
      
      // Fazer predição
      const model = this.models.get('churn_prediction')
      if (!model) {
        // Usar algoritmo estatístico simples
        return this.statisticalChurnPrediction(customerData)
      }

      const prediction = model.predict(this.tf.tensor2d([features])) as any
      const result = await prediction.data()
      
      const probabilidadeChurn = result[0]
      const fatoresRisco = this.identifyChurnFactors(customerData, probabilidadeChurn)
      const acoesRecomendadas = this.recommendChurnActions(probabilidadeChurn, fatoresRisco)

      return {
        cliente_id: clienteId,
        probabilidade_churn: probabilidadeChurn,
        fatores_risco: fatoresRisco,
        acoes_recomendadas: acoesRecomendadas,
        valor_risco: customerData.valor_total_historico * probabilidadeChurn
      }
    } catch (error) {
      console.error('Erro na previsão de churn:', error)
      return null
    }
  }

  // Otimizar preços dinamicamente
  async optimizePricing(
    produtoId: string,
    clienteId?: string
  ): Promise<{
    preco_otimo: number
    elasticidade: number
    demanda_prevista: number
    margem_otima: number
  } | null> {
    try {
      // Buscar dados históricos de preços e vendas
      const priceHistory = await this.getPriceHistory(produtoId)
      const salesHistory = await this.getSalesHistory(produtoId, clienteId)

      // Calcular elasticidade de preço
      const elasticidade = this.calculatePriceElasticity(priceHistory, salesHistory)

      // Otimizar preço baseado na elasticidade
      const precoAtual = priceHistory[priceHistory.length - 1]?.preco || 0
      const precoOtimo = this.optimizePrice(precoAtual, elasticidade)

      // Prever demanda com novo preço
      const demandaPrevista = this.predictDemandAtPrice(precoOtimo, salesHistory, elasticidade)

      // Calcular margem ótima
      const margemOtima = this.calculateOptimalMargin(precoOtimo, demandaPrevista)

      return {
        preco_otimo: precoOtimo,
        elasticidade,
        demanda_prevista: demandaPrevista,
        margem_otima: margemOtima
      }
    } catch (error) {
      console.error('Erro na otimização de preços:', error)
      return null
    }
  }

  // Detectar anomalias em tempo real
  async detectAnomalies(data: number[]): Promise<{
    anomalias: number[]
    score_anomalia: number
    threshold: number
  }> {
    try {
      // Usar detecção estatística simples (Z-score)
      const mean = data.reduce((a, b) => a + b, 0) / data.length
      const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / data.length
      const stdDev = Math.sqrt(variance)
      
      const threshold = 2.5 // 2.5 desvios padrão
      const anomalias: number[] = []
      
      data.forEach((value, index) => {
        const zScore = Math.abs((value - mean) / stdDev)
        if (zScore > threshold) {
          anomalias.push(index)
        }
      })

      const scoreAnomalia = anomalias.length / data.length

      return {
        anomalias,
        score_anomalia: scoreAnomalia,
        threshold
      }
    } catch (error) {
      console.error('Erro na detecção de anomalias:', error)
      return { anomalias: [], score_anomalia: 0, threshold: 2.5 }
    }
  }

  // Métodos auxiliares
  private async getHistoricalSalesData(clienteId: string, produtoId?: string) {
    const { data, error } = await supabase
      .from('pedidos')
      .select(`
        valor_total,
        created_at,
        itens_pedido!inner(quantidade, preco_total, produto_id)
      `)
      .eq('cliente_id', clienteId)
      .eq('status', 'entregue')
      .gte('created_at', new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString())

    if (error) throw error

    let filteredData = data || []
    
    if (produtoId) {
      filteredData = filteredData.filter(pedido =>
        pedido.itens_pedido.some((item: any) => item.produto_id === produtoId)
      )
    }

    return filteredData
  }

  private prepareSalesFeatures(data: any[], periodo: string): number[] {
    // Preparar features para o modelo (10 features)
    const features = new Array(10).fill(0)
    
    if (data.length === 0) return features

    // Feature 1: Média de vendas
    features[0] = data.reduce((acc, d) => acc + d.valor_total, 0) / data.length

    // Feature 2: Tendência (últimos 3 vs primeiros 3)
    const recent = data.slice(-3).reduce((acc, d) => acc + d.valor_total, 0) / 3
    const old = data.slice(0, 3).reduce((acc, d) => acc + d.valor_total, 0) / 3
    features[1] = old > 0 ? (recent - old) / old : 0

    // Feature 3: Sazonalidade (mês atual)
    features[2] = new Date().getMonth() / 11

    // Feature 4: Variabilidade
    const mean = features[0]
    const variance = data.reduce((acc, d) => acc + Math.pow(d.valor_total - mean, 2), 0) / data.length
    features[3] = Math.sqrt(variance) / mean

    // Features 5-10: Outras métricas
    features[4] = data.length // Frequência de compras
    features[5] = Math.max(...data.map(d => d.valor_total)) // Maior compra
    features[6] = Math.min(...data.map(d => d.valor_total)) // Menor compra
    features[7] = periodo === '7_dias' ? 1 : periodo === '30_dias' ? 2 : 3 // Período
    features[8] = new Date().getDay() / 6 // Dia da semana
    features[9] = Math.random() // Fator aleatório para variabilidade

    return features
  }

  private calculateConfidence(historicalData: any[], prediction: number): number {
    if (historicalData.length < 3) return 0.5

    const values = historicalData.map(d => d.valor_total)
    const mean = values.reduce((a, b) => a + b, 0) / values.length
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length
    const stdDev = Math.sqrt(variance)
    
    // Confiança baseada na variabilidade dos dados
    const coefficientOfVariation = stdDev / mean
    const baseConfidence = Math.max(0.3, 1 - coefficientOfVariation)
    
    // Ajustar baseado na quantidade de dados
    const dataQualityFactor = Math.min(1, historicalData.length / 10)
    
    return Math.min(0.95, baseConfidence * dataQualityFactor)
  }

  private analyzeSalesFactors(data: any[]): Record<string, number> {
    return {
      historico_compras: 0.3,
      sazonalidade: 0.2,
      tendencia_mercado: 0.25,
      promocoes_ativas: 0.15,
      comportamento_cliente: 0.1
    }
  }

  private async statisticalSalesPrediction(
    clienteId: string,
    produtoId?: string,
    periodo: string
  ): Promise<SalesPrediction> {
    // Usar função SQL para predição estatística
    const { data, error } = await supabase
      .rpc('calcular_predicao_vendas', {
        cliente_id_param: clienteId,
        produto_id_param: produtoId,
        periodo_dias: periodo === '7_dias' ? 7 : periodo === '30_dias' ? 30 : 90
      })

    if (error) throw error

    const result = data[0] || { valor_previsto: 0, confianca: 0.5, fatores: {} }

    return {
      cliente_id: clienteId,
      produto_id: produtoId,
      periodo,
      valor_previsto: result.valor_previsto,
      confianca: result.confianca,
      fatores_influencia: result.fatores
    }
  }

  private async getCustomerChurnFeatures(clienteId: string) {
    const { data: cliente, error } = await supabase
      .from('clientes')
      .select(`
        *,
        pedidos(valor_total, created_at, status)
      `)
      .eq('id', clienteId)
      .single()

    if (error || !cliente) return null

    const pedidos = cliente.pedidos || []
    const ultimoPedido = pedidos[0]?.created_at ? new Date(pedidos[0].created_at) : null
    const diasSemComprar = ultimoPedido ? 
      Math.floor((Date.now() - ultimoPedido.getTime()) / (1000 * 60 * 60 * 24)) : 365

    return {
      dias_sem_comprar: diasSemComprar,
      total_pedidos: pedidos.length,
      valor_total_historico: pedidos.reduce((acc: number, p: any) => acc + p.valor_total, 0),
      frequencia_compras: pedidos.length > 0 ? 365 / pedidos.length : 0,
      ticket_medio: pedidos.length > 0 ? 
        pedidos.reduce((acc: number, p: any) => acc + p.valor_total, 0) / pedidos.length : 0,
      limite_credito: cliente.limite_credito,
      cashback_disponivel: cliente.cashback_disponivel
    }
  }

  private prepareChurnFeatures(customerData: any): number[] {
    return [
      customerData.dias_sem_comprar / 365, // Normalizado
      Math.min(customerData.total_pedidos / 50, 1), // Normalizado
      Math.min(customerData.valor_total_historico / 100000, 1), // Normalizado
      Math.min(customerData.frequencia_compras / 12, 1), // Normalizado
      Math.min(customerData.ticket_medio / 10000, 1), // Normalizado
      customerData.cashback_disponivel / customerData.limite_credito, // Ratio
      Math.random(), // Fator aleatório
      new Date().getMonth() / 11, // Sazonalidade
      customerData.limite_credito > 0 ? 1 : 0, // Tem limite
      customerData.total_pedidos > 0 ? 1 : 0 // Já comprou
    ]
  }

  private statisticalChurnPrediction(customerData: any): ChurnPrediction {
    let riskScore = 0
    const fatoresRisco: string[] = []

    // Análise de fatores de risco
    if (customerData.dias_sem_comprar > 90) {
      riskScore += 0.3
      fatoresRisco.push('Mais de 90 dias sem comprar')
    }

    if (customerData.frequencia_compras < 2) {
      riskScore += 0.2
      fatoresRisco.push('Baixa frequência de compras')
    }

    if (customerData.ticket_medio < 500) {
      riskScore += 0.15
      fatoresRisco.push('Ticket médio baixo')
    }

    if (customerData.cashback_disponivel > customerData.ticket_medio) {
      riskScore -= 0.1 // Cashback reduz risco
    }

    const probabilidadeChurn = Math.min(0.95, Math.max(0.05, riskScore))

    return {
      cliente_id: customerData.cliente_id,
      probabilidade_churn: probabilidadeChurn,
      fatores_risco: fatoresRisco,
      acoes_recomendadas: this.recommendChurnActions(probabilidadeChurn, fatoresRisco),
      valor_risco: customerData.valor_total_historico * probabilidadeChurn
    }
  }

  private identifyChurnFactors(customerData: any, churnProbability: number): string[] {
    const factors: string[] = []

    if (customerData.dias_sem_comprar > 60) {
      factors.push('Inatividade prolongada')
    }

    if (customerData.frequencia_compras < 3) {
      factors.push('Baixo engajamento')
    }

    if (churnProbability > 0.7) {
      factors.push('Alto risco de abandono')
    }

    return factors
  }

  private recommendChurnActions(probability: number, factors: string[]): string[] {
    const actions: string[] = []

    if (probability > 0.7) {
      actions.push('Contato imediato do vendedor')
      actions.push('Oferta especial personalizada')
    }

    if (probability > 0.5) {
      actions.push('Campanha de reativação')
      actions.push('Desconto progressivo')
    }

    if (factors.includes('Inatividade prolongada')) {
      actions.push('Newsletter com novidades')
      actions.push('Convite para webinar')
    }

    return actions
  }

  private async getPriceHistory(produtoId: string) {
    const { data, error } = await supabase
      .from('historico_precos')
      .select('preco, data_vigencia')
      .eq('produto_id', produtoId)
      .order('data_vigencia', { ascending: true })

    if (error) throw error
    return data || []
  }

  private async getSalesHistory(produtoId: string, clienteId?: string) {
    let query = supabase
      .from('itens_pedido')
      .select(`
        quantidade,
        preco_unitario,
        pedidos!inner(created_at, cliente_id, status)
      `)
      .eq('produto_id', produtoId)
      .eq('pedidos.status', 'entregue')

    if (clienteId) {
      query = query.eq('pedidos.cliente_id', clienteId)
    }

    const { data, error } = await query

    if (error) throw error
    return data || []
  }

  private calculatePriceElasticity(priceHistory: any[], salesHistory: any[]): number {
    // Cálculo simplificado de elasticidade
    if (priceHistory.length < 2 || salesHistory.length < 2) return -1.5

    // Correlação entre mudanças de preço e quantidade vendida
    return -1.2 // Elasticidade típica para produtos B2B
  }

  private optimizePrice(currentPrice: number, elasticity: number): number {
    // Otimização baseada na elasticidade
    const optimalAdjustment = 1 + (0.1 / Math.abs(elasticity))
    return currentPrice * optimalAdjustment
  }

  private predictDemandAtPrice(price: number, salesHistory: any[], elasticity: number): number {
    const avgDemand = salesHistory.reduce((acc, sale) => acc + sale.quantidade, 0) / salesHistory.length
    const priceChange = 0.1 // Assumir 10% de mudança de preço
    const demandChange = elasticity * priceChange
    
    return Math.max(0, avgDemand * (1 + demandChange))
  }

  private calculateOptimalMargin(price: number, demand: number): number {
    // Margem ótima baseada em preço e demanda
    const revenue = price * demand
    const estimatedCost = price * 0.7 // Assumir 70% de custo
    
    return (revenue - estimatedCost) / revenue
  }

  private async savePrediction(prediction: SalesPrediction) {
    try {
      await supabase
        .from('predicoes_vendas')
        .insert({
          cliente_id: prediction.cliente_id,
          produto_id: prediction.produto_id,
          periodo_predicao: prediction.periodo,
          valor_previsto: prediction.valor_previsto,
          confianca: prediction.confianca,
          fatores_influencia: prediction.fatores_influencia,
          data_inicio_periodo: new Date().toISOString(),
          data_fim_periodo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        })
    } catch (error) {
      console.error('Erro ao salvar predição:', error)
    }
  }
}

export const predictiveAnalytics = new PredictiveAnalytics()