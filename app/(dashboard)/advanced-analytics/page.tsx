'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  BarChart3, 
  TrendingUp, 
  Users,
  Target,
  Zap,
  Eye,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, ScatterChart, Scatter } from 'recharts'

export default function AdvancedAnalyticsPage() {
  const [activeModel, setActiveModel] = useState<'sales' | 'churn' | 'demand' | 'pricing'>('sales')
  const [isTraining, setIsTraining] = useState(false)

  const models = {
    sales: {
      name: 'Previsão de Vendas',
      accuracy: 87.3,
      status: 'Ativo',
      last_training: '2024-01-20',
      predictions: 1247,
      confidence: 0.89
    },
    churn: {
      name: 'Detecção de Churn',
      accuracy: 82.1,
      status: 'Ativo',
      last_training: '2024-01-18',
      predictions: 89,
      confidence: 0.84
    },
    demand: {
      name: 'Previsão de Demanda',
      accuracy: 91.5,
      status: 'Treinando',
      last_training: '2024-01-19',
      predictions: 567,
      confidence: 0.92
    },
    pricing: {
      name: 'Otimização de Preços',
      accuracy: 79.8,
      status: 'Ativo',
      last_training: '2024-01-17',
      predictions: 234,
      confidence: 0.81
    }
  }

  const salesPredictionData = [
    { month: 'Fev', predicted: 280000, confidence_min: 260000, confidence_max: 300000 },
    { month: 'Mar', predicted: 295000, confidence_min: 275000, confidence_max: 315000 },
    { month: 'Abr', predicted: 310000, confidence_min: 290000, confidence_max: 330000 },
    { month: 'Mai', predicted: 325000, confidence_min: 305000, confidence_max: 345000 },
    { month: 'Jun', predicted: 340000, confidence_min: 320000, confidence_max: 360000 }
  ]

  const churnRiskData = [
    { cliente: 'Empresa A', risco: 85, valor_risco: 45000, dias_inativo: 45 },
    { cliente: 'Empresa B', risco: 72, valor_risco: 32000, dias_inativo: 30 },
    { cliente: 'Empresa C', risco: 68, valor_risco: 28000, dias_inativo: 25 },
    { cliente: 'Empresa D', risco: 55, valor_risco: 18000, dias_inativo: 15 }
  ]

  const demandForecastData = [
    { produto: 'Furadeira Bosch', atual: 120, previsto: 145, categoria: 'Ferramentas Elétricas' },
    { produto: 'Parafusadeira Makita', atual: 89, previsto: 95, categoria: 'Ferramentas Elétricas' },
    { produto: 'Kit Chaves', atual: 234, previsto: 198, categoria: 'Ferramentas Manuais' },
    { produto: 'EPI Capacete', atual: 67, previsto: 82, categoria: 'Segurança' }
  ]

  const handleTrainModel = (modelType: string) => {
    setIsTraining(true)
    // Simular treinamento
    setTimeout(() => {
      setIsTraining(false)
    }, 3000)
  }

  const getRiskColor = (risco: number) => {
    if (risco >= 80) return 'text-red-600'
    if (risco >= 60) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Ativo': 'bg-green-100 text-green-800',
      'Treinando': 'bg-yellow-100 text-yellow-800',
      'Inativo': 'bg-gray-100 text-gray-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            Analytics Avançados & Machine Learning
          </h1>
          <p className="text-gray-600 mt-1">
            Modelos de IA para insights preditivos e otimização de negócios
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar Insights
          </Button>
          <Button onClick={() => handleTrainModel(activeModel)} disabled={isTraining}>
            {isTraining ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Zap className="h-4 w-4 mr-2" />
            )}
            {isTraining ? 'Treinando...' : 'Treinar Modelo'}
          </Button>
        </div>
      </div>

      {/* Model Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(models).map(([key, model]) => (
          <Card 
            key={key} 
            className={`cursor-pointer transition-all ${
              activeModel === key ? 'ring-2 ring-purple-500 bg-purple-50' : 'hover:shadow-lg'
            }`}
            onClick={() => setActiveModel(key as any)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <Brain className="h-8 w-8 text-purple-500" />
                <Badge className={getStatusColor(model.status)}>
                  {model.status}
                </Badge>
              </div>
              
              <h3 className="font-medium text-gray-900 mb-2">{model.name}</h3>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Acurácia:</span>
                  <span className="font-medium">{model.accuracy}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Predições:</span>
                  <span className="font-medium">{model.predictions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Confiança:</span>
                  <span className="font-medium">{(model.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Model Details */}
      <div className="space-y-6">
        {/* Sales Prediction */}
        {activeModel === 'sales' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Previsão de Vendas - Próximos 5 Meses</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={salesPredictionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: any) => [
                      value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                      'Valor'
                    ]} />
                    <Area 
                      type="monotone" 
                      dataKey="confidence_max" 
                      stackId="1"
                      stroke="none" 
                      fill="#3B82F6"
                      fillOpacity={0.1}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="confidence_min" 
                      stackId="1"
                      stroke="none" 
                      fill="#ffffff"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Fatores de Influência</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { fator: 'Histórico de Compras', peso: 35, impacto: 'Alto' },
                      { fator: 'Sazonalidade', peso: 25, impacto: 'Médio' },
                      { fator: 'Tendências de Mercado', peso: 20, impacto: 'Médio' },
                      { fator: 'Promoções Ativas', peso: 15, impacto: 'Baixo' },
                      { fator: 'Comportamento Cliente', peso: 5, impacto: 'Baixo' }
                    ].map((fator, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{fator.fator}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${fator.peso}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{fator.peso}%</span>
                          <Badge variant="outline">{fator.impacto}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recomendações Automáticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-green-900">Oportunidade Detectada</span>
                      </div>
                      <p className="text-sm text-green-800">
                        Março mostra potencial de crescimento de 15%. Recomendamos aumentar estoque de ferramentas elétricas.
                      </p>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-blue-900">Meta Ajustada</span>
                      </div>
                      <p className="text-sm text-blue-800">
                        Com base nas previsões, sugerimos ajustar meta de Abril para R$ 320.000.
                      </p>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="h-4 w-4 text-purple-600" />
                        <span className="font-medium text-purple-900">Automação Sugerida</span>
                      </div>
                      <p className="text-sm text-purple-800">
                        Implementar campanha automática para clientes inativos há mais de 30 dias.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Churn Prediction */}
        {activeModel === 'churn' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Clientes em Risco de Churn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {churnRiskData.map((cliente, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          cliente.risco >= 80 ? 'bg-red-500' :
                          cliente.risco >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                        <div>
                          <p className="font-medium text-gray-900">{cliente.cliente}</p>
                          <p className="text-sm text-gray-600">{cliente.dias_inativo} dias sem comprar</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${getRiskColor(cliente.risco)}`}>
                          {cliente.risco}%
                        </p>
                        <p className="text-sm text-gray-500">
                          Risco: {cliente.valor_risco.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </p>
                        <Button size="sm" className="mt-2">
                          Ação Preventiva
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Demand Forecast */}
        {activeModel === 'demand' && (
          <Card>
            <CardHeader>
              <CardTitle>Previsão de Demanda por Produto</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {demandForecastData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.produto}</p>
                      <p className="text-sm text-gray-600">{item.categoria}</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Atual</p>
                        <p className="text-lg font-bold text-gray-900">{item.atual}</p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Previsto</p>
                        <p className={`text-lg font-bold ${
                          item.previsto > item.atual ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.previsto}
                        </p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Variação</p>
                        <p className={`text-lg font-bold ${
                          item.previsto > item.atual ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {((item.previsto - item.atual) / item.atual * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pricing Optimization */}
        {activeModel === 'pricing' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Otimização de Preços</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { produto: 'Furadeira Bosch GSB 550', preco_atual: 289.90, preco_otimo: 315.50, impacto_vendas: '+12%' },
                    { produto: 'Parafusadeira Makita DF331D', preco_atual: 345.50, preco_otimo: 329.90, impacto_vendas: '+8%' },
                    { produto: 'Kit Chaves Tramontina', preco_atual: 89.90, preco_otimo: 94.90, impacto_vendas: '+5%' }
                  ].map((item, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-3">{item.produto}</h4>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <p className="text-gray-600">Preço Atual</p>
                          <p className="text-lg font-bold text-gray-900">
                            {item.preco_atual.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-600">Preço Ótimo</p>
                          <p className="text-lg font-bold text-blue-600">
                            {item.preco_otimo.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-600">Impacto</p>
                          <p className="text-lg font-bold text-green-600">{item.impacto_vendas}</p>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-3">
                        Aplicar Preço Ótimo
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Elasticidade de Preços</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-3xl font-bold text-blue-600">-1.2</p>
                    <p className="text-sm text-blue-700">Elasticidade Média</p>
                    <p className="text-xs text-gray-600 mt-1">
                      1% aumento no preço = 1.2% redução na demanda
                    </p>
                  </div>

                  <div className="space-y-3">
                    {[
                      { categoria: 'Ferramentas Elétricas', elasticidade: -0.8, sensibilidade: 'Baixa' },
                      { categoria: 'Ferramentas Manuais', elasticidade: -1.5, sensibilidade: 'Alta' },
                      { categoria: 'Equipamentos Segurança', elasticidade: -0.6, sensibilidade: 'Baixa' }
                    ].map((cat, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="font-medium text-gray-900">{cat.categoria}</span>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">{cat.elasticidade}</p>
                          <Badge variant={cat.sensibilidade === 'Alta' ? 'destructive' : 'default'}>
                            {cat.sensibilidade}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}