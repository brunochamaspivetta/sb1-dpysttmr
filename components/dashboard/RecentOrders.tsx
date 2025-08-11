'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eye, RotateCcw } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { Pedido } from '@/lib/supabase/types'
import Link from 'next/link'

interface RecentOrdersProps {
  pedidos: Pedido[]
  onReorder?: (pedidoId: string) => void
}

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

export function RecentOrders({ pedidos, onReorder }: RecentOrdersProps) {
  if (pedidos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Pedidos Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">Nenhum pedido encontrado</p>
            <Link href="/dashboard/catalogo">
              <Button>
                Fazer Primeiro Pedido
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Pedidos Recentes</CardTitle>
        <Link href="/dashboard/pedidos">
          <Button variant="outline" size="sm">
            Ver Todos
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pedidos.map((pedido) => (
            <div
              key={pedido.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-medium text-gray-900">
                    Pedido #{pedido.numero_pedido}
                  </span>
                  <Badge variant={statusColors[pedido.status]}>
                    {statusLabels[pedido.status]}
                  </Badge>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    Data: {format(new Date(pedido.created_at), 'dd/MM/yyyy', { locale: ptBR })}
                  </p>
                  <p className="font-medium text-gray-900">
                    Total: {pedido.valor_total.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link href={`/dashboard/pedidos/${pedido.id}`}>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    Ver
                  </Button>
                </Link>
                
                {pedido.status === 'entregue' && onReorder && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onReorder(pedido.id)}
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    Reordenar
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}