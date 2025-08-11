'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

interface RastreamentoPedido {
  id: string
  pedido_id: string
  transportadora_id: string
  codigo_rastreamento: string
  status_atual: string
  data_postagem: string | null
  data_entrega_prevista: string | null
  data_entrega_real: string | null
  tentativas_entrega: number
  observacoes: string | null
  historico_status: any[]
  coordenadas_atual: string | null
  endereco_atual: string | null
  transportadoras: {
    nome: string
    tipos_servico: string[]
  }
  eventos_rastreamento: EventoRastreamento[]
}

interface EventoRastreamento {
  id: string
  status: string
  descricao: string
  data_evento: string
  local: string | null
  coordenadas: string | null
}

interface Devolucao {
  id: string
  pedido_id: string
  motivo: string
  descricao: string | null
  status: string
  tipo: string
  valor_devolucao: number
  itens_devolucao: any[]
  fotos: string[]
  data_solicitacao: string
  data_aprovacao: string | null
  codigo_autorizacao: string | null
  observacoes_cliente: string | null
  observacoes_internas: string | null
}

export function useLogistica() {
  const { cliente } = useAuth()
  const [rastreamentos, setRastreamentos] = useState<RastreamentoPedido[]>([])
  const [devolucoes, setDevolucoes] = useState<Devolucao[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Buscar rastreamentos do cliente
  const fetchRastreamentos = async () => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('rastreamento_pedidos')
        .select(`
          *,
          transportadoras (nome, tipos_servico),
          eventos_rastreamento (*)
        `)
        .eq('pedidos.cliente_id', cliente.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      setRastreamentos(data || [])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar rastreamentos'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Buscar rastreamento por código
  const buscarRastreamento = async (codigo: string): Promise<RastreamentoPedido | null> => {
    try {
      const { data, error } = await supabase
        .from('rastreamento_pedidos')
        .select(`
          *,
          transportadoras (nome, tipos_servico),
          eventos_rastreamento (*),
          pedidos (numero_pedido, cliente_id)
        `)
        .eq('codigo_rastreamento', codigo)
        .single()

      if (error) throw error

      // Verificar se o cliente tem acesso a este rastreamento
      if (cliente && data.pedidos.cliente_id !== cliente.id) {
        throw new Error('Acesso negado a este rastreamento')
      }

      return data
    } catch (err) {
      console.error('Erro ao buscar rastreamento:', err)
      return null
    }
  }

  // Atualizar status de rastreamento (simulado)
  const atualizarRastreamento = async (rastreamentoId: string) => {
    setLoading(true)
    try {
      // Simular consulta à API da transportadora
      const novosEventos = await consultarTransportadora(rastreamentoId)
      
      // Atualizar eventos no banco
      for (const evento of novosEventos) {
        await supabase
          .from('eventos_rastreamento')
          .insert({
            rastreamento_id: rastreamentoId,
            status: evento.status,
            descricao: evento.descricao,
            data_evento: evento.data_evento,
            local: evento.local
          })
      }

      // Atualizar status atual
      if (novosEventos.length > 0) {
        const ultimoEvento = novosEventos[novosEventos.length - 1]
        await supabase
          .from('rastreamento_pedidos')
          .update({
            status_atual: ultimoEvento.status,
            endereco_atual: ultimoEvento.local,
            updated_at: new Date().toISOString()
          })
          .eq('id', rastreamentoId)
      }

      await fetchRastreamentos()
      toast.success('Rastreamento atualizado com sucesso')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar rastreamento'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Simular consulta à API da transportadora
  const consultarTransportadora = async (rastreamentoId: string): Promise<EventoRastreamento[]> => {
    // Simulação - em produção, integrar com APIs reais das transportadoras
    const eventosSimulados = [
      {
        status: 'em_transito',
        descricao: 'Objeto em trânsito para o destino',
        data_evento: new Date().toISOString(),
        local: 'Centro de Distribuição - São Paulo/SP'
      }
    ]

    return eventosSimulados as EventoRastreamento[]
  }

  // Buscar devoluções do cliente
  const fetchDevolucoes = async () => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('devolucoes')
        .select(`
          *,
          pedidos (numero_pedido)
        `)
        .eq('cliente_id', cliente.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      setDevolucoes(data || [])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar devoluções'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Solicitar devolução
  const solicitarDevolucao = async (devolucaoData: {
    pedido_id: string
    motivo: string
    descricao?: string
    tipo: 'devolucao' | 'troca'
    itens_devolucao: any[]
    fotos?: string[]
    observacoes_cliente?: string
  }) => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      // Calcular valor da devolução
      const valorDevolucao = devolucaoData.itens_devolucao.reduce(
        (acc, item) => acc + (item.preco_unitario * item.quantidade), 0
      )

      const { data, error } = await supabase
        .from('devolucoes')
        .insert({
          cliente_id: cliente.id,
          pedido_id: devolucaoData.pedido_id,
          motivo: devolucaoData.motivo,
          descricao: devolucaoData.descricao,
          tipo: devolucaoData.tipo,
          valor_devolucao: valorDevolucao,
          itens_devolucao: devolucaoData.itens_devolucao,
          fotos: devolucaoData.fotos || [],
          observacoes_cliente: devolucaoData.observacoes_cliente,
          codigo_autorizacao: gerarCodigoAutorizacao()
        })
        .select()
        .single()

      if (error) throw error

      // Criar notificação para o cliente
      await supabase
        .from('notificacoes')
        .insert({
          usuario_id: cliente.usuario_id,
          titulo: 'Solicitação de Devolução Recebida',
          mensagem: `Sua solicitação de ${devolucaoData.tipo} foi recebida e está sendo analisada. Código: ${data.codigo_autorizacao}`,
          tipo: 'info',
          link: `/dashboard/rastreamento?tab=devolucoes&id=${data.id}`
        })

      toast.success('Solicitação de devolução enviada com sucesso')
      await fetchDevolucoes()

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao solicitar devolução'
      setError(errorMessage)
      toast.error(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Gerar código de autorização
  const gerarCodigoAutorizacao = (): string => {
    return `DEV${Date.now().toString().slice(-8)}`
  }

  // Calcular frete otimizado
  const calcularFreteOtimizado = async (
    enderecoDestino: string,
    itens: Array<{ peso: number; volume: number; valor: number }>
  ) => {
    try {
      // Calcular totais
      const pesoTotal = itens.reduce((acc, item) => acc + item.peso, 0)
      const volumeTotal = itens.reduce((acc, item) => acc + item.volume, 0)
      const valorTotal = itens.reduce((acc, item) => acc + item.valor, 0)

      // Buscar transportadoras ativas
      const { data: transportadoras } = await supabase
        .from('transportadoras')
        .select('*')
        .eq('ativo', true)

      if (!transportadoras) return []

      // Calcular frete para cada transportadora
      const opcoesFrete = []
      for (const transportadora of transportadoras) {
        const servicos = transportadora.tipos_servico as string[]
        
        for (const servico of servicos) {
          const valor = calcularValorFrete(
            pesoTotal,
            volumeTotal,
            valorTotal,
            enderecoDestino,
            transportadora.nome,
            servico
          )

          opcoesFrete.push({
            transportadora: transportadora.nome,
            servico,
            valor,
            prazo_minimo: transportadora.prazo_minimo,
            prazo_maximo: transportadora.prazo_maximo
          })
        }
      }

      // Ordenar por valor
      return opcoesFrete.sort((a, b) => a.valor - b.valor)
    } catch (err) {
      console.error('Erro ao calcular frete:', err)
      return []
    }
  }

  // Função auxiliar para calcular valor do frete
  const calcularValorFrete = (
    peso: number,
    volume: number,
    valor: number,
    destino: string,
    transportadora: string,
    servico: string
  ): number => {
    // Lógica simplificada - em produção, integrar com APIs das transportadoras
    let valorBase = 15
    
    // Adicionar por peso e volume
    valorBase += peso * 2
    valorBase += volume * 0.5
    
    // Ad valorem
    valorBase += valor * 0.01
    
    // Multiplicadores por transportadora
    if (transportadora === 'Correios') {
      if (servico === 'SEDEX') valorBase *= 1.5
      else if (servico === 'PAC') valorBase *= 1.0
    } else if (transportadora === 'Jadlog') {
      valorBase *= 1.2
    }
    
    return Math.round(valorBase * 100) / 100
  }

  useEffect(() => {
    if (cliente) {
      fetchRastreamentos()
      fetchDevolucoes()
    }
  }, [cliente])

  return {
    rastreamentos,
    devolucoes,
    loading,
    error,
    buscarRastreamento,
    atualizarRastreamento,
    solicitarDevolucao,
    calcularFreteOtimizado,
    refetch: () => {
      fetchRastreamentos()
      fetchDevolucoes()
    }
  }
}