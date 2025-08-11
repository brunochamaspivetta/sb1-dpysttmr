'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useCarrinho } from '@/hooks/useCarrinho'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Sparkles, 
  ShoppingCart, 
  TrendingUp, 
  Package,
  Star,
  ArrowRight
} from 'lucide-react'
import Image from 'next/image'

interface ProductRecommendation {
  produto_id: string
  score: number
  tipo: 'similar' | 'complementar' | 'upsell' | 'cross_sell'
  razao: string
  produto: {
    id: string
    nome: string
    codigo: string
    preco_base: number
    imagem_url?: string
    categoria: string
  }
}

interface ProductRecommendationsProps {
  context?: {
    pagina_atual?: string
    produto_visualizado?: string
    produtos_carrinho?: string[]
  }
  limit?: number
  title?: string
  showType?: boolean
}

export function ProductRecommendations({ 
  context = {}, 
  limit = 6, 
  title = "Recomendações para Você",
  showType = true
}: ProductRecommendationsProps) {
  const { cliente } = useAuth()
  const { adicionarItem } = useCarrinho()
  const [recommendations, setRecommendations] = useState<ProductRecommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (cliente) {
      loadRecommendations()
    }
  }, [cliente, context])

  const loadRecommendations = async () => {
    setLoading(true)

    // Simular recomendações inteligentes
    const mockRecommendations: ProductRecommendation[] = [
      {
        produto_id: '1',
        score: 95,
        tipo: 'similar',
        razao: 'Baseado no seu histórico de compras',
        produto: {
          id: '1',
          nome: 'Furadeira de Impacto Bosch GSB 550 RE',
          codigo: 'FK0001',
          preco_base: 289.90,
          imagem_url: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg',
          categoria: 'Ferramentas Elétricas'
        }
      },
      {
        produto_id: '2',
        score: 87,
        tipo: 'complementar',
        razao: 'Frequentemente comprado junto',
        produto: {
          id: '2',
          nome: 'Kit Brocas para Concreto 5 Peças',
          codigo: 'FK0002',
          preco_base: 89.90,
          imagem_url: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg',
          categoria: 'Acessórios'
        }
      },
      {
        produto_id: '3',
        score: 82,
        tipo: 'upsell',
        razao: 'Versão premium com melhor custo-benefício',
        produto: {
          id: '3',
          nome: 'Parafusadeira Makita DF331D 12V',
          codigo: 'FK0003',
          preco_base: 345.50,
          imagem_url: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg',
          categoria: 'Ferramentas Elétricas'
        }
      },
      {
        produto_id: '4',
        score: 78,
        tipo: 'cross_sell',
        razao: 'Clientes similares também compraram',
        produto: {
          id: '4',
          nome: 'Óculos de Proteção 3M',
          codigo: 'FK0004',
          preco_base: 45.90,
          imagem_url: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg',
          categoria: 'Equipamentos de Segurança'
        }
      },
      {
        produto_id: '5',
        score: 75,
        tipo: 'similar',
        razao: 'Produto similar na categoria',
        produto: {
          id: '5',
          nome: 'Serra Circular Skil 5402',
          codigo: 'FK0005',
          preco_base: 234.90,
          imagem_url: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg',
          categoria: 'Ferramentas Elétricas'
        }
      },
      {
        produto_id: '6',
        score: 72,
        tipo: 'complementar',
        razao: 'Complementa sua seleção atual',
        produto: {
          id: '6',
          nome: 'Martelo Tramontina 500g',
          codigo: 'FK0006',
          preco_base: 67.90,
          imagem_url: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg',
          categoria: 'Ferramentas Manuais'
        }
      }
    ]

    setTimeout(() => {
      setRecommendations(mockRecommendations.slice(0, limit))
      setLoading(false)
    }, 1000)
  }

  const handleAddToCart = async (produtoId: string) => {
    try {
      await adicionarItem(produtoId, 1)
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error)
    }
  }

  const getTypeIcon = (tipo: string) => {
    const icons = {
      'similar': Package,
      'complementar': TrendingUp,
      'upsell': Star,
      'cross_sell': ArrowRight
    }
    return icons[tipo as keyof typeof icons] || Sparkles
  }

  const getTypeLabel = (tipo: string) => {
    const labels = {
      'similar': 'Similar',
      'complementar': 'Complementar',
      'upsell': 'Premium',
      'cross_sell': 'Relacionado'
    }
    return labels[tipo as keyof typeof labels] || 'Recomendado'
  }

  const getTypeColor = (tipo: string) => {
    const colors = {
      'similar': 'bg-blue-100 text-blue-800',
      'complementar': 'bg-green-100 text-green-800',
      'upsell': 'bg-purple-100 text-purple-800',
      'cross_sell': 'bg-orange-100 text-orange-800'
    }
    return colors[tipo as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  if (!cliente) return null

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (recommendations.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-orange-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec) => {
            const TypeIcon = getTypeIcon(rec.tipo)
            
            return (
              <div
                key={rec.produto_id}
                className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                {/* Badge de Tipo */}
                {showType && (
                  <div className="absolute top-3 left-3 z-10">
                    <Badge className={`text-xs ${getTypeColor(rec.tipo)}`}>
                      <TypeIcon className="h-3 w-3 mr-1" />
                      {getTypeLabel(rec.tipo)}
                    </Badge>
                  </div>
                )}

                {/* Score de Recomendação */}
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {Math.round(rec.score)}%
                  </div>
                </div>

                {/* Imagem do Produto */}
                <div className="aspect-square relative bg-gray-100">
                  {rec.produto.imagem_url ? (
                    <Image
                      src={rec.produto.imagem_url}
                      alt={rec.produto.nome}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Informações do Produto */}
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
                    {rec.produto.nome}
                  </h3>
                  
                  <p className="text-sm text-gray-500 mb-2">
                    Cód: {rec.produto.codigo}
                  </p>
                  
                  <p className="text-lg font-bold text-orange-600 mb-3">
                    {rec.produto.preco_base.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}
                  </p>

                  {/* Razão da Recomendação */}
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                    {rec.razao}
                  </p>

                  {/* Botão de Ação */}
                  <Button
                    onClick={() => handleAddToCart(rec.produto_id)}
                    className="w-full"
                    size="sm"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Adicionar ao Carrinho
                  </Button>
                </div>

                {/* Overlay de Hover */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300 pointer-events-none" />
              </div>
            )
          })}
        </div>

        {/* Botão para Ver Mais */}
        {recommendations.length >= limit && (
          <div className="mt-6 text-center">
            <Button variant="outline" onClick={loadRecommendations}>
              <Sparkles className="h-4 w-4 mr-2" />
              Ver Mais Recomendações
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}