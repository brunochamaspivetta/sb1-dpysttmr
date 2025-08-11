'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Package,
  Target,
  Zap,
  Brain,
  BarChart3,
  PieChart
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

interface AdvancedMetricsProps {
  clienteId?: string
  periodo?: '7_dias' | '30_dias' | '90_dias'
}

export function AdvancedMetrics({ clienteId, periodo = '30_dias' }: AdvancedMetricsProps) {
  const [metrics, setMetrics] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeMetric, setActiveMetric] = useState<'vendas' | 'clientes' | 'produtos' | 'performance'>('vendas')

  useEffect(() => {
    loadAdvancedMetrics()
  }, [clienteId, periodo])

  const loadAdvancedMetrics = async () => {
    setLoading(true)
    
    // Simular dados avançados de métricas
    const mockMetrics = {
      vendas: {
        crescimento_periodo: 23.5,
        ticket_medio: 2847.50,
        margem_media: 34.2,
        conversao_rate: 3.8,
        tendencia_data: Array.from({ length: 30 }, (_, i) => ({
          dia: i + 1,
          vendas: 15000 + Math.random() * 10000,
          meta: 20000,
          margem: 30 + Math.random() * 10
        }))
      },
      clientes: {
        novos_clientes: 47,
        clientes_ativos: 1247,
        taxa_retencao: 87.3,
        lifetime_value: 45670,
        segmentacao: [
          { segmento: 'Premium', quantidade: 234, valor: 890000 },
          { segmento: 'Corporativo', quantidade: 567, valor: 1200000 },
          { segmento: 'Pequeno Negócio', quantidade: 446, valor: 340000 }
        ]
      },
      produtos: {
        mais_vendidos: [
          { nome: 'Furadeira Bosch GSB 550', vendas: 234, receita: 45670 },
          { nome: 'Parafusadeira Makita DF331D', vendas: 189, receita: 38920 },
          { nome: 'Serra Circular Skil 5402', vendas: 156, receita: 31240 }
        ],
        categorias_performance: [
          { categoria: 'Ferramentas Elétricas', crescimento: 15.3, margem: 32.1 },
          { categoria: 'Equipamentos Segurança', crescimento: 8.7, margem: 28.5 },
          { categoria: 'Materiais Construção', crescimento: -2.1, margem: 22.8 }
        ]
      },
      performance: {
        eficiencia_operacional: 92.4,
        satisfacao_cliente: 4.7,
        tempo_resposta_medio: 2.3,
        taxa_erro: 0.8,
        kpis: [
          { nome: 'Pedidos/Hora', valor: 23.4, meta: 25, status: 'warning' },
          { nome: 'Conversão', valor: 3.8, meta: 4.0, status: 'good' },
          { nome: 'Ticket Médio', valor: 2847, meta: 2500, status: 'excellent' },
          { nome: 'Margem', valor: 34.2, meta: 30, status: 'excellent' }
        ]
      }
    }

    setTimeout(() => {
      setMetrics(mockMetrics)
      setLoading(false)
    }, 1000)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      excellent: 'bg-green-100 text-green-800',
      good: 'bg-blue-100 text-blue-800',
      warning: 'bg-yellow-100 text-yellow-800',
      critical: 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Metric Selector */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'vendas', label: 'Vendas', icon: DollarSign },
          { id: 'clientes', label: 'Clientes', icon: Users },
          { id: 'produtos', label: 'Produtos', icon: Package },
          { id: 'performance', label: 'Performance', icon: Target }
        ].map((metric) => {
          const Icon = metric.icon
          return (
            <Button
              key={metric.id}
              variant={activeMetric === metric.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveMetric(metric.id as any)}
            >
              <Icon className="h-4 w-4 mr-2" />
              {metric.label}
            </Button>
          )
        })}
      </div>

      {/* Vendas Metrics */}
      {activeMetric === 'vendas' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Crescimento</p>
                    <p className="text-2xl font-bold text-green-600">
                      +{metrics.vendas.crescimento_periodo}%
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Ticket Médio</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(metrics.vendas.ticket_medio)}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Margem Média</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {metrics.vendas.margem_media}%
                    </p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Taxa Conversão</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {metrics.vendas.conversao_rate}%
                    </p>
                  </div>
                  <Target className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Tendência de Vendas vs Meta</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={metrics.vendas.tendencia_data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis />
                  <Tooltip formatter={(value: any) => [formatCurrency(value), 'Valor']} />
                  <Area 
                    type="monotone" 
                    dataKey="vendas" 
                    stackId="1"
                    stroke="#3B82F6" 
                    fill="#3B82F6"
                    fillOpacity={0.3}
                    name="Vendas Reais"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="meta" 
                    stackId="2"
                    stroke="#10B981" 
                    fill="#10B981"
                    fillOpacity={0.2}
                    strokeDasharray="5 5"
                    name="Meta"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Clientes Metrics */}
      {activeMetric === 'clientes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Novos Clientes</p>
                    <p className="text-2xl font-bold text-green-600">
                      +{metrics.clientes.novos_clientes}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Clientes Ativos</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {metrics.clientes.clientes_ativos.toLocaleString('pt-BR')}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Taxa Retenção</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {metrics.clientes.taxa_retencao}%
                    </p>
                  </div>
                  <Target className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">LTV Médio</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {formatCurrency(metrics.clientes.lifetime_value)}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Segmentação de Clientes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {metrics.clientes.segmentacao.map((segmento: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{segmento.segmento}</h4>
                      <p className="text-sm text-gray-600">{segmento.quantidade} clientes</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        {formatCurrency(segmento.valor)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatCurrency(segmento.valor / segmento.quantidade)} por cliente
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Produtos Metrics */}
      {activeMetric === 'produtos' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Produtos Mais Vendidos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {metrics.produtos.mais_vendidos.map((produto: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-orange-600 font-bold text-sm">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{produto.nome}</p>
                          <p className="text-sm text-gray-500">{produto.vendas} unidades</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{formatCurrency(produto.receita)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance por Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {metrics.produtos.categorias_performance.map((categoria: any, index: number) => (
                    <div key={index} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{categoria.categoria}</h4>
                        <div className="flex items-center gap-2">
                          {categoria.crescimento >= 0 ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500" />
                          )}
                          <span className={`text-sm font-medium ${
                            categoria.crescimento >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {categoria.crescimento > 0 ? '+' : ''}{categoria.crescimento}%
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Margem:</span>
                        <span className="font-medium">{categoria.margem}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Performance Metrics */}
      {activeMetric === 'performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-green-600">
                  {metrics.performance.eficiencia_operacional}%
                </p>
                <p className="text-sm text-gray-600">Eficiência Operacional</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {metrics.performance.satisfacao_cliente}/5
                </p>
                <p className="text-sm text-gray-600">Satisfação Cliente</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-purple-600">
                  {metrics.performance.tempo_resposta_medio}s
                </p>
                <p className="text-sm text-gray-600">Tempo Resposta</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="h-8 w-8 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-orange-600">
                  {metrics.performance.taxa_erro}%
                </p>
                <p className="text-sm text-gray-600">Taxa de Erro</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>KPIs de Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {metrics.performance.kpis.map((kpi: any, index: number) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{kpi.nome}</h4>
                      <Badge className={getStatusColor(kpi.status)}>
                        {kpi.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-gray-900">
                          {typeof kpi.valor === 'number' && kpi.valor > 1000 
                            ? formatCurrency(kpi.valor)
                            : kpi.valor
                          }
                        </p>
                        <p className="text-sm text-gray-500">
                          Meta: {typeof kpi.meta === 'number' && kpi.meta > 1000 
                            ? formatCurrency(kpi.meta)
                            : kpi.meta
                          }
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-medium ${
                          kpi.valor >= kpi.meta ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {((kpi.valor / kpi.meta - 1) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}