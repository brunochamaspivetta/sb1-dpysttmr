'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import type { Pedido, ItemPedido, CarrinhoItem } from '@/lib/supabase/types'
import toast from 'react-hot-toast'

interface PedidoCompleto extends Pedido {
  itens_pedido: (ItemPedido & {
    produtos: {
      id: string
      nome: string
      codigo: string
      imagem_url: string | null
    }
  })[]
}

export function usePedidos() {
  const { cliente } = useAuth()
  const [pedidos, setPedidos] = useState<PedidoCompleto[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Buscar pedidos do cliente
  const fetchPedidos = async () => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('pedidos')
        .select(`
          *,
          itens_pedido (
            *,
            produtos (
              id,
              nome,
              codigo,
              imagem_url
            )
          )
        `)
        .eq('cliente_id', cliente.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      setPedidos(data || [])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar pedidos'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Criar pedido a partir do carrinho
  const criarPedido = async (
    itensCarrinho: CarrinhoItem[],
    enderecoEntregaId: string,
    observacoes?: string,
    cashbackUsado: number = 0
  ) => {
    if (!cliente) {
      throw new Error('Cliente não encontrado')
    }

    setLoading(true)
    setError(null)

    try {
      // Calcular totais
      const subtotal = itensCarrinho.reduce((acc, item) => acc + item.preco_total, 0)
      const valorTotal = subtotal - cashbackUsado

      // Criar pedido
      const { data: pedido, error: pedidoError } = await supabase
        .from('pedidos')
        .insert({
          cliente_id: cliente.id,
          endereco_entrega_id: enderecoEntregaId,
          observacoes,
          valor_subtotal: subtotal,
          valor_desconto: 0,
          valor_frete: 0, // Será calculado posteriormente
          valor_total: valorTotal,
          cashback_usado: cashbackUsado,
          status: 'rascunho'
        })
        .select()
        .single()

      if (pedidoError) throw pedidoError

      // Criar itens do pedido
      const itensPedido = itensCarrinho.map(item => ({
        pedido_id: pedido.id,
        produto_id: item.produto.id,
        quantidade: item.quantidade,
        preco_unitario: item.preco_unitario,
        preco_total: item.preco_total
      }))

      const { error: itensError } = await supabase
        .from('itens_pedido')
        .insert(itensPedido)

      if (itensError) throw itensError

      // Atualizar cashback do cliente se foi usado
      if (cashbackUsado > 0) {
        const { error: cashbackError } = await supabase
          .from('clientes')
          .update({
            cashback_disponivel: cliente.cashback_disponivel - cashbackUsado
          })
          .eq('id', cliente.id)

        if (cashbackError) throw cashbackError
      }

      // Limpar carrinho
      await supabase
        .from('itens_carrinho')
        .delete()
        .eq('cliente_id', cliente.id)

      toast.success('Pedido criado com sucesso!')
      
      // Atualizar lista de pedidos
      await fetchPedidos()

      return pedido
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar pedido'
      setError(errorMessage)
      toast.error(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Cancelar pedido
  const cancelarPedido = async (pedidoId: string) => {
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase
        .from('pedidos')
        .update({ status: 'cancelado' })
        .eq('id', pedidoId)

      if (error) throw error

      toast.success('Pedido cancelado com sucesso!')
      await fetchPedidos()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao cancelar pedido'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Buscar detalhes de um pedido específico
  const buscarPedido = async (pedidoId: string): Promise<PedidoCompleto | null> => {
    try {
      const { data, error } = await supabase
        .from('pedidos')
        .select(`
          *,
          itens_pedido (
            *,
            produtos (
              id,
              nome,
              codigo,
              imagem_url
            )
          ),
          enderecos_entrega (
            nome_endereco,
            logradouro,
            numero,
            complemento,
            bairro,
            cidade,
            uf,
            cep
          )
        `)
        .eq('id', pedidoId)
        .single()

      if (error) throw error

      return data
    } catch (err) {
      console.error('Erro ao buscar pedido:', err)
      return null
    }
  }

  // Reordenar (adicionar itens de um pedido anterior ao carrinho)
  const reordenar = async (pedidoId: string) => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      // Buscar itens do pedido
      const { data: itens, error } = await supabase
        .from('itens_pedido')
        .select(`
          produto_id,
          quantidade,
          produtos (
            id,
            nome,
            codigo,
            ativo
          )
        `)
        .eq('pedido_id', pedidoId)

      if (error) throw error

      // Filtrar apenas produtos ativos
      const itensAtivos = itens?.filter(item => item.produtos?.ativo) || []

      if (itensAtivos.length === 0) {
        toast.error('Nenhum produto deste pedido está disponível')
        return
      }

      // Adicionar ao carrinho
      const itensCarrinho = itensAtivos.map(item => ({
        cliente_id: cliente.id,
        produto_id: item.produto_id,
        quantidade: item.quantidade
      }))

      const { error: carrinhoError } = await supabase
        .from('itens_carrinho')
        .upsert(itensCarrinho, {
          onConflict: 'cliente_id,produto_id'
        })

      if (carrinhoError) throw carrinhoError

      toast.success(`${itensAtivos.length} itens adicionados ao carrinho`)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao reordenar'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (cliente) {
      fetchPedidos()
    }
  }, [cliente])

  return {
    pedidos,
    loading,
    error,
    criarPedido,
    cancelarPedido,
    buscarPedido,
    reordenar,
    refetch: fetchPedidos
  }
}