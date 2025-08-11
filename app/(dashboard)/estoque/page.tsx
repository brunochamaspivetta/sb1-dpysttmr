'use client'

import { SmartInventory } from '@/components/inventory/SmartInventory'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  BarChart3,
  Zap,
  Download,
  Settings,
  RefreshCw
} from 'lucide-react'

export default function EstoquePage() {
  const stats = {
    total_produtos: 1247,
    estoque_critico: 12,
    estoque_baixo: 34,
    giro_medio: 4.2,
    valor_total_estoque: 2847650
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gestão Inteligente de Estoque"
        description="IA otimiza seu estoque automaticamente com previsões precisas"
        badge={{
          text: "IA Ativa",
          variant: "default"
        }}
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Configurar IA
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Relatório
            </Button>
          </div>
        }
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Package className="h-8 w-8 text-blue-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {stats.total_produtos.toLocaleString('pt-BR')}
            </p>
            <p className="text-sm text-gray-600">Total de Produtos</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-red-600">
              {stats.estoque_critico}
            </p>
            <p className="text-sm text-gray-600">Estoque Crítico</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-yellow-600">
              {stats.estoque_baixo}
            </p>
            <p className="text-sm text-gray-600">Estoque Baixo</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-green-600">
              {stats.giro_medio.toFixed(1)}x
            </p>
            <p className="text-sm text-gray-600">Giro Médio</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-8 w-8 text-purple-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-purple-600">
              {stats.valor_total_estoque.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              })}
            </p>
            <p className="text-sm text-gray-600">Valor Total</p>
          </CardContent>
        </Card>
      </div>

      {/* Smart Inventory Management */}
      <SmartInventory showActions={true} />

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900 flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Insights da IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-white/80 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-900">Oportunidade Detectada</span>
                </div>
                <p className="text-sm text-blue-800">
                  Categoria "Ferramentas Elétricas" com crescimento de 23% previsto. 
                  Recomendamos aumentar estoque em 15%.
                </p>
              </div>

              <div className="p-4 bg-white/80 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-900">Atenção Necessária</span>
                </div>
                <p className="text-sm text-blue-800">
                  3 produtos com risco de ruptura nos próximos 7 dias. 
                  Pedidos de reposição já foram sugeridos.
                </p>
              </div>

              <div className="p-4 bg-white/80 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-4 w-4 text-purple-600" />
                  <span className="font-medium text-purple-900">Otimização</span>
                </div>
                <p className="text-sm text-blue-800">
                  Reorganização de layout pode aumentar giro em 12%. 
                  Produtos de alta rotação devem ficar mais acessíveis.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Automações Ativas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { nome: 'Reposição Automática', status: 'ativo', economia: 'R$ 12.450/mês' },
                { nome: 'Otimização de Preços', status: 'ativo', economia: 'R$ 8.760/mês' },
                { nome: 'Previsão de Demanda', status: 'ativo', economia: 'R$ 15.230/mês' },
                { nome: 'Alerta de Ruptura', status: 'ativo', economia: 'R$ 5.890/mês' }
              ].map((automacao, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{automacao.nome}</p>
                    <p className="text-sm text-green-600">Economia: {automacao.economia}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600 font-medium">Ativo</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}