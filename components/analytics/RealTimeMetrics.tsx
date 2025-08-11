'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Activity, 
  Users, 
  ShoppingCart, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Zap,
  Eye,
  Clock,
  Target,
  Wifi,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface RealTimeMetricsProps {
  autoRefresh?: boolean
  refreshInterval?: number
}

export function RealTimeMetrics({ autoRefresh = true, refreshInterval = 5000 }: RealTimeMetricsProps) {
  const [metrics, setMetrics] = useState<any>(null)
  const [isLive, setIsLive] = useState(autoRefresh)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [realtimeData, setRealtimeData] = useState<any[]>([])

  useEffect(() => {
    loadMetrics()
    
    if (isLive) {
      const interval = setInterval(() => {
        updateRealtimeData()
      }, refreshInterval)
      
      return () => clearInterval(interval)
    }
  }, [isLive, refreshInterval])

  const loadMetrics = async () => {
    // Simular métricas em tempo real
    const mockMetrics = {
      usuarios_online: 247,
      vendas_hoje: 89340,
      pedidos_pendentes: 23,
      conversao_atual: 3.8,
      performance_sistema: 98.5,
      alertas_ativos: 2,
      transacoes_por_minuto: 12.4,
      tempo_resposta_medio: 245
    }

    setMetrics(mockMetrics)
    setLastUpdate(new Date())
    
    // Inicializar dados do gráfico
    const initialData = Array.from({ length: 20 }, (_, i) => ({
      time: new Date(Date.now() - (19 - i) * 60000).toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      vendas: 800 + Math.random() * 400,
      usuarios: 200 + Math.random() * 100,
      conversao: 3 + Math.random() * 2
    }))
    
    setRealtimeData(initialData)
  }

  const updateRealtimeData = () => {
    if (!metrics) return

    setRealtimeData(prev => {
      const newData = [...prev.slice(1), {
        time: new Date().toLocaleTimeString('pt-BR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        vendas: 800 + Math.random() * 400,
        usuarios: 200 + Math.random() * 100,
        conversao: 3 + Math.random() * 2
      }]
      return newData
    })

    // Atualizar métricas principais
    setMetrics((prev: any) => ({
      ...prev,
      usuarios_online: prev.usuarios_online + Math.floor(Math.random() * 10 - 5),
      vendas_hoje: prev.vendas_hoje + Math.floor(Math.random() * 1000),
      transacoes_por_minuto: 10 + Math.random() * 5,
      tempo_resposta_medio: 200 + Math.random() * 100
    }))

    setLastUpdate(new Date())
  }

  const toggleLiveMode = () => {
    setIsLive(!isLive)
  }

  const manualRefresh = () => {
    updateRealtimeData()
  }

  if (!metrics) {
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
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-900">Métricas em Tempo Real</h2>
          <Badge variant={isLive ? 'default' : 'secondary'} className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
            {isLive ? 'AO VIVO' : 'PAUSADO'}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Atualizado: {lastUpdate.toLocaleTimeString('pt-BR')}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLiveMode}
          >
            <Wifi className="h-4 w-4 mr-1" />
            {isLive ? 'Pausar' : 'Ativar'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={manualRefresh}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Real-time Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Usuários Online</p>
                <p className="text-3xl font-bold text-blue-900">
                  {metrics.usuarios_online.toLocaleString('pt-BR')}
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1">
              <Activity className="h-3 w-3 text-blue-600" />
              <span className="text-xs text-blue-600">Ativo agora</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Vendas Hoje</p>
                <p className="text-3xl font-bold text-green-900">
                  {metrics.vendas_hoje.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-500 rounded-full flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-600">+12% vs ontem</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">Pedidos Pendentes</p>
                <p className="text-3xl font-bold text-orange-900">
                  {metrics.pedidos_pendentes}
                </p>
              </div>
              <div className="h-12 w-12 bg-orange-500 rounded-full flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1">
              <Clock className="h-3 w-3 text-orange-600" />
              <span className="text-xs text-orange-600">Aguardando aprovação</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">Taxa Conversão</p>
                <p className="text-3xl font-bold text-purple-900">
                  {metrics.conversao_atual.toFixed(1)}%
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-500 rounded-full flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-purple-600" />
              <span className="text-xs text-purple-600">Acima da meta</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-500" />
            Atividade em Tempo Real
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={realtimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="vendas" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={false}
                name="Vendas (R$)"
              />
              <Line 
                type="monotone" 
                dataKey="usuarios" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={false}
                name="Usuários Online"
              />
              <Line 
                type="monotone" 
                dataKey="conversao" 
                stroke="#F59E0B" 
                strokeWidth={2}
                dot={false}
                name="Conversão (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* System Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance do Sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Performance Geral</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${metrics.performance_sistema}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-bold text-green-600">
                    {metrics.performance_sistema}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Tempo de Resposta</span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(metrics.tempo_resposta_medio)}ms
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Transações/min</span>
                <span className="text-sm font-bold text-purple-600">
                  {metrics.transacoes_por_minuto.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Alertas Ativos</span>
                <Badge variant={metrics.alertas_ativos > 0 ? 'destructive' : 'default'}>
                  {metrics.alertas_ativos}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { evento: 'Novo pedido criado', usuario: 'Cliente ABC Ltda', tempo: '2 min atrás', tipo: 'pedido' },
                { evento: 'Pagamento aprovado', usuario: 'Empresa XYZ', tempo: '5 min atrás', tipo: 'pagamento' },
                { evento: 'Produto visualizado', usuario: 'Construções DEF', tempo: '8 min atrás', tipo: 'visualizacao' },
                { evento: 'Carrinho abandonado', usuario: 'Indústria GHI', tempo: '12 min atrás', tipo: 'abandono' }
              ].map((atividade, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    atividade.tipo === 'pedido' ? 'bg-green-500' :
                    atividade.tipo === 'pagamento' ? 'bg-blue-500' :
                    atividade.tipo === 'visualizacao' ? 'bg-purple-500' : 'bg-yellow-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{atividade.evento}</p>
                    <p className="text-xs text-gray-500">{atividade.usuario}</p>
                  </div>
                  <span className="text-xs text-gray-400">{atividade.tempo}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}