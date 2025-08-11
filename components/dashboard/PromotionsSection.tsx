'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Gift, Clock, ArrowRight } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { Promocao } from '@/lib/supabase/types'
import Link from 'next/link'

export function PromotionsSection() {
  const [promocoes, setPromocoes] = useState<Promocao[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPromocoes()
  }, [])

  const fetchPromocoes = async () => {
    try {
      const { data, error } = await supabase
        .from('promocoes')
        .select('*')
        .eq('ativo', true)
        .gte('data_fim', new Date().toISOString())
        .order('data_fim', { ascending: true })
        .limit(3)

      if (error) throw error

      setPromocoes(data || [])
    } catch (error) {
      console.error('Erro ao buscar promoções:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPromocaoIcon = (tipo: string) => {
    switch (tipo) {
      case 'desconto_percentual':
      case 'desconto_valor':
        return '💰'
      case 'frete_gratis':
        return '🚚'
      case 'cashback_extra':
        return '💎'
      default:
        return '🎁'
    }
  }

  const getPromocaoDescricao = (promocao: Promocao) => {
    switch (promocao.tipo) {
      case 'desconto_percentual':
        return `${promocao.valor}% de desconto`
      case 'desconto_valor':
        return `R$ ${promocao.valor.toFixed(2)} de desconto`
      case 'frete_gratis':
        return 'Frete grátis'
      case 'cashback_extra':
        return `+${promocao.valor}% de cashback`
      default:
        return promocao.descricao || 'Promoção especial'
    }
  }

  const getDiasRestantes = (dataFim: string) => {
    const hoje = new Date()
    const fim = new Date(dataFim)
    const diffTime = fim.getTime() - hoje.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Gift className="h-5 w-5 text-orange-500" />
            Promoções Ativas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-gray-200 rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (promocoes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Gift className="h-5 w-5 text-orange-500" />
            Promoções Ativas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Gift className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Nenhuma promoção ativa no momento</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Gift className="h-5 w-5 text-orange-500" />
          Promoções Ativas
        </CardTitle>
        <Link href="/dashboard/promocoes">
          <Button variant="outline" size="sm">
            Ver Todas
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {promocoes.map((promocao) => {
            const diasRestantes = getDiasRestantes(promocao.data_fim)
            
            return (
              <div
                key={promocao.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {getPromocaoIcon(promocao.tipo)}
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {promocao.nome}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {getPromocaoDescricao(promocao)}
                    </p>
                    
                    {promocao.valor_minimo_pedido > 0 && (
                      <p className="text-xs text-gray-500">
                        Mín: {promocao.valor_minimo_pedido.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <Badge
                    variant={diasRestantes <= 3 ? 'destructive' : 'outline'}
                    className="mb-2"
                  >
                    <Clock className="h-3 w-3 mr-1" />
                    {diasRestantes === 1 ? 'Último dia' : `${diasRestantes} dias`}
                  </Badge>
                  
                  <p className="text-xs text-gray-500">
                    Até {format(new Date(promocao.data_fim), 'dd/MM', { locale: ptBR })}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <Link href="/dashboard/catalogo">
            <Button className="w-full" variant="outline">
              Aproveitar Promoções
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}