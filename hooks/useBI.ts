'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from './useAuth'

export interface DashboardMetrics {
  vendas_mes: {
    valor: number
    quantidade: number
    crescimento: number
  }
  clientes_ativos: {
    total: number
    novos_mes: number
    crescimento: number
  }
  produtos_mais_vendidos: Array<{
    produto_id: string
    nome: string
    codigo: string
    quantidade_vendida: number
    valor_total: number
  }>
  vendas_por_categoria: Array<{
    categoria: string
    valor: number
    quantidade: number
    percentual: number
  }>
  vendas_por_uf: Array<{
    uf: string
    valor: number
    quantidade: number
    clientes: number
  }>
  funil_vendas: {
    visitantes: number
    carrinho: number
    checkout: number
    pedidos: number
    taxa_conversao: number
  }
  contas_receber: {
    em_aberto: number
    vencidas: number
    a_vencer_30_dias: number
    total: number
  }
}

export interface RelatorioPeriodo {
  periodo: 'hoje' | '7_dias' | '30_dias' | '90_dias' | 'ano' | 'personalizado'
  data_inicio?: string
  data_fim?: string
}

export function useBI() {
  const { cliente, usuario } = useAuth()
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Buscar métricas do dashboard
  const fetchDashboardMetrics = async (periodo: RelatorioPeriodo = { periodo: '30_dias' }) => {
    if (!usuario) return

    setLoading(true)
    setError(null)

    try {
      const { data_inicio, data_fim } = getDateRange(periodo)

      // Vendas do mês
      const { data: vendasMes, error: vendasError } = await supabase
        .rpc('get_vendas_periodo', {
          data_inicio,
          data_fim,
          cliente_id: cliente?.id
        })

      if (vendasError) throw vendasError

      // Clientes ativos
      const { data: clientesAtivos, error: clientesError } = await supabase
        .rpc('get_clientes_ativos', {
          data_inicio,
          data_fim
        })

      if (clientesError) throw clientesError

      // Produtos mais vendidos
      const { data: produtosMaisVendidos, error: produtosError } = await supabase
        .rpc('get_produtos_mais_vendidos', {
          data_inicio,
          data_fim,
          limite: 10
        })

      if (produtosError) throw produtosError

      // Vendas por categoria
      const { data: vendasCategoria, error: categoriaError } = await supabase
        .rpc('get_vendas_por_categoria', {
          data_inicio,
          data_fim
        })

      if (categoriaError) throw categoriaError

      // Vendas por UF
      const { data: vendasUF, error: ufError } = await supabase
        .rpc('get_vendas_por_uf', {
          data_inicio,
          data_fim
        })

      if (ufError) throw ufError

      // Funil de vendas
      const { data: funnelData, error: funnelError } = await supabase
        .rpc('get_funil_vendas', {
          data_inicio,
          data_fim
        })

      if (funnelError) throw funnelError

      // Contas a receber
      const { data: contasReceber, error: contasError } = await supabase
        .rpc('get_contas_receber_resumo')

      if (contasError) throw contasError

      setMetrics({
        vendas_mes: vendasMes || { valor: 0, quantidade: 0, crescimento: 0 },
        clientes_ativos: clientesAtivos || { total: 0, novos_mes: 0, crescimento: 0 },
        produtos_mais_vendidos: produtosMaisVendidos || [],
        vendas_por_categoria: vendasCategoria || [],
        vendas_por_uf: vendasUF || [],
        funil_vendas: funnelData || { visitantes: 0, carrinho: 0, checkout: 0, pedidos: 0, taxa_conversao: 0 },
        contas_receber: contasReceber || { em_aberto: 0, vencidas: 0, a_vencer_30_dias: 0, total: 0 }
      })

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar métricas'
      setError(errorMessage)
      console.error('Erro BI:', err)
    } finally {
      setLoading(false)
    }
  }

  // Gerar relatório personalizado
  const generateCustomReport = async (config: {
    tipo: 'vendas' | 'produtos' | 'clientes' | 'financeiro'
    periodo: RelatorioPeriodo
    filtros?: Record<string, any>
    colunas?: string[]
  }) => {
    setLoading(true)
    setError(null)

    try {
      const { data_inicio, data_fim } = getDateRange(config.periodo)

      const { data, error } = await supabase
        .rpc('generate_custom_report', {
          report_type: config.tipo,
          data_inicio,
          data_fim,
          filtros: config.filtros || {},
          colunas: config.colunas || []
        })

      if (error) throw error

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao gerar relatório'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Salvar relatório personalizado
  const saveCustomReport = async (relatorio: {
    nome: string
    descricao?: string
    tipo: string
    configuracao: Record<string, any>
    filtros?: Record<string, any>
    colunas?: string[]
    agendamento?: Record<string, any>
  }) => {
    if (!usuario) return

    try {
      const { data, error } = await supabase
        .from('relatorios_personalizados')
        .insert({
          usuario_id: usuario.id,
          ...relatorio
        })
        .select()
        .single()

      if (error) throw error

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao salvar relatório'
      setError(errorMessage)
      throw err
    }
  }

  // Buscar relatórios salvos
  const getSavedReports = async () => {
    if (!usuario) return []

    try {
      const { data, error } = await supabase
        .from('relatorios_personalizados')
        .select('*')
        .eq('usuario_id', usuario.id)
        .eq('ativo', true)
        .order('created_at', { ascending: false })

      if (error) throw error

      return data || []
    } catch (err) {
      console.error('Erro ao buscar relatórios:', err)
      return []
    }
  }

  // Executar relatório salvo
  const executeReport = async (reportId: string) => {
    try {
      const { data: report, error: reportError } = await supabase
        .from('relatorios_personalizados')
        .select('*')
        .eq('id', reportId)
        .single()

      if (reportError) throw reportError

      return await generateCustomReport({
        tipo: report.tipo as any,
        periodo: report.configuracao.periodo || { periodo: '30_dias' },
        filtros: report.filtros,
        colunas: report.colunas
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao executar relatório'
      setError(errorMessage)
      throw err
    }
  }

  // Análise de comportamento do cliente
  const getCustomerBehaviorAnalysis = async (clienteId?: string) => {
    try {
      const { data, error } = await supabase
        .rpc('analyze_customer_behavior', {
          cliente_id_param: clienteId || cliente?.id
        })

      if (error) throw error

      return data
    } catch (err) {
      console.error('Erro na análise de comportamento:', err)
      return null
    }
  }

  // Análise preditiva
  const getPredictiveAnalysis = async () => {
    try {
      const { data, error } = await supabase
        .rpc('get_predictive_analysis', {
          cliente_id_param: cliente?.id
        })

      if (error) throw error

      return data
    } catch (err) {
      console.error('Erro na análise preditiva:', err)
      return null
    }
  }

  // Utilitário para calcular range de datas
  const getDateRange = (periodo: RelatorioPeriodo) => {
    const hoje = new Date()
    let data_inicio: string
    let data_fim: string = hoje.toISOString()

    switch (periodo.periodo) {
      case 'hoje':
        data_inicio = new Date(hoje.setHours(0, 0, 0, 0)).toISOString()
        break
      case '7_dias':
        data_inicio = new Date(hoje.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()
        break
      case '30_dias':
        data_inicio = new Date(hoje.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()
        break
      case '90_dias':
        data_inicio = new Date(hoje.getTime() - 90 * 24 * 60 * 60 * 1000).toISOString()
        break
      case 'ano':
        data_inicio = new Date(hoje.getFullYear(), 0, 1).toISOString()
        break
      case 'personalizado':
        data_inicio = periodo.data_inicio || new Date(hoje.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()
        data_fim = periodo.data_fim || hoje.toISOString()
        break
      default:
        data_inicio = new Date(hoje.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()
    }

    return { data_inicio, data_fim }
  }

  useEffect(() => {
    if (usuario) {
      fetchDashboardMetrics()
    }
  }, [usuario])

  return {
    metrics,
    loading,
    error,
    fetchDashboardMetrics,
    generateCustomReport,
    saveCustomReport,
    getSavedReports,
    executeReport,
    getCustomerBehaviorAnalysis,
    getPredictiveAnalysis
  }
}