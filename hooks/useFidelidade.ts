'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

interface ProgramaFidelidade {
  id: string
  cliente_id: string
  pontos_atual: number
  pontos_total_acumulado: number
  nivel_fidelidade: 'bronze' | 'prata' | 'ouro' | 'diamante'
  data_ultimo_nivel: string | null
  multiplicador_pontos: number
  beneficios_ativos: any[]
  historico_niveis: any[]
}

interface TransacaoPontos {
  id: string
  tipo: 'ganho' | 'resgate' | 'expiracao' | 'bonus'
  pontos: number
  descricao: string
  referencia_id: string | null
  referencia_tipo: string | null
  data_expiracao: string | null
  status: 'ativo' | 'expirado' | 'usado'
  created_at: string
}

interface RecompensaFidelidade {
  id: string
  nome: string
  descricao: string | null
  tipo: 'desconto_percentual' | 'desconto_valor' | 'produto_gratis' | 'frete_gratis'
  valor: number
  pontos_necessarios: number
  nivel_minimo: string
  limite_uso: number | null
  usos_realizados: number
  validade_dias: number | null
  ativo: boolean
  imagem_url: string | null
  termos_condicoes: string | null
}

interface ResgateRecompensa {
  id: string
  recompensa_id: string
  pontos_utilizados: number
  codigo_resgate: string
  status: 'ativo' | 'usado' | 'expirado'
  data_expiracao: string | null
  data_uso: string | null
  pedido_uso_id: string | null
  recompensas_fidelidade: RecompensaFidelidade
}

