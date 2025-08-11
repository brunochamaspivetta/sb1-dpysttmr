'use client'

import { useState } from 'react'
import { useCarrinho } from '@/hooks/useCarrinho'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  Package,
  CreditCard,
  Truck,
  Gift
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function CarrinhoPage() {
  const { itens, resumo, loading, atualizarQuantidade, removerItem, limparCarrinho } = useCarrinho()
  const { cliente } = useAuth()
  const [cashbackUsado, setCashbackUsado] = useState(0)

  const handleQuantityChange = async (itemId: string, novaQuantidade: number) => {
    if (novaQuantidade < 1) return
    await atualizarQuantidade(itemId, novaQuantidade)
  }

  const handleRemoveItem = async (itemId: string) => {
    await removerItem(itemId)
  }

  const handleClearCart = async () => {
    if (confirm('Tem certeza que deseja limpar o carrinho?')) {
      await limparCarrinho()
    }
  }

  const maxCashback = cliente?.cashback_disponivel || 0
  const totalComCashback = (resumo?.total || 0) - cashbackUsado

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
            <div className="h-80 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!itens || itens.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Meu Carrinho</h1>
        
        <div className="text-center py-12">
          <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Seu carrinho está vazio
          </h3>
          <p className="text-gray-500 mb-6">
            Adicione produtos ao carrinho para continuar
          </p>
          <Link href="/dashboard/catalogo">
            <Button>
              <Package className="h-4 w-4 mr-2" />
              Ver Catálogo
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Meu Carrinho</h1>
        <Button
          variant="outline"
          onClick={handleClearCart}
          className="text-red-600 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Limpar Carrinho
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items do Carrinho */}
        <div className="lg:col-span-2 space-y-4">
          {itens.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    {item.produtos.imagens && item.produtos.imagens.length > 0 ? (
                      <Image
                        src={item.produtos.imagens[0]}
                        alt={item.produtos.nome}
                        width={80}
                        height={80}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.produtos.nome}</h3>
                    <p className="text-sm text-gray-500">Cód: {item.produtos.codigo}</p>
                    <p className="text-sm text-gray-500">
                      Estoque disponível: {item.produtos.estoque_atual}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuantityChange(item.id, item.quantidade - 1)}
                        disabled={item.quantidade <= 1}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      
                      <span className="w-12 text-center font-medium">
                        {item.quantidade}
                      </span>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuantityChange(item.id, item.quantidade + 1)}
                        disabled={item.quantidade >= item.produtos.estoque_atual}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <p className="font-medium text-gray-900">
                        {(item.preco_atual * item.quantidade).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                      <p className="text-sm text-gray-500">
                        {item.preco_atual.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })} cada
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Resumo do Pedido */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Resumo do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{resumo?.subtotal.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}</span>
              </div>

              {resumo?.desconto && resumo.desconto > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Desconto</span>
                  <span>-{resumo.desconto.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Frete</span>
                <span>
                  {resumo?.frete === 0 ? (
                    <Badge variant="default" className="text-xs">Grátis</Badge>
                  ) : (
                    resumo?.frete.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })
                  )}
                </span>
              </div>

              {/* Cashback */}
              {maxCashback > 0 && (
                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-medium">Usar Cashback</span>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="0,00"
                      value={cashbackUsado}
                      onChange={(e) => setCashbackUsado(Math.min(Number(e.target.value), maxCashback, resumo?.total || 0))}
                      max={Math.min(maxCashback, resumo?.total || 0)}
                      min={0}
                      step={0.01}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCashbackUsado(Math.min(maxCashback, resumo?.total || 0))}
                    >
                      Máximo
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Disponível: {maxCashback.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}
                  </p>
                </div>
              )}

              {cashbackUsado > 0 && (
                <div className="flex justify-between text-orange-600">
                  <span>Cashback usado</span>
                  <span>-{cashbackUsado.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}</span>
                </div>
              )}

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{totalComCashback.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}</span>
                </div>
              </div>

              <Link href="/dashboard/checkout">
                <Button className="w-full" size="lg">
                  <Truck className="h-4 w-4 mr-2" />
                  Finalizar Pedido
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Promoções Aplicadas */}
          {resumo?.promocoes_aplicadas && resumo.promocoes_aplicadas.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-600">
                  <Gift className="h-5 w-5" />
                  Promoções Aplicadas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {resumo.promocoes_aplicadas.map((promocao) => (
                    <div key={promocao.id} className="flex items-center justify-between">
                      <span className="text-sm">{promocao.nome}</span>
                      <Badge variant="default" className="text-xs">
                        {promocao.tipo === 'desconto_percentual' ? `${promocao.valor}%` : 
                         promocao.tipo === 'desconto_valor' ? `R$ ${promocao.valor}` :
                         'Frete Grátis'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}