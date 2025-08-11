'use client'

import { useState, useEffect } from 'react'
import { predictiveAnalytics } from '@/lib/ml/predictiveAnalytics'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Target,
  Zap,
  BarChart3,
  PieChart,
  Activity,
  DollarSign
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

export default function PredicoesPage() {
  const { cliente } = useAuth()
  const [salesPrediction, setSalesPrediction] = useState<any>(null)
  const [churnPrediction, setChurnPrediction] = useState<any>(null)
  const [priceOptimization, setPriceOptimization] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState<'7_dias' | '30_dias' | '90_dias'>('30_dias')

  useEffect(() => {
    if (cliente) {
      loadPredictions()
    }
  }, [cliente, selectedPeriod])

  const loadPredictions = async () => {
    if (!cliente) return

    setLoading(true)
    try {
      // Inicializar analytics preditivo
      await predictiveAnalytics.initialize()

      // Carregar predições
      const [sales, churn] = await Promise.all([
        predictiveAnalytics.predictSales(cliente.id, undefined, selectedPeriod),
        predictiveAnalytics.predictChurn(cliente.id)
      ])

      setSalesPrediction(sales)
      setChurnPrediction(churn)

      // Simular otimização de preços para produto exemplo
      const priceOpt = await predictiveAnalytics.optimizePricing('produto-exemplo')
      setPriceOptimization(priceOpt)

    } catch (error) {
      console.error('Erro ao carregar predições:', error)
    } finally {
      setLoading(false)
    }
  }

  const getChurnRiskLevel = (probability: number) => {
    if (probability > 0.7) return { level: 'Alto', color: 'bg-red-100 text-red-800' }
    if (probability > 0.4) return { level: 'Médio', color: 'bg-yellow-100 text-yellow-800' }
    return { level: 'Baixo', color: 'bg-green-100 text-green-800' }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 0.8) return 'text-green-600'
    if (confidence > 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  // Dados simulados para gráficos
  const salesTrendData = [
    { month: 'Jan', actual: 45000, predicted: 47000 },
    { month: 'Fev', actual: 52000, predicted: 54000 },
    { month: 'Mar', actual: 48000, predicted: 51000 },
    { month: 'Abr', actual: 61000, predicted: 58000 },
    { month: 'Mai', actual: 55000, predicted: 59000 },
    { month: 'Jun', actual: null, predicted: 62000 },
    { month: 'Jul', actual: null, predicted: 65000 }
  ]

  const demandForecastData = [
    { product: 'Furadeira', current: 120, predicted: 145, confidence: 0.85 },
    { product: 'Parafusadeira', current: 89, predicted: 95, confidence: 0.78 },
    { product: 'Serra Circular', current: 67, predicted: 82, confidence: 0.92 },
    { product: 'Martelo', current: 234, predicted: 198, confidence: 0.71 },
    { product: 'Chaves', current: 156, predicted: 167, confidence: 0.88 }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            Análise Preditiva & Machine Learning
          </h1>
          <p className="text-gray-600 mt-1">
            Insights inteligentes para decisões estratégicas
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="7_dias">Próximos 7 dias</option>
            <option value="30_dias">Próximos 30 dias</option>
            <option value="90_dias">Próximos 90 dias</option>
          </select>

          <Button onClick={loadPredictions} disabled={loading}>
            <Zap className="h-4 w-4 mr-2" />
            Atualizar Predições
          </Button>
        </div>
      </div>

      {/* Predições Principais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Previsão de Vendas */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <TrendingUp className="h-5 w-5" />
              Previsão de Vendas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {salesPrediction ? (
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">
                    {salesPrediction.valor_previsto.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}
                  </p>
                  <p className="text-sm text-blue-700">
                    Próximos {selectedPeriod.replace('_', ' ')}
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">Confiança:</span>
                  <div className="flex items-center gap-2">
                    <Progress value={salesPrediction.confianca * 100} className="w-16 h-2" />
                    <span className={`text-sm font-medium ${getConfidenceColor(salesPrediction.confianca)}`}>
                      {(salesPrediction.confianca * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                <div className="text-xs text-blue-600">
                  <p>Fatores principais:</p>
                  <ul className="mt-1 space-y-1">
                    {Object.entries(salesPrediction.fatores_influencia).map(([fator, peso]) => (
                      <li key={fator} className="flex justify-between">
                        <span>{fator.replace('_', ' ')}</span>
                        <span>{((peso as number) * 100).toFixed(0)}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-blue-600">Carregando predição...</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Risco de Churn */}
        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-900">
              <AlertTriangle className="h-5 w-5" />
              Risco de Churn
            </CardTitle>
          </CardHeader>
          <CardContent>
            {churnPrediction ? (
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">
                    {(churnPrediction.probabilidade_churn * 100).toFixed(1)}%
                  </p>
                  <Badge className={getChurnRiskLevel(churnPrediction.probabilidade_churn).color}>
                    Risco {getChurnRiskLevel(churnPrediction.probabilidade_churn).level}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium text-red-700">Fatores de Risco:</p>
                  {churnPrediction.fatores_risco.map((fator: string, index: number) => (
                    <div key={index} className="text-xs text-red-600 flex items-center gap-1">
                      <div className="w-1 h-1 bg-red-400 rounded-full"></div>
                      {fator}
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-red-700">Ações Recomendadas:</p>
                  {churnPrediction.acoes_recomendadas.map((acao: string, index: number) => (
                    <div key={index} className="text-xs text-red-600 flex items-center gap-1">
                      <Target className="w-3 h-3" />
                      {acao}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-red-600">Analisando risco...</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Otimização de Preços */}
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <DollarSign className="h-5 w-5" />
              Otimização de Preços
            </CardTitle>
          </CardHeader>
          <CardContent>
            {priceOptimization ? (
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {priceOptimization.preco_otimo.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}
                  </p>
                  <p className="text-sm text-green-700">Preço Ótimo</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-green-700">Elasticidade:</span>
                    <p className="font-medium">{priceOptimization.elasticidade.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className="text-green-700">Demanda:</span>
                    <p className="font-medium">{Math.round(priceOptimization.demanda_prevista)}</p>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-sm text-green-700">Margem Ótima:</span>
                  <p className="text-lg font-bold text-green-600">
                    {(priceOptimization.margem_otima * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-green-600">Otimizando preços...</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Gráficos Avançados */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tendência de Vendas */}
        <Card>
          <CardHeader>
            <CardTitle>Tendência de Vendas vs Predição</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: any) => [
                  value?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
                  'Valor'
                ]} />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stackId="1"
                  stroke="#3B82F6" 
                  fill="#3B82F6"
                  fillOpacity={0.3}
                  name="Vendas Reais"
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stackId="2"
                  stroke="#10B981" 
                  fill="#10B981"
                  fillOpacity={0.3}
                  strokeDasharray="5 5"
                  name="Predição IA"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Previsão de Demanda */}
        <Card>
          <CardHeader>
            <CardTitle>Previsão de Demanda por Produto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {demandForecastData.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.product}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-gray-500">
                        Atual: {item.current}
                      </span>
                      <span className="text-sm font-medium text-blue-600">
                        Previsto: {item.predicted}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      {item.predicted > item.current ? (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      )}
                      <span className={`text-sm font-medium ${
                        item.predicted > item.current ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {((item.predicted - item.current) / item.current * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Progress value={item.confidence * 100} className="w-12 h-1" />
                      <span className="text-xs text-gray-500">
                        {(item.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights e Recomendações */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Insights Automáticos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-500" />
              Insights Automáticos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-900">Oportunidade</span>
                </div>
                <p className="text-sm text-purple-800">
                  Categoria "Ferramentas Elétricas" com crescimento de 23% previsto
                </p>
              </div>

              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-900">Atenção</span>
                </div>
                <p className="text-sm text-yellow-800">
                  3 produtos com risco de obsolescência detectado
                </p>
              </div>

              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-900">Recomendação</span>
                </div>
                <p className="text-sm text-green-800">
                  Aumentar estoque de parafusadeiras em 15%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Modelos Ativos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-indigo-500" />
              Modelos de IA Ativos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Previsão de Vendas', accuracy: 0.87, status: 'ativo' },
                { name: 'Detecção de Churn', accuracy: 0.82, status: 'ativo' },
                { name: 'Otimização de Preços', accuracy: 0.79, status: 'treinando' },
                { name: 'Recomendações', accuracy: 0.91, status: 'ativo' }
              ].map((model, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{model.name}</p>
                    <p className="text-xs text-gray-500">
                      Acurácia: {(model.accuracy * 100).toFixed(1)}%
                    </p>
                  </div>
                  <Badge variant={model.status === 'ativo' ? 'default' : 'secondary'}>
                    {model.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ações Recomendadas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-orange-500" />
              Ações Recomendadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Campanha de Reativação</span>
                  <Badge variant="outline">Alta Prioridade</Badge>
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  12 clientes com alto risco de churn identificados
                </p>
                <Button size="sm" className="w-full">
                  Executar Campanha
                </Button>
              </div>

              <div className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Ajuste de Estoque</span>
                  <Badge variant="outline">Média Prioridade</Badge>
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  Otimizar estoque de 8 produtos baseado na demanda prevista
                </p>
                <Button size="sm" variant="outline" className="w-full">
                  Ver Detalhes
                </Button>
              </div>

              <div className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Promoção Inteligente</span>
                  <Badge variant="outline">Baixa Prioridade</Badge>
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  Criar promoção para produtos com baixa rotatividade
                </p>
                <Button size="sm" variant="outline" className="w-full">
                  Criar Promoção
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Análise Detalhada */}
      <Card>
        <CardHeader>
          <CardTitle>Análise Preditiva Detalhada</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">87%</p>
              <p className="text-sm text-blue-700">Acurácia Média</p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">+23%</p>
              <p className="text-sm text-green-700">Melhoria nas Vendas</p>
            </div>

            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Brain className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">4</p>
              <p className="text-sm text-purple-700">Modelos Ativos</p>
            </div>

            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Zap className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-orange-600">156</p>
              <p className="text-sm text-orange-700">Predições Hoje</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}