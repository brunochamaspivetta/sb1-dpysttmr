'use client'

import { useState } from 'react'
import { useMarketing } from '@/hooks/useMarketing'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Mail, 
  MessageSquare, 
  Smartphone, 
  Bell,
  Users,
  TrendingUp,
  Eye,
  MousePointer,
  Send,
  Pause,
  Play,
  Plus,
  BarChart3
} from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function MarketingPage() {
  const { campanhas, templates, automacoes, loading, criarCampanha, ativarCampanha } = useMarketing()
  const [activeTab, setActiveTab] = useState<'campanhas' | 'templates' | 'automacoes' | 'metricas'>('campanhas')

  const getStatusColor = (status: string) => {
    const colors = {
      'rascunho': 'secondary',
      'ativa': 'default',
      'pausada': 'outline',
      'finalizada': 'destructive'
    }
    return colors[status as keyof typeof colors] || 'outline'
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      'rascunho': 'Rascunho',
      'ativa': 'Ativa',
      'pausada': 'Pausada',
      'finalizada': 'Finalizada'
    }
    return labels[status as keyof typeof labels] || status
  }

  const getTipoIcon = (tipo: string) => {
    const icons = {
      'email': Mail,
      'sms': Smartphone,
      'whatsapp': MessageSquare,
      'push': Bell
    }
    const Icon = icons[tipo as keyof typeof icons] || Mail
    return <Icon className="h-4 w-4" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Marketing Automation</h1>
          <p className="text-gray-600 mt-1">
            Gerencie campanhas, templates e automações de marketing
          </p>
        </div>

        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nova Campanha
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Campanhas Ativas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {campanhas.filter(c => c.status === 'ativa').length}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Send className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Taxa de Abertura</p>
                <p className="text-2xl font-bold text-gray-900">24.5%</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Taxa de Clique</p>
                <p className="text-2xl font-bold text-gray-900">3.8%</p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <MousePointer className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conversões</p>
                <p className="text-2xl font-bold text-gray-900">156</p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'campanhas', label: 'Campanhas', icon: Send },
            { id: 'templates', label: 'Templates', icon: Mail },
            { id: 'automacoes', label: 'Automações', icon: Users },
            { id: 'metricas', label: 'Métricas', icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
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

      {/* Content */}
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
            ))}
          </div>
        ) : (
          <>
            {/* Campanhas */}
            {activeTab === 'campanhas' && (
              <div className="space-y-4">
                {campanhas.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-8">
                      <Send className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Nenhuma campanha criada ainda</p>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Criar Primeira Campanha
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  campanhas.map((campanha) => (
                    <Card key={campanha.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              {getTipoIcon(campanha.tipo)}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{campanha.nome}</h3>
                              <p className="text-sm text-gray-500">{campanha.descricao}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <Badge variant={getStatusColor(campanha.status)}>
                              {getStatusLabel(campanha.status)}
                            </Badge>
                            
                            {campanha.status === 'rascunho' && (
                              <Button
                                size="sm"
                                onClick={() => ativarCampanha(campanha.id)}
                              >
                                <Play className="h-4 w-4 mr-1" />
                                Ativar
                              </Button>
                            )}
                            
                            {campanha.status === 'ativa' && (
                              <Button variant="outline" size="sm">
                                <Pause className="h-4 w-4 mr-1" />
                                Pausar
                              </Button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-600">Tipo:</span>
                            <p className="capitalize">{campanha.tipo}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-600">Data de Início:</span>
                            <p>
                              {campanha.data_inicio 
                                ? format(new Date(campanha.data_inicio), 'dd/MM/yyyy', { locale: ptBR })
                                : 'Não definida'
                              }
                            </p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-600">Data de Fim:</span>
                            <p>
                              {campanha.data_fim 
                                ? format(new Date(campanha.data_fim), 'dd/MM/yyyy', { locale: ptBR })
                                : 'Não definida'
                              }
                            </p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-600">Criada em:</span>
                            <p>{format(new Date(campanha.created_at), 'dd/MM/yyyy', { locale: ptBR })}</p>
                          </div>
                        </div>

                        {/* Métricas da Campanha */}
                        {campanha.metricas && Object.keys(campanha.metricas).length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div className="text-center">
                                <p className="text-2xl font-bold text-blue-600">
                                  {campanha.metricas.enviados || 0}
                                </p>
                                <p className="text-gray-500">Enviados</p>
                              </div>
                              <div className="text-center">
                                <p className="text-2xl font-bold text-green-600">
                                  {campanha.metricas.abertos || 0}
                                </p>
                                <p className="text-gray-500">Abertos</p>
                              </div>
                              <div className="text-center">
                                <p className="text-2xl font-bold text-purple-600">
                                  {campanha.metricas.cliques || 0}
                                </p>
                                <p className="text-gray-500">Cliques</p>
                              </div>
                              <div className="text-center">
                                <p className="text-2xl font-bold text-orange-600">
                                  {campanha.metricas.conversoes || 0}
                                </p>
                                <p className="text-gray-500">Conversões</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            )}

            {/* Templates */}
            {activeTab === 'templates' && (
              <div className="space-y-4">
                {templates.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-8">
                      <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Nenhum template criado ainda</p>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Criar Primeiro Template
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.map((template) => (
                      <Card key={template.id}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-medium text-gray-900">{template.nome}</h3>
                            <Badge variant={template.ativo ? 'default' : 'secondary'}>
                              {template.ativo ? 'Ativo' : 'Inativo'}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-3">
                            <strong>Assunto:</strong> {template.assunto}
                          </p>
                          
                          {template.categoria && (
                            <p className="text-xs text-gray-500 mb-3">
                              Categoria: {template.categoria}
                            </p>
                          )}
                          
                          {template.variaveis && template.variaveis.length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs font-medium text-gray-600 mb-1">Variáveis:</p>
                              <div className="flex flex-wrap gap-1">
                                {template.variaveis.map((variavel, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {variavel}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1">
                              Editar
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              Duplicar
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Automações */}
            {activeTab === 'automacoes' && (
              <div className="space-y-4">
                {automacoes.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-8">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Nenhuma automação criada ainda</p>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Criar Primeira Automação
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  automacoes.map((automacao) => (
                    <Card key={automacao.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-medium text-gray-900">{automacao.nome}</h3>
                            <p className="text-sm text-gray-500">{automacao.descricao}</p>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <Badge variant={automacao.ativo ? 'default' : 'secondary'}>
                              {automacao.ativo ? 'Ativa' : 'Inativa'}
                            </Badge>
                            
                            <Button variant="outline" size="sm">
                              {automacao.ativo ? 'Pausar' : 'Ativar'}
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-600">Trigger:</span>
                            <p className="capitalize">{automacao.trigger_evento.replace('_', ' ')}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-600">Ações:</span>
                            <p>{automacao.acoes.length} ação(ões)</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-600">Execuções:</span>
                            <p>{automacao.estatisticas?.execucoes || 0}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            )}

            {/* Métricas */}
            {activeTab === 'metricas' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Visão Geral das Campanhas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-blue-600">1,234</p>
                        <p className="text-sm text-gray-500">Total de Envios</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold text-green-600">24.5%</p>
                        <p className="text-sm text-gray-500">Taxa de Abertura</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold text-purple-600">3.8%</p>
                        <p className="text-sm text-gray-500">Taxa de Clique</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold text-orange-600">1.2%</p>
                        <p className="text-sm text-gray-500">Taxa de Conversão</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance por Canal</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { canal: 'Email', envios: 856, abertura: 28.5, clique: 4.2 },
                          { canal: 'SMS', envios: 234, abertura: 95.2, clique: 12.8 },
                          { canal: 'WhatsApp', envios: 144, abertura: 87.5, clique: 15.3 },
                          { canal: 'Push', envios: 567, abertura: 45.2, clique: 8.7 }
                        ].map((item) => (
                          <div key={item.canal} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              {getTipoIcon(item.canal.toLowerCase())}
                              <span className="font-medium">{item.canal}</span>
                            </div>
                            <div className="text-right text-sm">
                              <p>{item.envios} envios</p>
                              <p className="text-gray-500">{item.abertura}% abertura | {item.clique}% clique</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Campanhas Recentes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {campanhas.slice(0, 5).map((campanha) => (
                          <div key={campanha.id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                            <div>
                              <p className="font-medium text-sm">{campanha.nome}</p>
                              <p className="text-xs text-gray-500">
                                {format(new Date(campanha.created_at), 'dd/MM/yyyy', { locale: ptBR })}
                              </p>
                            </div>
                            <Badge variant={getStatusColor(campanha.status)}>
                              {getStatusLabel(campanha.status)}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}