export function useFidelidade() {
  const { cliente } = useAuth()
  const [programa, setPrograma] = useState<ProgramaFidelidade | null>(null)
  const [transacoes, setTransacoes] = useState<TransacaoPontos[]>([])
  const [recompensas, setRecompensas] = useState<RecompensaFidelidade[]>([])
  const [resgates, setResgates] = useState<ResgateRecompensa[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Buscar programa de fidelidade do cliente
  const fetchPrograma = async () => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('programa_fidelidade')
        .select('*')
        .eq('cliente_id', cliente.id)
        .single()

      if (error && error.code !== 'PGRST116') throw error

      if (data) {
        setPrograma(data)
      } else {
        // Criar programa se não existir
        const { data: novoPrograma, error: criarError } = await supabase
          .from('programa_fidelidade')
          .insert({
            cliente_id: cliente.id,
            pontos_atual: 0,
            pontos_total_acumulado: 0,
            nivel_fidelidade: 'bronze',
            multiplicador_pontos: 1.0
          })
          .select()
          .single()

        if (criarError) throw criarError
        setPrograma(novoPrograma)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar programa de fidelidade'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Buscar transações de pontos
  const fetchTransacoes = async () => {
    if (!cliente || !programa) return

    try {
      const { data, error } = await supabase
        .from('transacoes_pontos')
        .select('*')
        .eq('cliente_id', cliente.id)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error

      setTransacoes(data || [])
    } catch (err) {
      console.error('Erro ao buscar transações:', err)
    }
  }

  // Buscar recompensas disponíveis
  const fetchRecompensas = async () => {
    if (!programa) return

    try {
      const { data, error } = await supabase
        .from('recompensas_fidelidade')
        .select('*')
        .eq('ativo', true)
        .lte('pontos_necessarios', programa.pontos_atual + 1000) // Mostrar recompensas próximas também
        .order('pontos_necessarios')

      if (error) throw error

      setRecompensas(data || [])
    } catch (err) {
      console.error('Erro ao buscar recompensas:', err)
    }
  }

  // Buscar resgates do cliente
  const fetchResgates = async () => {
    if (!cliente) return

    try {
      const { data, error } = await supabase
        .from('resgates_recompensas')
        .select(`
          *,
          recompensas_fidelidade (*)
        `)
        .eq('cliente_id', cliente.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      setResgates(data || [])
    } catch (err) {
      console.error('Erro ao buscar resgates:', err)
    }
  }

  // Resgatar recompensa
  const resgatarRecompensa = async (recompensaId: string) => {
    if (!cliente || !programa) return

    setLoading(true)
    setError(null)

    try {
      // Buscar dados da recompensa
      const recompensa = recompensas.find(r => r.id === recompensaId)
      if (!recompensa) {
        throw new Error('Recompensa não encontrada')
      }

      // Verificar se tem pontos suficientes
      if (programa.pontos_atual < recompensa.pontos_necessarios) {
        throw new Error('Pontos insuficientes para este resgate')
      }

      // Verificar nível mínimo
      const niveis = ['bronze', 'prata', 'ouro', 'diamante']
      const nivelAtualIndex = niveis.indexOf(programa.nivel_fidelidade)
      const nivelMinimoIndex = niveis.indexOf(recompensa.nivel_minimo)
      
      if (nivelAtualIndex < nivelMinimoIndex) {
        throw new Error(`Nível ${recompensa.nivel_minimo} necessário para este resgate`)
      }

      // Verificar limite de uso
      if (recompensa.limite_uso && recompensa.usos_realizados >= recompensa.limite_uso) {
        throw new Error('Limite de uso desta recompensa foi atingido')
      }

      // Gerar código de resgate
      const codigoResgate = gerarCodigoResgate()

      // Calcular data de expiração
      let dataExpiracao = null
      if (recompensa.validade_dias) {
        const expiracao = new Date()
        expiracao.setDate(expiracao.getDate() + recompensa.validade_dias)
        dataExpiracao = expiracao.toISOString()
      }

      // Criar resgate
      const { data: resgate, error: resgateError } = await supabase
        .from('resgates_recompensas')
        .insert({
          cliente_id: cliente.id,
          recompensa_id: recompensaId,
          pontos_utilizados: recompensa.pontos_necessarios,
          codigo_resgate: codigoResgate,
          status: 'ativo',
          data_expiracao: dataExpiracao
        })
        .select()
        .single()

      if (resgateError) throw resgateError

      // Debitar pontos
      const { error: pontosError } = await supabase
        .from('programa_fidelidade')
        .update({
          pontos_atual: programa.pontos_atual - recompensa.pontos_necessarios,
          updated_at: new Date().toISOString()
        })
        .eq('id', programa.id)

      if (pontosError) throw pontosError

      // Registrar transação de pontos
      await supabase
        .from('transacoes_pontos')
        .insert({
          cliente_id: cliente.id,
          programa_id: programa.id,
          tipo: 'resgate',
          pontos: -recompensa.pontos_necessarios,
          descricao: `Resgate: ${recompensa.nome}`,
          referencia_id: resgate.id,
          referencia_tipo: 'resgate'
        })

      // Atualizar contador de usos da recompensa
      await supabase
        .from('recompensas_fidelidade')
        .update({
          usos_realizados: recompensa.usos_realizados + 1
        })
        .eq('id', recompensaId)

      toast.success(`Recompensa resgatada! Código: ${codigoResgate}`)
      
      // Atualizar dados
      await fetchPrograma()
      await fetchTransacoes()
      await fetchRecompensas()
      await fetchResgates()

      return resgate
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao resgatar recompensa'
      setError(errorMessage)
      toast.error(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Gerar código de resgate
  const gerarCodigoResgate = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let codigo = ''
    for (let i = 0; i < 8; i++) {
      codigo += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return codigo
  }

  // Aplicar resgate no pedido
  const aplicarResgateNoPedido = async (codigoResgate: string, pedidoId: string) => {
    if (!cliente) return

    try {
      // Buscar resgate
      const { data: resgate, error: resgateError } = await supabase
        .from('resgates_recompensas')
        .select(`
          *,
          recompensas_fidelidade (*)
        `)
        .eq('codigo_resgate', codigoResgate)
        .eq('cliente_id', cliente.id)
        .eq('status', 'ativo')
        .single()

      if (resgateError || !resgate) {
        throw new Error('Código de resgate inválido ou expirado')
      }

      // Verificar expiração
      if (resgate.data_expiracao && new Date(resgate.data_expiracao) < new Date()) {
        throw new Error('Código de resgate expirado')
      }

      // Marcar resgate como usado
      const { error: updateError } = await supabase
        .from('resgates_recompensas')
        .update({
          status: 'usado',
          data_uso: new Date().toISOString(),
          pedido_uso_id: pedidoId
        })
        .eq('id', resgate.id)

      if (updateError) throw updateError

      return {
        tipo: resgate.recompensas_fidelidade.tipo,
        valor: resgate.recompensas_fidelidade.valor,
        descricao: resgate.recompensas_fidelidade.nome
      }
    } catch (err) {
      console.error('Erro ao aplicar resgate:', err)
      throw err
    }
  }

  // Calcular pontos que serão ganhos em uma compra
  const calcularPontosCompra = (valorCompra: number): number => {
    if (!programa) return 0
    
    const pontosBase = Math.floor(valorCompra / 10) // 1 ponto a cada R$ 10
    return Math.floor(pontosBase * programa.multiplicador_pontos)
  }

  // Obter benefícios do nível atual
  const getBeneficiosNivel = (nivel: string) => {
    const beneficios = {
      bronze: {
        multiplicador: 1.0,
        frete_gratis_valor: 500,
        desconto_aniversario: 5,
        suporte_prioritario: false
      },
      prata: {
        multiplicador: 1.2,
        frete_gratis_valor: 400,
        desconto_aniversario: 10,
        suporte_prioritario: false
      },
      ouro: {
        multiplicador: 1.5,
        frete_gratis_valor: 300,
        desconto_aniversario: 15,
        suporte_prioritario: true
      },
      diamante: {
        multiplicador: 2.0,
        frete_gratis_valor: 200,
        desconto_aniversario: 20,
        suporte_prioritario: true
      }
    }

    return beneficios[nivel as keyof typeof beneficios] || beneficios.bronze
  }

  // Calcular pontos necessários para próximo nível
  const pontosParaProximoNivel = (nivelAtual: string, pontosAtuais: number) => {
    const requisitos = {
      bronze: 2000,
      prata: 5000,
      ouro: 10000,
      diamante: Infinity
    }

    const niveis = ['bronze', 'prata', 'ouro', 'diamante']
    const indexAtual = niveis.indexOf(nivelAtual)
    
    if (indexAtual === niveis.length - 1) return 0 // Já está no nível máximo
    
    const proximoNivel = niveis[indexAtual + 1]
    const pontosNecessarios = requisitos[proximoNivel as keyof typeof requisitos]
    
    return Math.max(0, pontosNecessarios - pontosAtuais)
  }

  useEffect(() => {
    if (cliente) {
      fetchPrograma()
    }
  }, [cliente])

  useEffect(() => {
    if (programa) {
      fetchTransacoes()
      fetchRecompensas()
      fetchResgates()
    }
  }, [programa])

  return {
    programa,
    transacoes,
    recompensas,
    resgates,
    loading,
    error,
    resgatarRecompensa,
    aplicarResgateNoPedido,
    calcularPontosCompra,
    getBeneficiosNivel,
    pontosParaProximoNivel,
    refetch: () => {
      fetchPrograma()
      fetchTransacoes()
      fetchRecompensas()
      fetchResgates()
    }
  }
}