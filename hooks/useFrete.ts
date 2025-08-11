'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import type { Transportadora, EnderecoEntrega } from '@/lib/supabase/types'

interface OpcaoFrete {
  transportadora: Transportadora
  servico: string
  valor: number
  prazo_minimo: number
  prazo_maximo: number
}

interface CalculoFrete {
  opcoes: OpcaoFrete[]
  endereco: EnderecoEntrega
  peso_total: number
  valor_total: number
}

export function useFrete() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Calcular frete para um endereço
  const calcularFrete = async (
    enderecoId: string,
    itens: Array<{ produto_id: string; quantidade: number; peso?: number }>
  ): Promise<CalculoFrete | null> => {
    setLoading(true)
    setError(null)

    try {
      // Buscar endereço
      const { data: endereco, error: enderecoError } = await supabase
        .from('enderecos_entrega')
        .select('*')
        .eq('id', enderecoId)
        .single()

      if (enderecoError) throw enderecoError

      // Buscar dados dos produtos para calcular peso
      const produtoIds = itens.map(item => item.produto_id)
      const { data: produtos, error: produtosError } = await supabase
        .from('produtos')
        .select('id, peso, preco_base')
        .in('id', produtoIds)

      if (produtosError) throw produtosError

      // Calcular peso total e valor total
      let pesoTotal = 0
      let valorTotal = 0

      itens.forEach(item => {
        const produto = produtos?.find(p => p.id === item.produto_id)
        if (produto) {
          pesoTotal += (produto.peso || 1) * item.quantidade
          valorTotal += produto.preco_base * item.quantidade
        }
      })

      // Buscar transportadoras ativas
      const { data: transportadoras, error: transportadorasError } = await supabase
        .from('transportadoras')
        .select('*')
        .eq('ativo', true)

      if (transportadorasError) throw transportadorasError

      // Calcular opções de frete
      const opcoes: OpcaoFrete[] = []

      // Buscar configuração de frete grátis uma vez
      const { data: config } = await supabase
        .from('configuracoes_sistema')
        .select('valor')
        .eq('chave', 'valor_minimo_frete_gratis')
        .single()

      const valorMinimoFreteGratis = parseFloat(config?.valor || '500')

      for (const transportadora of transportadoras || []) {
        const servicos = transportadora.tipos_servico as string[]
        
        for (const servico of servicos) {
          let valor = calcularValorFrete(
            pesoTotal,
            valorTotal,
            endereco.uf,
            transportadora.nome,
            servico
          )

          // Aplicar frete grátis se aplicável
          if (valorTotal >= valorMinimoFreteGratis) {
            valor = 0
          }

          opcoes.push({
            transportadora,
            servico,
            valor,
            prazo_minimo: transportadora.prazo_minimo,
            prazo_maximo: transportadora.prazo_maximo
          })
        }
      }

      // Ordenar por valor
      opcoes.sort((a, b) => a.valor - b.valor)

      return {
        opcoes,
        endereco,
        peso_total: pesoTotal,
        valor_total: valorTotal
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao calcular frete'
      setError(errorMessage)
      return null
    } finally {
      setLoading(false)
    }
  }

  // Função auxiliar para calcular valor do frete
  const calcularValorFrete = (
    peso: number,
    valor: number,
    uf: string,
    transportadora: string,
    servico: string
  ): number => {
    // Lógica simplificada de cálculo de frete
    // Em um sistema real, isso seria integrado com APIs das transportadoras
    
    let valorBase = 15 // Valor base
    
    // Adicionar por peso
    valorBase += peso * 2
    
    // Adicionar por valor (ad valorem)
    valorBase += valor * 0.01
    
    // Multiplicadores por UF (distância)
    const multiplicadoresUF: Record<string, number> = {
      'SP': 1.0,
      'RJ': 1.2,
      'MG': 1.1,
      'RS': 1.5,
      'SC': 1.4,
      'PR': 1.3,
      'GO': 1.3,
      'MT': 1.6,
      'MS': 1.5,
      'BA': 1.4,
      'PE': 1.7,
      'CE': 1.8,
      'AM': 2.0,
      'PA': 1.9,
      'RO': 1.8,
      'AC': 2.2,
      'RR': 2.5,
      'AP': 2.3,
      'TO': 1.6,
      'MA': 1.8,
      'PI': 1.7,
      'AL': 1.6,
      'SE': 1.5,
      'PB': 1.7,
      'RN': 1.8,
      'ES': 1.2,
      'DF': 1.3
    }
    
    valorBase *= multiplicadoresUF[uf] || 1.5
    
    // Multiplicadores por transportadora e serviço
    if (transportadora === 'Correios') {
      if (servico === 'SEDEX') valorBase *= 1.5
      else if (servico === 'SEDEX 10') valorBase *= 2.0
    } else if (transportadora === 'Jadlog') {
      if (servico === 'Expresso') valorBase *= 1.3
      else if (servico === 'Urgente') valorBase *= 1.8
    }
    
    return Math.round(valorBase * 100) / 100 // Arredondar para 2 casas decimais
  }

  // Buscar transportadoras disponíveis
  const buscarTransportadoras = async (): Promise<Transportadora[]> => {
    try {
      const { data, error } = await supabase
        .from('transportadoras')
        .select('*')
        .eq('ativo', true)
        .order('nome')

      if (error) throw error

      return data || []
    } catch (err) {
      console.error('Erro ao buscar transportadoras:', err)
      return []
    }
  }

  return {
    loading,
    error,
    calcularFrete,
    buscarTransportadoras
  }
}