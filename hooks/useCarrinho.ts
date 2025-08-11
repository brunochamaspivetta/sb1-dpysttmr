'use client'

import { useState } from 'react'

interface CarrinhoItem {
  id: string
  cliente_id: string
  produto_id: string
  quantidade: number
  preco_atual: number
  created_at: string
  updated_at: string
  produtos: {
    id: string
    codigo: string
    nome: string
    descricao?: string
    preco_base: number
    imagens?: string[]
    estoque_atual: number
    unidade_medida: string
    ativo: boolean
  }
}

interface CarrinhoResumo {
  subtotal: number
  desconto: number
  frete: number
  total: number
  promocoes_aplicadas?: Array<{
    id: string
    nome: string
    tipo: string
    valor: number
  }>
}

export function useCarrinho() {
  const [itens, setItens] = useState<CarrinhoItem[]>([])
  const [resumo, setResumo] = useState<CarrinhoResumo | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const adicionarItem = async (produtoId: string, quantidade: number = 1) => {
    console.log('🛒 Mock: Adding item to cart:', produtoId, 'qty:', quantidade)
    console.log('✅ Item adicionado ao carrinho (simulado)')
  }

  const atualizarQuantidade = async (itemId: string, quantidade: number) => {
    console.log('🔄 Mock: Updating quantity:', itemId, 'to:', quantidade)
  }

  const removerItem = async (itemId: string) => {
    console.log('🗑️ Mock: Removing item:', itemId)
  }

  const limparCarrinho = async () => {
    console.log('🧹 Mock: Clearing cart')
    setItens([])
    setResumo(null)
  }

  const validarCarrinho = async () => {
    console.log('✅ Mock: Cart validated')
    return true
  }

  const refetch = async () => {
    console.log('🔄 Mock: Cart refetched')
  }

  return {
    itens,
    resumo,
    loading,
    error,
    adicionarItem,
    atualizarQuantidade,
    removerItem,
    limparCarrinho,
    validarCarrinho,
    refetch
  }
}