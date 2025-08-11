'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Store, 
  ShoppingBag, 
  Users, 
  TrendingUp,
  Package,
  CreditCard,
  Star,
  MapPin,
  Clock,
  BarChart3,
  Zap,
  Gift,
  Target,
  DollarSign,
  AlertTriangle
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

export default function VarejistaPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'estoque' | 'vendas' | 'clientes'>('dashboard')

  const stats = {
    vendas_dia: 12450,
    vendas_mes: 234500,
    clientes_atendidos: 89,
    ticket_medio: 347.50,
    margem_media: 28.5,
    giro_estoque: 4.2,
    satisfacao_cliente: 4.6,
    funcionarios_ativos: 8
  }

  const vendas_por_categoria = [
    { name: 'Ferramentas Elétricas', value: 45, vendas: 105600 },
    { name: 'Ferramentas Manuais', value: 25, vendas: 58750 },
    { name: 'Equipamentos Segurança', value: 15, vendas: 35175 },
    { name: 'Materiais Construção', value: 10, vendas: 23450 },
    { name: 'Outros', value: 5, vendas: 11725 }
  ]

  const vendas_por_hora = [
    { hora: '08h', vendas: 850 },
    { hora: '09h', vendas: 1200 },
    { hora: '10h', vendas: 1450 },
    { hora: '11h', vendas: 1680 },
    { hora: '12h', vendas: 900 },
    { hora: '13h', vendas: 750 },
    { hora: '14h', vendas: 1350 },
    { hora: '15h', vendas: 1580 },
    { hora: '16h', vendas: 1420 },
    { hora: '17h', vendas: 1260 }
  ]

  const produtos_populares = [
    {
      nome: 'Furadeira Bosch GSB 550',
      vendas_dia: 12,
      estoque: 45,
      margem: 32.5,
      rating: 4.8
    },
    {
      nome: 'Parafusadeira Makita DF331D',
      vendas_dia: 8,
      estoque: 23,
      margem: 28.7,
      rating: 4.6
    },
    {
      nome: 'Kit Chaves Tramontina',
      vendas_dia: 15,
      estoque: 67,
      margem: 45.2,
      rating: 4.9
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Store className="h-6 w-6 text-green-600" />
          Área do Varejista
        </h1>
        <p className="text-gray-600 mt-1">
          Gerencie sua loja com inteligência e analytics avançados
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vendas Hoje</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.vendas_dia.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-green-600">+15% vs ontem</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Clientes Atendidos</p>
                <p className="text-2xl font-bold text-gray-900">{stats.clientes_atendidos}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-blue-600">Hoje</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ticket Médio</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.ticket_medio.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
              <ShoppingBag className="h-8 w-8 text-purple-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-purple-600">+8% vs média</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Satisfação</p>
                <p className="text-2xl font-bold text-gray-900">{stats.satisfacao_cliente}/5</p>
              </div>
              <Star className="h-8 w-8 text-orange-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-orange-600">Excelente</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'estoque', label: 'Estoque Loja', icon: Package },
            { id: 'vendas', label: 'Análise Vendas', icon: TrendingUp },
            { id: 'clientes', label: 'Clientes Loja', icon: Users }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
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

      {/* Content */}
      <div className="space-y-6">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Vendas por Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={vendas_por_categoria}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} (${value}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {vendas_por_categoria.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vendas por Horário</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={vendas_por_hora}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hora" />
                    <YAxis />
                    <Tooltip formatter={(value: any) => [
                      value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                      'Vendas'
                    ]} />
                    <Bar dataKey="vendas" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Produtos Mais Vendidos Hoje</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {produtos_populares.map((produto, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 font-bold text-sm">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{produto.nome}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>{produto.vendas_dia} vendas</span>
                            <span>•</span>
                            <span>Estoque: {produto.estoque}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{produto.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-green-600">{produto.margem}%</p>
                        <p className="text-xs text-gray-500">margem</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métricas da Loja</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-blue-900">Giro de Estoque</span>
                    </div>
                    <span className="text-lg font-bold text-blue-600">{stats.giro_estoque}x</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-green-900">Margem Média</span>
                    </div>
                    <span className="text-lg font-bold text-green-600">{stats.margem_media}%</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-600" />
                      <span className="font-medium text-purple-900">Funcionários</span>
                    </div>
                    <span className="text-lg font-bold text-purple-600">{stats.funcionarios_ativos}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-orange-600" />
                      <span className="font-medium text-orange-900">Programa Fidelidade</span>
                    </div>
                    <Badge variant="default">Ativo</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Estoque */}
        {activeTab === 'estoque' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Package className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-gray-900">1,247</p>
                  <p className="text-sm text-gray-600">Produtos em Estoque</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-red-600">12</p>
                  <p className="text-sm text-gray-600">Estoque Baixo</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-green-600">{stats.giro_estoque}x</p>
                  <p className="text-sm text-gray-600">Giro Médio</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-purple-600">R$ 847K</p>
                  <p className="text-sm text-gray-600">Valor Total</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Produtos com Estoque Baixo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { produto: 'Furadeira Bosch GSB 550', estoque: 3, minimo: 10, vendas_semana: 8 },
                    { produto: 'Parafusadeira Makita DF331D', estoque: 5, minimo: 15, vendas_semana: 12 },
                    { produto: 'Serra Circular Skil 5402', estoque: 2, minimo: 8, vendas_semana: 6 }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-red-200 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{item.produto}</p>
                        <p className="text-sm text-gray-600">
                          Vendas na semana: {item.vendas_semana} unidades
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-red-600">
                          {item.estoque} / {item.minimo}
                        </p>
                        <Button size="sm" className="mt-2">
                          Solicitar Reposição
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Vendas */}
        {activeTab === 'vendas' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análise de Vendas por Horário</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={vendas_por_hora}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hora" />
                    <YAxis />
                    <Tooltip formatter={(value: any) => [
                      value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                      'Vendas'
                    ]} />
                    <Bar dataKey="vendas" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Produtos por Margem</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {produtos_populares
                      .sort((a, b) => b.margem - a.margem)
                      .map((produto, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{produto.nome}</p>
                            <p className="text-sm text-gray-600">{produto.vendas_dia} vendas hoje</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">{produto.margem}%</p>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-gray-500">{produto.rating}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Insights de Vendas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-blue-900">Pico de Vendas</span>
                      </div>
                      <p className="text-sm text-blue-800">
                        Horário de maior movimento: 15h às 16h
                      </p>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-green-900">Produto em Alta</span>
                      </div>
                      <p className="text-sm text-green-800">
                        Kit Chaves Tramontina com +45% de vendas
                      </p>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="h-4 w-4 text-purple-600" />
                        <span className="font-medium text-purple-900">Oportunidade</span>
                      </div>
                      <p className="text-sm text-purple-800">
                        Cross-sell de equipamentos de segurança
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Clientes */}
        {activeTab === 'clientes' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Programa de Fidelidade da Loja</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gold-50 rounded-lg">
                    <Gift className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-yellow-600">234</p>
                    <p className="text-sm text-yellow-700">Clientes Fidelizados</p>
                  </div>

                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Star className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">4.6/5</p>
                    <p className="text-sm text-blue-700">Satisfação Média</p>
                  </div>

                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">67%</p>
                    <p className="text-sm text-green-700">Taxa de Retorno</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Clientes Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { nome: 'João Silva', tipo: 'Profissional Liberal', ultima_compra: 'Hoje', valor: 450 },
                    { nome: 'Maria Santos', tipo: 'Pequena Empresa', ultima_compra: 'Ontem', valor: 1200 },
                    { nome: 'Pedro Costa', tipo: 'Pessoa Física', ultima_compra: '2 dias', valor: 280 }
                  ].map((cliente, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <span className="text-gray-600 font-medium">
                            {cliente.nome.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{cliente.nome}</p>
                          <p className="text-sm text-gray-600">{cliente.tipo}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">
                          {cliente.valor.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </p>
                        <p className="text-xs text-gray-500">{cliente.ultima_compra}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}