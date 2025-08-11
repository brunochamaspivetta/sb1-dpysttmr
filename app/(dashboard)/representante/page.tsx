'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users, 
  Target, 
  MapPin, 
  TrendingUp,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  Award,
  Clock,
  Star,
  Briefcase,
  BarChart3
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function RepresentantePage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'clientes' | 'territorio' | 'comissoes'>('dashboard')

  const stats = {
    vendas_mes: 234500,
    meta_mes: 250000,
    clientes_ativos: 47,
    novos_clientes: 8,
    comissao_mes: 23450,
    territorio_cobertura: 85.3,
    taxa_conversao: 34.2,
    satisfacao_cliente: 4.7
  }

  const clientes = [
    {
      id: '1',
      nome: 'Construções ABC Ltda',
      cnpj: '12.345.678/0001-90',
      cidade: 'São Paulo',
      uf: 'SP',
      status: 'Ativo',
      ultimo_pedido: '2024-01-18',
      valor_total: 45670,
      potencial: 'Alto',
      proxima_visita: '2024-01-25'
    },
    {
      id: '2',
      nome: 'Metalúrgica XYZ S/A',
      cnpj: '98.765.432/0001-10',
      cidade: 'Guarulhos',
      uf: 'SP',
      status: 'Ativo',
      ultimo_pedido: '2024-01-15',
      valor_total: 78920,
      potencial: 'Médio',
      proxima_visita: '2024-01-28'
    },
    {
      id: '3',
      nome: 'Indústria DEF Ltda',
      cnpj: '11.222.333/0001-44',
      cidade: 'Campinas',
      uf: 'SP',
      status: 'Prospecto',
      ultimo_pedido: null,
      valor_total: 0,
      potencial: 'Alto',
      proxima_visita: '2024-01-30'
    }
  ]

  const vendas_data = [
    { mes: 'Set', vendas: 180000, meta: 200000 },
    { mes: 'Out', vendas: 220000, meta: 210000 },
    { mes: 'Nov', vendas: 195000, meta: 220000 },
    { mes: 'Dez', vendas: 245000, meta: 230000 },
    { mes: 'Jan', vendas: 234500, meta: 250000 }
  ]

  const getPotencialColor = (potencial: string) => {
    const colors = {
      'Alto': 'bg-green-100 text-green-800',
      'Médio': 'bg-yellow-100 text-yellow-800',
      'Baixo': 'bg-gray-100 text-gray-800'
    }
    return colors[potencial as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Ativo': 'bg-green-100 text-green-800',
      'Inativo': 'bg-gray-100 text-gray-800',
      'Prospecto': 'bg-blue-100 text-blue-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Ativo': 'bg-green-100 text-green-800',
      'Inativo': 'bg-gray-100 text-gray-800',
      'Prospecto': 'bg-blue-100 text-blue-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-blue-600" />
          Área do Representante Comercial
        </h1>
        <p className="text-gray-600 mt-1">
          Gerencie seu território, clientes e performance de vendas
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vendas do Mês</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.vendas_mes.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(stats.vendas_mes / stats.meta_mes) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500">
                  {((stats.vendas_mes / stats.meta_mes) * 100).toFixed(0)}%
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Meta: {stats.meta_mes.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Clientes Ativos</p>
                <p className="text-2xl font-bold text-gray-900">{stats.clientes_ativos}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <div className="mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-600">+{stats.novos_clientes} novos este mês</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Comissão do Mês</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.comissao_mes.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-gray-500">10% sobre vendas</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Taxa de Conversão</p>
                <p className="text-2xl font-bold text-gray-900">{stats.taxa_conversao}%</p>
              </div>
              <Target className="h-8 w-8 text-orange-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-green-600">+5.2% vs mês anterior</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'clientes', label: 'Meus Clientes', icon: Users },
            { id: 'territorio', label: 'Território', icon: MapPin },
            { id: 'comissoes', label: 'Comissões', icon: DollarSign }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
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
                <CardTitle>Performance de Vendas</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={vendas_data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mes" />
                    <YAxis />
                    <Tooltip formatter={(value: any) => [
                      value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                      'Valor'
                    ]} />
                    <Line 
                      type="monotone" 
                      dataKey="vendas" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      name="Vendas Realizadas"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="meta" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Meta"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Próximas Atividades</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      tipo: 'Visita',
                      cliente: 'Construções ABC Ltda',
                      data: '25/01/2024 14:00',
                      prioridade: 'Alta'
                    },
                    {
                      tipo: 'Follow-up',
                      cliente: 'Metalúrgica XYZ S/A',
                      data: '26/01/2024 09:30',
                      prioridade: 'Média'
                    },
                    {
                      tipo: 'Apresentação',
                      cliente: 'Indústria DEF Ltda',
                      data: '30/01/2024 15:00',
                      prioridade: 'Alta'
                    }
                  ].map((atividade, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          atividade.prioridade === 'Alta' ? 'bg-red-500' :
                          atividade.prioridade === 'Média' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                        <div>
                          <p className="font-medium text-sm">{atividade.tipo}</p>
                          <p className="text-xs text-gray-600">{atividade.cliente}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{atividade.data}</p>
                        <Badge className={
                          atividade.prioridade === 'Alta' ? 'bg-red-100 text-red-800' :
                          atividade.prioridade === 'Média' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }>
                          {atividade.prioridade}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Clientes */}
        {activeTab === 'clientes' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Meus Clientes</h2>
              <Button>
                <Users className="h-4 w-4 mr-2" />
                Novo Cliente
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clientes.map((cliente) => (
                <Card key={cliente.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold">
                          {cliente.nome.charAt(0)}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getStatusColor(cliente.status)}>
                          {cliente.status}
                        </Badge>
                        <Badge className={getPotencialColor(cliente.potencial)}>
                          {cliente.potencial}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="font-semibold text-gray-900 mb-2">{cliente.nome}</h3>
                    <p className="text-sm text-gray-500 mb-1">CNPJ: {cliente.cnpj}</p>
                    <p className="text-sm text-gray-500 mb-3">{cliente.cidade}, {cliente.uf}</p>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Valor Total:</span>
                        <span className="font-medium">
                          {cliente.valor_total.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Último Pedido:</span>
                        <span className="font-medium">
                          {cliente.ultimo_pedido || 'Nunca'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Próxima Visita:</span>
                        <span className="font-medium">{cliente.proxima_visita}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Phone className="h-4 w-4 mr-1" />
                        Ligar
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        Agendar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Território */}
        {activeTab === 'territorio' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cobertura Territorial</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-blue-600">{stats.territorio_cobertura}%</p>
                    <p className="text-gray-600">do território coberto</p>
                  </div>

                  <div className="space-y-3">
                    {[
                      { regiao: 'Grande São Paulo', cobertura: 95, clientes: 28 },
                      { regiao: 'Interior SP', cobertura: 78, clientes: 15 },
                      { regiao: 'ABC Paulista', cobertura: 88, clientes: 4 }
                    ].map((regiao, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{regiao.regiao}</span>
                          <span className="text-sm text-gray-500">{regiao.clientes} clientes</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${regiao.cobertura}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500">{regiao.cobertura}% coberto</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Oportunidades no Território</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      empresa: 'Construtora Nova Era',
                      cidade: 'Osasco',
                      potencial: 'R$ 85.000',
                      probabilidade: 75,
                      status: 'Qualificado'
                    },
                    {
                      empresa: 'Indústria Moderna Ltda',
                      cidade: 'Santo André',
                      potencial: 'R$ 120.000',
                      probabilidade: 60,
                      status: 'Contato Inicial'
                    },
                    {
                      empresa: 'Metalúrgica Paulista',
                      cidade: 'São Caetano',
                      potencial: 'R$ 95.000',
                      probabilidade: 45,
                      status: 'Prospecto'
                    }
                  ].map((oportunidade, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{oportunidade.empresa}</h4>
                        <Badge variant="outline">{oportunidade.status}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{oportunidade.cidade}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-green-600">{oportunidade.potencial}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${oportunidade.probabilidade}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">{oportunidade.probabilidade}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Comissões */}
        {activeTab === 'comissoes' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resumo de Comissões</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">
                      {stats.comissao_mes.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </p>
                    <p className="text-sm text-green-700">Este Mês</p>
                  </div>

                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">10.0%</p>
                    <p className="text-sm text-blue-700">Taxa Média</p>
                  </div>

                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-purple-600">
                      R$ 187.450
                    </p>
                    <p className="text-sm text-purple-700">Acumulado 2024</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Histórico de Comissões</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { mes: 'Janeiro 2024', vendas: 234500, comissao: 23450, status: 'Pago' },
                    { mes: 'Dezembro 2023', vendas: 245000, comissao: 24500, status: 'Pago' },
                    { mes: 'Novembro 2023', vendas: 195000, comissao: 19500, status: 'Pago' },
                    { mes: 'Outubro 2023', vendas: 220000, comissao: 22000, status: 'Pago' }
                  ].map((periodo, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{periodo.mes}</p>
                        <p className="text-sm text-gray-600">
                          Vendas: {periodo.vendas.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">
                          {periodo.comissao.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </p>
                        <Badge variant="default">{periodo.status}</Badge>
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