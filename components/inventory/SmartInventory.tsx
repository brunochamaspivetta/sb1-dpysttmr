'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  RefreshCw,
  Search,
  Filter,
  Download,
  Plus,
  Minus,
  Eye,
  Edit,
  BarChart3,
  Zap
} from 'lucide-react'

interface SmartInventoryProps {
  clienteId?: string
  showActions?: boolean
}

export function SmartInventory({ clienteId, showActions = true }: SmartInventoryProps) {
  const [produtos, setProdutos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'todos' | 'baixo' | 'critico' | 'ok'>('todos')
  const [sortBy, setSortBy] = useState<'nome' | 'estoque' | 'vendas' | 'giro'>('estoque')

  useEffect(() => {
    loadInventoryData()
  }, [clienteId, filterStatus, sortBy])

  const loadInventoryData = async () => {
    setLoading(true)
    
    // Simular dados de estoque inteligente
    const mockProdutos = [
      {
        id: '1',
        codigo: 'FK0001',
        nome: 'Furadeira de Impacto Bosch GSB 550 RE',
        categoria: 'Ferramentas Elétricas',
        estoque_atual: 5,
        estoque_minimo: 10,
        estoque_maximo: 50,
        vendas_30_dias: 23,
        giro_estoque: 4.2,
        previsao_ruptura: 7, // dias
        custo_medio: 180.50,
        preco_venda: 289.90,
        margem: 37.8,
        status_estoque: 'baixo',
        tendencia: 'subindo',
        recomendacao_compra: 25,
        fornecedor: 'Bosch do Brasil',
        ultima_entrada: '2024-01-15',
        localizacao: 'A-15-03'
      },
      {
        id: '2',
        codigo: 'FK0002',
        nome: 'Parafusadeira Makita DF331D 12V',
        categoria: 'Ferramentas Elétricas',
        estoque_atual: 2,
        estoque_minimo: 8,
        estoque_maximo: 40,
        vendas_30_dias: 18,
        giro_estoque: 5.1,
        previsao_ruptura: 3, // dias
        custo_medio: 220.00,
        preco_venda: 345.50,
        margem: 36.3,
        status_estoque: 'critico',
        tendencia: 'subindo',
        recomendacao_compra: 30,
        fornecedor: 'Makita do Brasil',
        ultima_entrada: '2024-01-10',
        localizacao: 'B-08-12'
      },
      {
        id: '3',
        codigo: 'FK0003',
        nome: 'Kit Chaves Philips e Fenda 12 Peças',
        categoria: 'Ferramentas Manuais',
        estoque_atual: 45,
        estoque_minimo: 20,
        estoque_maximo: 100,
        vendas_30_dias: 67,
        giro_estoque: 3.8,
        previsao_ruptura: 20, // dias
        custo_medio: 45.00,
        preco_venda: 89.90,
        margem: 49.9,
        status_estoque: 'ok',
        tendencia: 'estavel',
        recomendacao_compra: 0,
        fornecedor: 'Tramontina',
        ultima_entrada: '2024-01-20',
        localizacao: 'C-12-05'
      }
    ]

    // Aplicar filtros
    let filteredProdutos = mockProdutos
    
    if (filterStatus !== 'todos') {
      filteredProdutos = filteredProdutos.filter(p => p.status_estoque === filterStatus)
    }

    // Aplicar ordenação
    filteredProdutos.sort((a, b) => {
      switch (sortBy) {
        case 'nome':
          return a.nome.localeCompare(b.nome)
        case 'estoque':
          return a.estoque_atual - b.estoque_atual
        case 'vendas':
          return b.vendas_30_dias - a.vendas_30_dias
        case 'giro':
          return b.giro_estoque - a.giro_estoque
        default:
          return 0
      }
    })

    setTimeout(() => {
      setProdutos(filteredProdutos)
      setLoading(false)
    }, 800)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'critico': 'bg-red-100 text-red-800',
      'baixo': 'bg-yellow-100 text-yellow-800',
      'ok': 'bg-green-100 text-green-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'critico': AlertTriangle,
      'baixo': AlertTriangle,
      'ok': Package
    }
    const Icon = icons[status as keyof typeof icons] || Package
    return <Icon className="h-4 w-4" />
  }

  const getTendenciaIcon = (tendencia: string) => {
    const icons = {
      'subindo': TrendingUp,
      'descendo': TrendingDown,
      'estavel': BarChart3
    }
    const Icon = icons[tendencia as keyof typeof icons] || BarChart3
    return <Icon className="h-4 w-4" />
  }

  const getTendenciaColor = (tendencia: string) => {
    const colors = {
      'subindo': 'text-green-600',
      'descendo': 'text-red-600',
      'estavel': 'text-gray-600'
    }
    return colors[tendencia as keyof typeof colors] || 'text-gray-600'
  }

  const filteredProdutos = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produto.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Zap className="h-6 w-6 text-orange-500" />
            Gestão Inteligente de Estoque
          </h2>
          <p className="text-gray-600">IA otimiza seu estoque automaticamente</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={loadInventoryData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="todos">Todos os status</option>
          <option value="critico">Estoque Crítico</option>
          <option value="baixo">Estoque Baixo</option>
          <option value="ok">Estoque OK</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="estoque">Ordenar por Estoque</option>
          <option value="nome">Ordenar por Nome</option>
          <option value="vendas">Ordenar por Vendas</option>
          <option value="giro">Ordenar por Giro</option>
        </select>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produto</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estoque</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vendas 30d</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giro</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Previsão</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recomendação</th>
                  {showActions && (
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                          <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-48"></div>
                            <div className="h-3 bg-gray-200 rounded w-24"></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-12"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-12"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-12"></div></td>
                      {showActions && (
                        <td className="px-6 py-4"><div className="h-8 bg-gray-200 rounded w-20"></div></td>
                      )}
                    </tr>
                  ))
                ) : (
                  filteredProdutos.map((produto) => (
                    <tr key={produto.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Package className="h-5 w-5 text-gray-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{produto.nome}</p>
                            <p className="text-sm text-gray-500">
                              {produto.codigo} • {produto.categoria}
                            </p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(produto.status_estoque)}>
                            {getStatusIcon(produto.status_estoque)}
                            <span className="ml-1">{produto.estoque_atual}</span>
                          </Badge>
                          <span className="text-xs text-gray-500">
                            / {produto.estoque_minimo}
                          </span>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{produto.vendas_30_dias}</span>
                          <div className={getTendenciaColor(produto.tendencia)}>
                            {getTendenciaIcon(produto.tendencia)}
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <span className="font-medium">{produto.giro_estoque.toFixed(1)}x</span>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <span className={`font-medium ${
                            produto.previsao_ruptura <= 7 ? 'text-red-600' :
                            produto.previsao_ruptura <= 14 ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {produto.previsao_ruptura} dias
                          </span>
                          <p className="text-xs text-gray-500">para ruptura</p>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        {produto.recomendacao_compra > 0 ? (
                          <div className="text-sm">
                            <span className="font-medium text-blue-600">
                              Comprar {produto.recomendacao_compra}
                            </span>
                            <p className="text-xs text-gray-500">unidades</p>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">Sem recomendação</span>
                        )}
                      </td>
                      
                      {showActions && (
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            {produto.recomendacao_compra > 0 && (
                              <Button size="sm" className="text-xs">
                                Comprar
                              </Button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-red-50 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Alertas Críticos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {produtos.filter(p => p.status_estoque === 'critico').map((produto) => (
                <div key={produto.id} className="p-3 bg-white border border-red-200 rounded-lg">
                  <p className="font-medium text-red-900 text-sm">{produto.nome}</p>
                  <p className="text-xs text-red-700">
                    Apenas {produto.estoque_atual} unidades restantes
                  </p>
                  <p className="text-xs text-red-600">
                    Ruptura em {produto.previsao_ruptura} dias
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recomendações IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {produtos.filter(p => p.recomendacao_compra > 0).map((produto) => (
                <div key={produto.id} className="p-3 bg-white border border-blue-200 rounded-lg">
                  <p className="font-medium text-blue-900 text-sm">{produto.nome}</p>
                  <p className="text-xs text-blue-700">
                    Comprar {produto.recomendacao_compra} unidades
                  </p>
                  <p className="text-xs text-blue-600">
                    Giro: {produto.giro_estoque.toFixed(1)}x/mês
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-green-900 flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {produtos.filter(p => p.status_estoque === 'ok').length}
                </p>
                <p className="text-sm text-green-700">Produtos com estoque OK</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {(produtos.reduce((acc, p) => acc + p.giro_estoque, 0) / produtos.length).toFixed(1)}x
                </p>
                <p className="text-sm text-blue-700">Giro médio mensal</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">
                  {produtos.reduce((acc, p) => acc + p.recomendacao_compra, 0)}
                </p>
                <p className="text-sm text-purple-700">Unidades recomendadas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}