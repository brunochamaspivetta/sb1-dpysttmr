'use client'

import { useState, useEffect } from 'react'
import { useProducts } from '@/hooks/useProducts'
import { useCarrinho } from '@/hooks/useCarrinho'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  ShoppingCart,
  Star,
  Package
} from 'lucide-react'
import Image from 'next/image'

export default function CatalogoPage() {
  const { produtos, loading, searchProducts } = useProducts()
  const { adicionarItem } = useCarrinho()
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [filteredProducts, setFilteredProducts] = useState(produtos)

  useEffect(() => {
    let filtered = produtos

    if (searchTerm) {
      filtered = filtered.filter(produto => 
        produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        produto.codigo.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory) {
      filtered = filtered.filter(produto => produto.categoria === selectedCategory)
    }

    setFilteredProducts(filtered)
  }, [produtos, searchTerm, selectedCategory])

  const categories = [...new Set(produtos.map(p => p.categoria))]

  const handleAddToCart = async (produtoId: string) => {
    await adicionarItem(produtoId, 1)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-gray-900">Catálogo de Produtos</h1>
          <p className="text-gray-600 mt-1">
            {filteredProducts.length} produtos encontrados
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar produtos por nome ou código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <option value="">Todas as categorias</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((produto) => (
            <Card key={produto.id} className="group hover:shadow-lg transition-shadow">
              <CardHeader className="p-4">
                <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden mb-3">
                  {produto.imagens && produto.imagens.length > 0 ? (
                    <Image
                      src={produto.imagens[0]}
                      alt={produto.nome}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                  
                  {produto.estoque_atual <= produto.estoque_minimo && (
                    <Badge variant="destructive" className="absolute top-2 right-2">
                      Estoque Baixo
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-sm font-medium line-clamp-2">
                      {produto.nome}
                    </CardTitle>
                    <div className="flex items-center gap-1 ml-2">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-500">4.5</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    Cód: {produto.codigo}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-orange-600">
                        {produto.preco_base.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                      <p className="text-xs text-gray-500">
                        Estoque: {produto.estoque_atual}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 pt-0">
                <Button
                  onClick={() => handleAddToCart(produto.id)}
                  disabled={produto.estoque_atual === 0}
                  className="w-full"
                  size="sm"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {produto.estoque_atual === 0 ? 'Sem Estoque' : 'Adicionar'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProducts.map((produto) => (
            <Card key={produto.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    {produto.imagens && produto.imagens.length > 0 ? (
                      <Image
                        src={produto.imagens[0]}
                        alt={produto.nome}
                        width={96}
                        height={96}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">{produto.nome}</h3>
                        <p className="text-sm text-gray-500">Cód: {produto.codigo}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-500">4.5</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {produto.descricao}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <p className="text-xl font-bold text-orange-600">
                          {produto.preco_base.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </p>
                        <p className="text-sm text-gray-500">
                          Estoque: {produto.estoque_atual}
                        </p>
                        {produto.estoque_atual <= produto.estoque_minimo && (
                          <Badge variant="destructive" className="text-xs">
                            Estoque Baixo
                          </Badge>
                        )}
                      </div>

                      <Button
                        onClick={() => handleAddToCart(produto.id)}
                        disabled={produto.estoque_atual === 0}
                        size="sm"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {produto.estoque_atual === 0 ? 'Sem Estoque' : 'Adicionar'}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum produto encontrado
          </h3>
          <p className="text-gray-500">
            Tente ajustar os filtros ou termos de busca
          </p>
        </div>
      )}
    </div>
  )
}