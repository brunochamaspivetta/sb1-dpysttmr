'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Plus } from 'lucide-react'
import { useProducts } from '@/hooks/useProducts'
import { useCarrinho } from '@/hooks/useCarrinho'
import Image from 'next/image'

export function QuickReorder() {
  const [searchTerm, setSearchTerm] = useState('')
  const { produtos, searchProducts } = useProducts()
  const { adicionarItem } = useCarrinho()
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searching, setSearching] = useState(false)

  const handleSearch = async () => {
    if (!searchTerm.trim()) return

    setSearching(true)
    try {
      const results = await searchProducts(searchTerm)
      setSearchResults(results.slice(0, 5)) // Limitar a 5 resultados
    } catch (error) {
      console.error('Erro na busca:', error)
    } finally {
      setSearching(false)
    }
  }

  const handleAddToCart = async (produtoId: string) => {
    await adicionarItem(produtoId, 1)
    // Remover item dos resultados após adicionar
    setSearchResults(prev => prev.filter(p => p.id !== produtoId))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Pedido Rápido</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Campo de busca */}
          <div className="flex gap-2">
            <Input
              placeholder="Buscar por código ou nome do produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button 
              onClick={handleSearch}
              disabled={searching || !searchTerm.trim()}
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* Resultados da busca */}
          {searchResults.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-700">Resultados:</h4>
              {searchResults.map((produto) => (
                <div
                  key={produto.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {produto.imagem_url && (
                      <Image
                        src={produto.imagem_url}
                        alt={produto.nome}
                        width={40}
                        height={40}
                        className="rounded object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-sm">{produto.nome}</p>
                      <p className="text-xs text-gray-500">Cód: {produto.codigo}</p>
                      <p className="text-sm font-medium text-orange-600">
                        {produto.preco_base?.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                    </div>
                  </div>
                  
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(produto.id)}
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Adicionar
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Produtos mais pedidos (placeholder) */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Mais Pedidos:</h4>
            <div className="grid grid-cols-2 gap-2">
              {produtos.slice(0, 4).map((produto) => (
                <Button
                  key={produto.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleAddToCart(produto.id)}
                  className="justify-start text-left h-auto p-2"
                >
                  <div>
                    <p className="text-xs font-medium truncate">{produto.nome}</p>
                    <p className="text-xs text-gray-500">{produto.codigo}</p>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}