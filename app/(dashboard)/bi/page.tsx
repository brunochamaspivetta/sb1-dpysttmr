'use client'

import { useState, useEffect } from 'react'
import { useBI } from '@/hooks/useBI'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Package,
  AlertTriangle,
  Calendar,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react'

const COLORS = ['#FF6B35', '#25D366', '#0066CC', '#FFD700', '#FF69B4', '#32CD32', '#FF4500', '#9370DB']

export default function BIPage() {
  const { metrics, loading, fetchDashboardMetrics } = useBI()
  const [selectedPeriod, setSelectedPeriod] = useState<'7_dias' | '30_dias' | '90_dias'>('30_dias')
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchDashboardMetrics({ periodo: selectedPeriod })
    setRefreshing(false)
  }

  const handlePeriodChange = async (period: '7_dias' | '30_dias' | '90_dias') => {
    setSelectedPeriod(period)
    await fetchDashboardMetrics({ periodo: period })
  }

  if (!metrics) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-gray-900">Business Intelligence</h1>
          <p className="text-gray-600 mt-1">
            Análise completa do seu negócio com insights acionáveis
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Seletor de Período */}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <select
              value={selectedPeriod}
              onChange={(e) => handlePeriodChange(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="7_dias">Últimos 7 dias</option>
              <option value="30_dias">Últimos 30 dias</option>
              <option value="90_dias">Últimos 90 dias</option>
            </select>
          </div>

          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Atualizar
          </Button>

          <Button>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* KPIs Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Vendas do Período
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {metrics?.vendas_mes.valor.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              })}
            </div>
            <div className="flex items-center mt-2">
              {(metrics?.vendas_mes?.crescimento ?? 0) >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
              )}
              <span className={`text-sm font-medium ${
                (metrics?.vendas_mes?.crescimento ?? 0) >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {(metrics?.vendas_mes?.crescimento ?? 0).toFixed(1)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">vs período anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pedidos
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {(metrics?.vendas_mes?.quantidade ?? 0).toLocaleString('pt-BR')}
            </div>
            <div className="flex items-center mt-2">
              <Package className="h-4 w-4 text-gray-500 mr-1" />
              <span className="text-sm text-gray-500">
                Ticket médio: {(metrics?.vendas_mes?.quantidade ?? 0) > 0 
                  ? ((metrics?.vendas_mes?.valor ?? 0) / (metrics?.vendas_mes?.quantidade ?? 1)).toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })
                  : 'R$ 0,00'
                }
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Clientes Ativos
            </CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {(metrics?.clientes_ativos?.total ?? 0).toLocaleString('pt-BR')}
            </div>
            <div className="flex items-center mt-2">
              <Badge variant="default" className="text-xs">
                +{metrics?.clientes_ativos?.novos_mes ?? 0} novos
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Taxa de Conversão
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {(metrics?.funil_vendas?.taxa_conversao ?? 0).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-500 mt-2">
              {metrics?.funil_vendas?.pedidos ?? 0} pedidos de {metrics?.funil_vendas?.visitantes ?? 0} visitantes
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendas por Categoria */}
        <Card>
          <CardHeader>
            <CardTitle>Vendas por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={metrics?.vendas_por_categoria}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ categoria, percentual }) => `${categoria} (${percentual.toFixed(1)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="valor"
                >
                  {metrics?.vendas_por_categoria.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => [
                  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                  'Valor'
                ]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Produtos Mais Vendidos */}
        <Card>
          <CardHeader>
            <CardTitle>Produtos Mais Vendidos</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metrics?.produtos_mais_vendidos.slice(0, 5)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="codigo" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis />
                <Tooltip 
                  formatter={(value: any, name: string) => [
                    name === 'quantidade_vendida' 
                      ? `${value} unidades`
                      : value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                    name === 'quantidade_vendida' ? 'Quantidade' : 'Valor Total'
                  ]}
                  labelFormatter={(label) => `Produto: ${label}`}
                />
                <Bar dataKey="quantidade_vendida" fill="#FF6B35" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Vendas por UF */}
        <Card>
          <CardHeader>
            <CardTitle>Vendas por Estado</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metrics?.vendas_por_uf.slice(0, 8)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="uf" />
                <YAxis />
                <Tooltip formatter={(value: any) => [
                  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                  'Valor'
                ]} />
                <Bar dataKey="valor" fill="#25D366" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Funil de Vendas */}
        <Card>
          <CardHeader>
            <CardTitle>Funil de Conversão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Visitantes', value: metrics?.funil_vendas?.visitantes || 0, color: 'bg-blue-500' },
                { label: 'Adicionaram ao Carrinho', value: metrics?.funil_vendas?.carrinho || 0, color: 'bg-yellow-500' },
                { label: 'Iniciaram Checkout', value: metrics?.funil_vendas?.checkout || 0, color: 'bg-orange-500' },
                { label: 'Finalizaram Pedido', value: metrics?.funil_vendas?.pedidos || 0, color: 'bg-green-500' }
              ].map((step, index) => {
                const total = metrics?.funil_vendas?.visitantes || 1
                const percentage = (step.value / total) * 100
                
                return (
                  <div key={step.label} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{step.label}</span>
                      <span className="text-sm text-gray-500">
                        {step.value.toLocaleString('pt-BR')} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${step.color}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contas a Receber */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Contas a Receber
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {(metrics?.contas_receber?.total ?? 0).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </div>
              <div className="text-sm text-blue-600 font-medium">Total</div>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {(metrics?.contas_receber?.em_aberto ?? 0).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </div>
              <div className="text-sm text-green-600 font-medium">Em Aberto</div>
            </div>

            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {(metrics?.contas_receber?.a_vencer_30_dias ?? 0).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </div>
              <div className="text-sm text-yellow-600 font-medium">Vence em 30 dias</div>
            </div>

            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600 flex items-center justify-center gap-1">
                <AlertTriangle className="h-5 w-5" />
                {(metrics?.contas_receber?.vencidas ?? 0).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </div>
              <div className="text-sm text-red-600 font-medium">Vencidas</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}