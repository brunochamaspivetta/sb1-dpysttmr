'use client'

import { useState } from 'react'
import { usePedidos } from '@/hooks/usePedidos'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Package, 
  Clock, 
  Eye, 
  RotateCcw,
  Search,
  Filter,
  Download,
  Truck,
  CheckCircle
} from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import Link from 'next/link'

const statusColors = {
  rascunho: 'secondary',
  pendente: 'outline',
  aprovado: 'default',
  faturado: 'default',
  enviado: 'default',
  entregue: 'default',
  cancelado: 'destructive'
} as const

const statusLabels = {
  rascunho: 'Rascunho',
  pendente: 'Pendente',
  aprovado: 'Aprovado',
  faturado: 'Faturado',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado'
}

export default function PedidosPage() {
  const { pedidos, loading, reordenar, cancelarPedido } = usePedidos()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filteredPedidos = pedidos.filter(pedido => {
    const matchesSearch = pedido.numero_pedido.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || pedido.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleReorder = async (pedidoId: string) => {
    try {
      await reordenar(pedidoId)
    } catch (error) {
      console.error('Erro ao reordenar:', error)
    }
  }

  const handleCancelOrder = async (pedidoId: string) => {
    if (confirm('Tem certeza que deseja cancelar este pedido?')) {
      try {
        await cancelarPedido(pedidoId)
      } catch (error) {
        console.error('Erro ao cancelar pedido:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meus Pedidos</h1>
          <p className="text-gray-600 mt-1">
            Acompanhe o status dos seus pedidos
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por número do pedido..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <option value="">Todos os status</option>
          <option value="pendente">Pendente</option>
          <option value="aprovado">Aprovado</option>
          <option value="faturado">Faturado</option>
          <option value="enviado">Enviado</option>
          <option value="entregue">Entregue</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredPedidos.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm || statusFilter ? 'Nenhum pedido encontrado' : 'Nenhum pedido realizado'}
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter 
                  ? 'Tente ajustar os filtros de busca'
                  : 'Faça seu primeiro pedido para começar'
                }
              </p>
              {!searchTerm && !statusFilter && (
                <Link href="/dashboard/catalogo">
                  <Button>
                    <Package className="h-4 w-4 mr-2" />
                    Ver Catálogo
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ) : (
          filteredPedidos.map((pedido) => (
            <Card key={pedido.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Package className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        Pedido #{pedido.numero_pedido}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {format(new Date(pedido.created_at), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Badge variant={statusColors[pedido.status]}>
                      {statusLabels[pedido.status]}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <span className="text-sm font-medium text-gray-600">Subtotal:</span>
                    <p className="text-lg font-bold text-gray-900">
                      {pedido.valor_subtotal.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Frete:</span>
                    <p className="text-lg font-bold text-gray-900">
                      {pedido.valor_frete.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Desconto:</span>
                    <p className="text-lg font-bold text-green-600">
                      -{pedido.valor_desconto.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Total:</span>
                    <p className="text-xl font-bold text-orange-600">
                      {pedido.valor_total.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </p>
                  </div>
                </div>

                {pedido.observacoes && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-600">Observações:</span>
                    <p className="text-sm text-gray-700 mt-1">{pedido.observacoes}</p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {pedido.status === 'enviado' && (
                      <div className="flex items-center gap-1 text-blue-600">
                        <Truck className="h-4 w-4" />
                        <span className="text-sm">Em transporte</span>
                      </div>
                    )}
                    {pedido.status === 'entregue' && (
                      <div className="flex items-center gap-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Entregue</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link href={`/dashboard/pedidos/${pedido.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalhes
                      </Button>
                    </Link>
                    
                    {pedido.status === 'entregue' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReorder(pedido.id)}
                      >
                        <RotateCcw className="h-4 w-4 mr-1" />
                        Reordenar
                      </Button>
                    )}
                    
                    {pedido.status === 'pendente' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCancelOrder(pedido.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Cancelar
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}