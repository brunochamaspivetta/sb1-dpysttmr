'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  BarChart3,
  FileText,
  Truck,
  CreditCard,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Trash2,
  Eye,
  RefreshCw,
  Bell,
  Calendar,
  Globe,
  Shield,
  Zap,
  X,
  Brain,
  Radio,
  Smartphone
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function AdminPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'produtos' | 'clientes' | 'pedidos' | 'financeiro' | 'marketing' | 'relatorios' | 'sistema' | 'ia' | 'iot'>('dashboard')
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  // Estados para dados
  const [dashboardStats, setDashboardStats] = useState<any>(null)
  const [produtos, setProdutos] = useState<any[]>([])
  const [clientes, setClientes] = useState<any[]>([])
  const [pedidos, setPedidos] = useState<any[]>([])
  const [alertas, setAlertas] = useState<any[]>([])
  const [aiModels, setAiModels] = useState<any[]>([])
  const [iotDevices, setIotDevices] = useState<any[]>([])

  useEffect(() => {
    loadDashboardData()
  }, [])

  useEffect(() => {
    switch (activeTab) {
      case 'produtos':
        loadProdutos()
        break
      case 'clientes':
        loadClientes()
        break
      case 'pedidos':
        loadPedidos()
        break
      case 'ia':
        loadAIModels()
        break
      case 'iot':
        loadIoTDevices()
        break
    }
  }, [activeTab])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Simular dados do dashboard
      setDashboardStats({
        vendas_hoje: 45780,
        vendas_mes: 1234567,
        pedidos_pendentes: 23,
        clientes_ativos: 1847,
        produtos_estoque_baixo: 12,
        crescimento_vendas: 15.3,
        taxa_conversao: 3.2,
        ticket_medio: 2847,
        modelos_ia_ativos: 4,
        dispositivos_iot: 23,
        usuarios_online: 247,
        performance_sistema: 98.5
      })

      // Carregar alertas
      setAlertas([
        { id: 1, tipo: 'estoque', mensagem: '12 produtos com estoque baixo', severidade: 'warning' },
        { id: 2, tipo: 'pedido', mensagem: '5 pedidos aguardando aprovação', severidade: 'info' },
        { id: 3, tipo: 'sistema', mensagem: 'Backup automático concluído', severidade: 'success' },
        { id: 4, tipo: 'ia', mensagem: 'Modelo de churn retreinado com sucesso', severidade: 'success' },
        { id: 5, tipo: 'iot', mensagem: '2 sensores com bateria baixa', severidade: 'warning' }
      ])
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadAIModels = async () => {
    setLoading(true)
    try {
      setAiModels([
        {
          id: '1',
          nome: 'Previsão de Vendas',
          tipo: 'sales_forecast',
          status: 'ativo',
          acuracia: 87.3,
          ultima_execucao: '2024-01-20 14:30',
          predicoes_hoje: 156,
          confianca_media: 0.89
        },
        {
          id: '2',
          nome: 'Detecção de Churn',
          tipo: 'churn_prediction',
          status: 'ativo',
          acuracia: 82.1,
          ultima_execucao: '2024-01-20 15:45',
          predicoes_hoje: 89,
          confianca_media: 0.84
        },
        {
          id: '3',
          nome: 'Previsão de Demanda',
          tipo: 'demand_forecast',
          status: 'treinando',
          acuracia: 91.5,
          ultima_execucao: '2024-01-20 12:15',
          predicoes_hoje: 234,
          confianca_media: 0.92
        },
        {
          id: '4',
          nome: 'Otimização de Preços',
          tipo: 'price_optimization',
          status: 'ativo',
          acuracia: 79.8,
          ultima_execucao: '2024-01-20 16:20',
          predicoes_hoje: 67,
          confianca_media: 0.81
        }
      ])
    } catch (error) {
      console.error('Erro ao carregar modelos IA:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadIoTDevices = async () => {
    setLoading(true)
    try {
      setIotDevices([
        {
          id: '1',
          nome: 'Sensor Temperatura Estoque A',
          tipo: 'sensor_temperatura',
          status: 'ativo',
          localizacao: 'Estoque Principal - Setor A',
          bateria: 87,
          ultima_leitura: '22.5°C',
          ultima_comunicacao: '2024-01-20 16:45'
        },
        {
          id: '2',
          nome: 'Monitor Umidade Depósito',
          tipo: 'sensor_umidade',
          status: 'ativo',
          localizacao: 'Depósito - Setor B',
          bateria: 92,
          ultima_leitura: '45%',
          ultima_comunicacao: '2024-01-20 16:44'
        },
        {
          id: '3',
          nome: 'Detector Movimento Portão',
          tipo: 'sensor_movimento',
          status: 'alerta',
          localizacao: 'Entrada Principal',
          bateria: 23,
          ultima_leitura: 'Movimento detectado',
          ultima_comunicacao: '2024-01-20 16:30'
        }
      ])
    } catch (error) {
      console.error('Erro ao carregar dispositivos IoT:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadProdutos = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('produtos')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setProdutos(data || [])
    } catch (error) {
      console.error('Erro ao carregar produtos:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadClientes = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('clientes')
        .select(`
          *,
          usuarios (nome, email)
        `)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setClientes(data || [])
    } catch (error) {
      console.error('Erro ao carregar clientes:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadPedidos = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('pedidos')
        .select(`
          *,
          clientes (razao_social, cnpj)
        `)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setPedidos(data || [])
    } catch (error) {
      console.error('Erro ao carregar pedidos:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: any; label: string }> = {
      ativo: { variant: 'default', label: 'Ativo' },
      inativo: { variant: 'secondary', label: 'Inativo' },
      pendente: { variant: 'outline', label: 'Pendente' },
      aprovado: { variant: 'default', label: 'Aprovado' },
      cancelado: { variant: 'destructive', label: 'Cancelado' },
      entregue: { variant: 'default', label: 'Entregue' },
      treinando: { variant: 'outline', label: 'Treinando' },
      alerta: { variant: 'destructive', label: 'Alerta' }
    }
    
    const config = statusConfig[status] || { variant: 'outline', label: status }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const getSeverityColor = (severidade: string) => {
    const colors = {
      success: 'text-green-600 bg-green-100',
      info: 'text-blue-600 bg-blue-100',
      warning: 'text-yellow-600 bg-yellow-100',
      error: 'text-red-600 bg-red-100'
    }
    return colors[severidade as keyof typeof colors] || 'text-gray-600 bg-gray-100'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FK</span>
              </div>
              <div>
                <h1 className="font-bold text-lg text-gray-900">Admin Panel</h1>
                <p className="text-xs text-gray-500">Ferramentas Kennedy B2B</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notificações
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push('/dashboard')}>
                <Eye className="h-4 w-4 mr-2" />
                Ver como Cliente
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'produtos', label: 'Produtos', icon: Package },
              { id: 'clientes', label: 'Clientes', icon: Users },
              { id: 'pedidos', label: 'Pedidos', icon: ShoppingCart },
              { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
              { id: 'marketing', label: 'Marketing', icon: Bell },
              { id: 'relatorios', label: 'Relatórios', icon: FileText },
              { id: 'sistema', label: 'Sistema', icon: Settings },
              { id: 'ia', label: 'IA & ML', icon: Brain },
              { id: 'iot', label: 'IoT', icon: Radio }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Alertas */}
            {alertas.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-gray-900">Alertas do Sistema</h2>
                {alertas.map((alerta) => (
                  <div key={alerta.id} className={`p-4 rounded-lg border ${getSeverityColor(alerta.severidade)}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{alerta.mensagem}</span>
                      <Button variant="ghost" size="sm">
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Vendas Hoje</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {dashboardStats?.vendas_hoje?.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                    </div>
                    <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600 font-medium">+{dashboardStats?.crescimento_vendas}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Pedidos Pendentes</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardStats?.pedidos_pendentes}</p>
                    </div>
                    <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Clientes Ativos</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardStats?.clientes_ativos?.toLocaleString('pt-BR')}</p>
                    </div>
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Estoque Baixo</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardStats?.produtos_estoque_baixo}</p>
                    </div>
                    <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="h-6 w-6 text-red-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Modelos IA</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardStats?.modelos_ia_ativos}</p>
                    </div>
                    <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Brain className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Dispositivos IoT</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardStats?.dispositivos_iot}</p>
                    </div>
                    <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <Radio className="h-6 w-6 text-indigo-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Gráficos e Métricas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Vendas dos Últimos 7 Dias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                    <p className="text-gray-500">Gráfico de vendas seria renderizado aqui</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Produtos Mais Vendidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { nome: 'Furadeira Bosch GSB 550', vendas: 234, valor: 45670 },
                      { nome: 'Parafusadeira Makita DF331D', vendas: 189, valor: 38920 },
                      { nome: 'Serra Circular Skil 5402', vendas: 156, valor: 31240 },
                      { nome: 'Martelo Tramontina 500g', vendas: 298, valor: 8940 },
                      { nome: 'Chaves Philips Kit 6pç', vendas: 445, valor: 12350 }
                    ].map((produto, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{produto.nome}</p>
                          <p className="text-sm text-gray-500">{produto.vendas} unidades vendidas</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
                            {produto.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* IA & Machine Learning */}
        {activeTab === 'ia' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Gestão de IA & Machine Learning</h2>
              <div className="flex items-center gap-3">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar Logs
                </Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Modelo
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Brain className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">4</p>
                  <p className="text-sm text-gray-600">Modelos Ativos</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">87.2%</p>
                  <p className="text-sm text-gray-600">Acurácia Média</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">546</p>
                  <p className="text-sm text-gray-600">Predições Hoje</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Target className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">98.5%</p>
                  <p className="text-sm text-gray-600">Uptime dos Modelos</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Modelo</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acurácia</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Predições</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Última Execução</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {aiModels.map((model) => (
                        <tr key={model.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                                <Brain className="h-5 w-5 text-purple-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{model.nome}</p>
                                <p className="text-sm text-gray-500">v1.{model.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{model.tipo}</td>
                          <td className="px-6 py-4">
                            {getStatusBadge(model.status)}
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm font-medium text-green-600">
                              {model.acuracia}%
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{model.predicoes_hoje}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{model.ultima_execucao}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <RefreshCw className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Settings className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* IoT Management */}
        {activeTab === 'iot' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Gestão de Dispositivos IoT</h2>
              <div className="flex items-center gap-3">
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Sincronizar
                </Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Dispositivo
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Radio className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">
                    {iotDevices.filter(d => d.status === 'ativo').length}
                  </p>
                  <p className="text-sm text-gray-600">Dispositivos Online</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">
                    {iotDevices.filter(d => d.status === 'alerta').length}
                  </p>
                  <p className="text-sm text-gray-600">Alertas Ativos</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Battery className="h-8 w-8 text-green-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round(iotDevices.reduce((acc, d) => acc + d.bateria, 0) / iotDevices.length)}%
                  </p>
                  <p className="text-sm text-gray-600">Bateria Média</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Activity className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">1,247</p>
                  <p className="text-sm text-gray-600">Leituras Hoje</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {iotDevices.map((device) => (
                <Card key={device.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          device.status === 'ativo' ? 'bg-green-100' :
                          device.status === 'alerta' ? 'bg-red-100' : 'bg-gray-100'
                        }`}>
                          <Radio className={`h-5 w-5 ${
                            device.status === 'ativo' ? 'text-green-600' :
                            device.status === 'alerta' ? 'text-red-600' : 'text-gray-600'
                          }`} />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{device.nome}</h3>
                          <p className="text-sm text-gray-500">{device.tipo.replace('_', ' ')}</p>
                        </div>
                      </div>
                      {getStatusBadge(device.status)}
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Localização:</span>
                        <span className="font-medium">{device.localizacao}</span>
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Última Leitura:</span>
                        <span className="font-medium">{device.ultima_leitura}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Battery className={`h-4 w-4 ${
                          device.bateria > 50 ? 'text-green-500' : 
                          device.bateria > 20 ? 'text-yellow-500' : 'text-red-500'
                        }`} />
                        <div className="flex-1">
                          <div className="flex justify-between text-sm">
                            <span>Bateria</span>
                            <span>{device.bateria}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                            <div 
                              className={`h-2 rounded-full ${
                                device.bateria > 50 ? 'bg-green-500' : 
                                device.bateria > 20 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${device.bateria}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        Última comunicação: {device.ultima_comunicacao}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Settings className="h-4 w-4 mr-1" />
                        Config
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Produtos */}
        {activeTab === 'produtos' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Gestão de Produtos</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar produtos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Produto
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produto</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Código</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estoque</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preço</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {produtos.map((produto) => (
                        <tr key={produto.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                                <Package className="h-5 w-5 text-gray-400" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{produto.nome}</p>
                                <p className="text-sm text-gray-500">{produto.marca}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{produto.codigo}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{produto.categoria}</td>
                          <td className="px-6 py-4">
                            <span className={`text-sm font-medium ${
                              produto.estoque_atual <= produto.estoque_minimo 
                                ? 'text-red-600' 
                                : 'text-gray-900'
                            }`}>
                              {produto.estoque_atual}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">
                            {produto.preco_base?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(produto.ativo ? 'ativo' : 'inativo')}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Clientes */}
        {activeTab === 'clientes' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Gestão de Clientes</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar clientes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Cliente
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clientes.map((cliente) => (
                <Card key={cliente.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold">
                          {cliente.razao_social?.charAt(0)?.toUpperCase()}
                        </span>
                      </div>
                      {getStatusBadge(cliente.ativo ? 'ativo' : 'inativo')}
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2">{cliente.razao_social}</h3>
                    <p className="text-sm text-gray-500 mb-1">CNPJ: {cliente.cnpj}</p>
                    <p className="text-sm text-gray-500 mb-3">{cliente.cidade}, {cliente.uf}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Limite de Crédito:</span>
                        <span className="font-medium">
                          {cliente.limite_credito?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cashback:</span>
                        <span className="font-medium text-green-600">
                          {cliente.cashback_disponivel?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Pedidos */}
        {activeTab === 'pedidos' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Gestão de Pedidos</h2>
              <div className="flex items-center gap-3">
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                  <option value="">Todos os status</option>
                  <option value="pendente">Pendente</option>
                  <option value="aprovado">Aprovado</option>
                  <option value="faturado">Faturado</option>
                  <option value="enviado">Enviado</option>
                  <option value="entregue">Entregue</option>
                </select>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pedido</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pedidos.map((pedido) => (
                        <tr key={pedido.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900">#{pedido.numero_pedido}</p>
                              <p className="text-sm text-gray-500">{pedido.id.slice(0, 8)}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900">{pedido.clientes?.razao_social}</p>
                              <p className="text-sm text-gray-500">{pedido.clientes?.cnpj}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {format(new Date(pedido.created_at), 'dd/MM/yyyy', { locale: ptBR })}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">
                            {pedido.valor_total?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(pedido.status)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              {pedido.status === 'pendente' && (
                                <Button variant="ghost" size="sm" className="text-green-600">
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Financeiro */}
        {activeTab === 'financeiro' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Gestão Financeira</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Faturamento Mensal</p>
                      <p className="text-2xl font-bold text-gray-900">R$ 2.847.230</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Contas a Receber</p>
                      <p className="text-2xl font-bold text-gray-900">R$ 456.780</p>
                    </div>
                    <CreditCard className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Contas Vencidas</p>
                      <p className="text-2xl font-bold text-red-600">R$ 23.450</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Margem Média</p>
                      <p className="text-2xl font-bold text-gray-900">34.2%</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Fluxo de Caixa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                    <p className="text-gray-500">Gráfico de fluxo de caixa</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contas a Receber por Vencimento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { periodo: 'Vencidas', valor: 23450, cor: 'text-red-600' },
                      { periodo: 'Próximos 7 dias', valor: 89340, cor: 'text-yellow-600' },
                      { periodo: 'Próximos 30 dias', valor: 234560, cor: 'text-blue-600' },
                      { periodo: 'Acima de 30 dias', valor: 109430, cor: 'text-green-600' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{item.periodo}</span>
                        <span className={`font-bold ${item.cor}`}>
                          {item.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Marketing */}
        {activeTab === 'marketing' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Marketing & Campanhas</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Bell className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-600">Campanhas Ativas</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-green-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">8.547</p>
                  <p className="text-sm text-gray-600">Leads Gerados</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">24.3%</p>
                  <p className="text-sm text-gray-600">Taxa de Abertura</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Zap className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">3.8%</p>
                  <p className="text-sm text-gray-600">Taxa de Conversão</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Campanhas Recentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { nome: 'Black Friday 2024', tipo: 'email', status: 'ativa', envios: 2847 },
                      { nome: 'Lançamento Bosch', tipo: 'whatsapp', status: 'finalizada', envios: 1234 },
                      { nome: 'Reativação Clientes', tipo: 'sms', status: 'pausada', envios: 567 }
                    ].map((campanha, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{campanha.nome}</p>
                          <p className="text-sm text-gray-500">{campanha.envios} envios • {campanha.tipo}</p>
                        </div>
                        {getStatusBadge(campanha.status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance por Canal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { canal: 'Email', abertura: 24.3, clique: 3.8, conversao: 1.2 },
                      { canal: 'WhatsApp', abertura: 87.5, clique: 15.3, conversao: 4.7 },
                      { canal: 'SMS', abertura: 95.2, clique: 12.8, conversao: 3.1 },
                      { canal: 'Push', abertura: 45.2, clique: 8.7, conversao: 2.3 }
                    ].map((canal, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-900">{canal.canal}</span>
                          <span className="text-sm text-gray-500">{canal.conversao}% conversão</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center p-2 bg-blue-50 rounded">
                            <p className="font-medium text-blue-600">{canal.abertura}%</p>
                            <p className="text-blue-500">Abertura</p>
                          </div>
                          <div className="text-center p-2 bg-green-50 rounded">
                            <p className="font-medium text-green-600">{canal.clique}%</p>
                            <p className="text-green-500">Clique</p>
                          </div>
                          <div className="text-center p-2 bg-purple-50 rounded">
                            <p className="font-medium text-purple-600">{canal.conversao}%</p>
                            <p className="text-purple-500">Conversão</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Relatórios */}
        {activeTab === 'relatorios' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Relatórios e Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { titulo: 'Vendas por Período', descricao: 'Análise detalhada de vendas', icon: BarChart3, cor: 'blue' },
                { titulo: 'Produtos Mais Vendidos', descricao: 'Ranking de produtos', icon: Package, cor: 'green' },
                { titulo: 'Clientes por Região', descricao: 'Distribuição geográfica', icon: Globe, cor: 'purple' },
                { titulo: 'Margem por Categoria', descricao: 'Análise de rentabilidade', icon: DollarSign, cor: 'orange' },
                { titulo: 'Estoque e Giro', descricao: 'Gestão de inventário', icon: Truck, cor: 'red' },
                { titulo: 'Performance Vendedores', descricao: 'Ranking da equipe', icon: Users, cor: 'indigo' }
              ].map((relatorio, index) => {
                const Icon = relatorio.icon
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 bg-${relatorio.cor}-100 rounded-lg flex items-center justify-center mb-4`}>
                        <Icon className={`h-6 w-6 text-${relatorio.cor}-600`} />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{relatorio.titulo}</h3>
                      <p className="text-sm text-gray-600 mb-4">{relatorio.descricao}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Gerar Relatório
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Sistema */}
        {activeTab === 'sistema' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Configurações do Sistema</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Integrações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { nome: 'SAP HANA', status: 'conectado', ultima_sync: '2 min atrás' },
                    { nome: 'Correios API', status: 'conectado', ultima_sync: '5 min atrás' },
                    { nome: 'Jadlog API', status: 'erro', ultima_sync: '1 hora atrás' },
                    { nome: 'WhatsApp Business', status: 'conectado', ultima_sync: '30 seg atrás' }
                  ].map((integracao, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{integracao.nome}</p>
                        <p className="text-sm text-gray-500">Última sync: {integracao.ultima_sync}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          integracao.status === 'conectado' ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                        <span className={`text-sm font-medium ${
                          integracao.status === 'conectado' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {integracao.status === 'conectado' ? 'Conectado' : 'Erro'}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Status do Sistema</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { servico: 'API Principal', status: 'online', uptime: '99.9%' },
                    { servico: 'Base de Dados', status: 'online', uptime: '99.8%' },
                    { servico: 'CDN', status: 'online', uptime: '100%' },
                    { servico: 'Email Service', status: 'online', uptime: '99.7%' }
                  ].map((servico, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{servico.servico}</p>
                        <p className="text-sm text-gray-500">Uptime: {servico.uptime}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-sm font-medium text-green-600">Online</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Backup & Segurança</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Último Backup:</span>
                      <span className="font-medium">Hoje, 03:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Próximo Backup:</span>
                      <span className="font-medium">Amanhã, 03:00</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      <Shield className="h-4 w-4 mr-2" />
                      Executar Backup
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Tempo de Resposta:</span>
                      <span className="font-medium text-green-600">245ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CPU:</span>
                      <span className="font-medium">23%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Memória:</span>
                      <span className="font-medium">67%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Usuários Online</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">247</p>
                    <p className="text-sm text-gray-600">usuários ativos</p>
                    <div className="mt-3 text-xs text-gray-500">
                      <p>Pico hoje: 389 usuários</p>
                      <p>Média diária: 312 usuários</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}