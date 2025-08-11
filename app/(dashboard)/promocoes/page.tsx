'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Gift, 
  Clock, 
  Percent, 
  Truck, 
  Star,
  Calendar,
  Target,
  Users,
  Package
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { format, differenceInDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { Promocao } from '@/lib/supabase/types'
import Link from 'next/link'

export default function PromocoesPage() {
  const [promocoes, setPromocoes] = useState<Promocao[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'todas' | 'ativas' | 'expirando'>('ativas')

  useEffect(() => {
    fetchPromocoes()
  }, [filter])

  const fetchPromocoes = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('promocoes')
        .select('*')
        .order('data_fim', { ascending: true })

      if (filter === 'ativas') {
        query = query
          .eq('ativo', true)
          .gte('data_fim', new Date().toISOString())
      } else if (filter === 'expirando') {
        const proximaSemana = new Date()
        proximaSemana.setDate(proximaSemana.getDate() + 7)
        
        query = query
          .eq('ativo', true)
          .gte('data_fim', new Date().toISOString())
          .lte('data_fim', proximaSemana.toISOString())
      }

      const { data, error } = await query

      if (error) throw error

      setPromocoes(data || [])
    } catch (error) {
      console.error('Erro ao buscar promoções:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPromocaoIcon = (tipo: string) => {
    const icons = {
      'desconto_percentual': Percent,
      'desconto_valor': Gift,
      'frete_gratis': Truck,
      'cashback_extra': Star
    }
    const Icon = icons[tipo as keyof typeof icons] || Gift
    return <Icon className="h-5 w-5" />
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
    return differenceInDays(new Date(dataFim), new Date())
  }

  const getUrgencyColor = (diasRestantes: number) => {
    if (diasRestantes <= 1) return 'bg-red-100 text-red-800'
    if (diasRestantes <= 3) return 'bg-yellow-100 text-yellow-800'
    if (diasRestantes <= 7) return 'bg-orange-100 text-orange-800'
    return 'bg-green-100 text-green-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Promoções e Ofertas</h1>
          <p className="text-gray-600 mt-1">
            Aproveite as melhores ofertas disponíveis
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="todas">Todas</option>
            <option value="ativas">Ativas</option>
            <option value="expirando">Expirando em breve</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Gift className="h-8 w-8 text-orange-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {promocoes.filter(p => p.ativo).length}
            </p>
            <p className="text-sm text-gray-600">Promoções Ativas</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-red-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {promocoes.filter(p => getDiasRestantes(p.data_fim) <= 3).length}
            </p>
            <p className="text-sm text-gray-600">Expirando em 3 dias</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Percent className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {promocoes.filter(p => p.tipo === 'desconto_percentual').length}
            </p>
            <p className="text-sm text-gray-600">Descontos %</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Truck className="h-8 w-8 text-blue-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {promocoes.filter(p => p.tipo === 'frete_gratis').length}
            </p>
            <p className="text-sm text-gray-600">Frete Grátis</p>
          </CardContent>
        </Card>
      </div>

      {/* Promotions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-48 bg-gray-200 rounded-lg"></div>
            </div>
          ))
        ) : promocoes.length === 0 ? (
          <div className="col-span-full">
            <Card>
              <CardContent className="text-center py-12">
                <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Nenhuma promoção encontrada</p>
              </CardContent>
            </Card>
          </div>
        ) : (
          promocoes.map((promocao) => {
            const diasRestantes = getDiasRestantes(promocao.data_fim)
            const isExpiringSoon = diasRestantes <= 3
            
            return (
              <Card key={promocao.id} className={`hover:shadow-lg transition-all duration-300 ${
                isExpiringSoon ? 'ring-2 ring-red-200' : ''
              }`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        {getPromocaoIcon(promocao.tipo)}
                      </div>
                      <CardTitle className="text-lg">{promocao.nome}</CardTitle>
                    </div>
                    
                    <Badge className={getUrgencyColor(diasRestantes)}>
                      <Clock className="h-3 w-3 mr-1" />
                      {diasRestantes === 0 ? 'Último dia' : 
                       diasRestantes === 1 ? '1 dia' : 
                       `${diasRestantes} dias`}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg">
                    <p className="text-3xl font-bold text-orange-600">
                      {getPromocaoDescricao(promocao)}
                    </p>
                  </div>

                  {promocao.descricao && (
                    <p className="text-sm text-gray-600">{promocao.descricao}</p>
                  )}

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Válida até:</span>
                      <span className="font-medium">
                        {format(new Date(promocao.data_fim), 'dd/MM/yyyy', { locale: ptBR })}
                      </span>
                    </div>
                    
                    {promocao.valor_minimo_pedido > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Valor mínimo:</span>
                        <span className="font-medium">
                          {promocao.valor_minimo_pedido.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </span>
                      </div>
                    )}
                    
                    {promocao.limite_uso_cliente && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Limite por cliente:</span>
                        <span className="font-medium">{promocao.limite_uso_cliente}x</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <Link href="/dashboard/catalogo">
                      <Button className="w-full">
                        <Package className="h-4 w-4 mr-2" />
                        Aproveitar Oferta
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}