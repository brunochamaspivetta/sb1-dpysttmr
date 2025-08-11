'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  Package,
  DollarSign,
  Globe,
  Clock,
  Eye,
  Share,
  Mail,
  Printer
} from 'lucide-react'

export default function RelatoriosPage() {
  const [activeCategory, setActiveCategory] = useState<'vendas' | 'clientes' | 'produtos' | 'financeiro' | 'operacional'>('vendas')
  const [selectedPeriod, setSelectedPeriod] = useState('30_dias')
  const [reportFormat, setReportFormat] = useState<'pdf' | 'excel' | 'csv'>('pdf')

  const reportCategories = [
    {
      id: 'vendas',
      label: 'Vendas',
      icon: BarChart3,
      reports: [
        { nome: 'Vendas por Período', descricao: 'Análise completa de vendas', tempo: '2 min', formato: ['PDF', 'Excel'] },
        { nome: 'Performance por Vendedor', descricao: 'Ranking de vendedores', tempo: '1 min', formato: ['PDF', 'Excel'] },
        { nome: 'Análise de Margem', descricao: 'Margens por produto/categoria', tempo: '3 min', formato: ['PDF', 'Excel'] },
        { nome: 'Funil de Conversão', descricao: 'Análise do funil de vendas', tempo: '2 min', formato: ['PDF'] }
      ]
    },
    {
      id: 'clientes',
      label: 'Clientes',
      icon: Users,
      reports: [
        { nome: 'Segmentação de Clientes', descricao: 'Análise de segmentos', tempo: '4 min', formato: ['PDF', 'Excel'] },
        { nome: 'Análise de Churn', descricao: 'Clientes em risco', tempo: '3 min', formato: ['PDF', 'Excel'] },
        { nome: 'Lifetime Value', descricao: 'Valor vitalício dos clientes', tempo: '5 min', formato: ['PDF', 'Excel'] },
        { nome: 'Satisfação do Cliente', descricao: 'Métricas de satisfação', tempo: '2 min', formato: ['PDF'] }
      ]
    },
    {
      id: 'produtos',
      label: 'Produtos',
      icon: Package,
      reports: [
        { nome: 'Análise de Estoque', descricao: 'Giro e performance de estoque', tempo: '3 min', formato: ['PDF', 'Excel'] },
        { nome: 'Produtos Mais Vendidos', descricao: 'Ranking de produtos', tempo: '2 min', formato: ['PDF', 'Excel'] },
        { nome: 'Análise ABC', descricao: 'Classificação ABC de produtos', tempo: '4 min', formato: ['PDF', 'Excel'] },
        { nome: 'Previsão de Demanda', descricao: 'Demanda futura por produto', tempo: '6 min', formato: ['PDF', 'Excel'] }
      ]
    },
    {
      id: 'financeiro',
      label: 'Financeiro',
      icon: DollarSign,
      reports: [
        { nome: 'Fluxo de Caixa', descricao: 'Análise de fluxo de caixa', tempo: '3 min', formato: ['PDF', 'Excel'] },
        { nome: 'Contas a Receber', descricao: 'Análise de recebíveis', tempo: '2 min', formato: ['PDF', 'Excel'] },
        { nome: 'Análise de Rentabilidade', descricao: 'Rentabilidade por segmento', tempo: '5 min', formato: ['PDF', 'Excel'] },
        { nome: 'Indicadores Financeiros', descricao: 'KPIs financeiros', tempo: '2 min', formato: ['PDF'] }
      ]
    },
    {
      id: 'operacional',
      label: 'Operacional',
      icon: Globe,
      reports: [
        { nome: 'Performance Logística', descricao: 'Análise de entregas', tempo: '3 min', formato: ['PDF', 'Excel'] },
        { nome: 'Qualidade de Atendimento', descricao: 'Métricas de suporte', tempo: '2 min', formato: ['PDF'] },
        { nome: 'Eficiência Operacional', descricao: 'KPIs operacionais', tempo: '4 min', formato: ['PDF', 'Excel'] },
        { nome: 'Análise de Processos', descricao: 'Otimização de processos', tempo: '6 min', formato: ['PDF', 'Excel'] }
      ]
    }
  ]

  const recentReports = [
    { nome: 'Vendas Janeiro 2024', categoria: 'Vendas', data: '20/01/2024', status: 'Concluído', downloads: 23 },
    { nome: 'Análise de Clientes Q4', categoria: 'Clientes', data: '18/01/2024', status: 'Concluído', downloads: 15 },
    { nome: 'Estoque Crítico', categoria: 'Produtos', data: '19/01/2024', status: 'Processando', downloads: 0 },
    { nome: 'Fluxo de Caixa', categoria: 'Financeiro', data: '17/01/2024', status: 'Concluído', downloads: 8 }
  ]

  const handleGenerateReport = (reportName: string) => {
    console.log(`Gerando relatório: ${reportName}`)
    // Simular geração de relatório
  }

  const handleDownloadReport = (reportName: string) => {
    console.log(`Baixando relatório: ${reportName}`)
    // Simular download
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Central de Relatórios</h1>
          <p className="text-gray-600 mt-1">
            Relatórios inteligentes e analytics avançados
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="7_dias">Últimos 7 dias</option>
            <option value="30_dias">Últimos 30 dias</option>
            <option value="90_dias">Últimos 90 dias</option>
            <option value="ano">Este ano</option>
          </select>

          <select
            value={reportFormat}
            onChange={(e) => setReportFormat(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="pdf">PDF</option>
            <option value="excel">Excel</option>
            <option value="csv">CSV</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {reportCategories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {category.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportCategories
          .find(cat => cat.id === activeCategory)
          ?.reports.map((report, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{report.nome}</h3>
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {report.tempo}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{report.descricao}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {report.formato.map((formato) => (
                    <Badge key={formato} variant="secondary" className="text-xs">
                      {formato}
                    </Badge>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <Button 
                    onClick={() => handleGenerateReport(report.nome)}
                    className="w-full"
                    size="sm"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Gerar Relatório
                  </Button>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Mail className="h-4 w-4 mr-1" />
                      Enviar
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share className="h-4 w-4 mr-1" />
                      Compartilhar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Relatórios Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{report.nome}</p>
                    <p className="text-sm text-gray-500">{report.categoria} • {report.data}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <Badge variant={report.status === 'Concluído' ? 'default' : 'outline'}>
                      {report.status}
                    </Badge>
                    {report.downloads > 0 && (
                      <p className="text-xs text-gray-500 mt-1">{report.downloads} downloads</p>
                    )}
                  </div>
                  
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    {report.status === 'Concluído' && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDownloadReport(report.nome)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <Share className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-blue-900 mb-2">Relatório Executivo</h3>
            <p className="text-sm text-blue-700 mb-4">
              Visão geral completa do negócio
            </p>
            <Button className="w-full">
              <FileText className="h-4 w-4 mr-2" />
              Gerar Agora
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-green-900 mb-2">Dashboard Personalizado</h3>
            <p className="text-sm text-green-700 mb-4">
              Crie dashboards sob medida
            </p>
            <Button variant="outline" className="w-full">
              <PieChart className="h-4 w-4 mr-2" />
              Criar Dashboard
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6 text-center">
            <Calendar className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h3 className="font-semibold text-purple-900 mb-2">Relatórios Agendados</h3>
            <p className="text-sm text-purple-700 mb-4">
              Automatize a geração de relatórios
            </p>
            <Button variant="outline" className="w-full">
              <Clock className="h-4 w-4 mr-2" />
              Agendar Relatório
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}