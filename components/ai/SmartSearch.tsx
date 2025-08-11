'use client'

import { useState, useEffect, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Mic, 
  MicOff, 
  Sparkles, 
  Filter,
  Package,
  TrendingUp,
  Clock,
  Star,
  X
} from 'lucide-react'
import Image from 'next/image'

interface SmartSearchProps {
  onProductSelect?: (produto: any) => void
  onAddToCart?: (produtoId: string) => void
  placeholder?: string
  enableFilterFeature?: boolean
  showVoice?: boolean
}

export function SmartSearch({ 
  onProductSelect, 
  onAddToCart, 
  placeholder = "Buscar produtos inteligentemente...",
  enableFilterFeature = true,
  showVoice = true
}: SmartSearchProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    categoria: '',
    faixa_preco: '',
    marca: '',
    disponibilidade: 'todos'
  })
  const [showFilters, setShowFiltersPanel] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (searchTerm.length >= 2) {
      performSmartSearch()
      generateSuggestions()
    } else {
      setResults([])
      setSuggestions([])
      setShowResults(false)
    }
  }, [searchTerm, filters])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
        setShowFiltersPanel(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const performSmartSearch = async () => {
    setLoading(true)
    
    // Simular busca inteligente com IA
    const mockResults = [
      {
        id: '1',
        nome: 'Furadeira de Impacto Bosch GSB 550 RE',
        codigo: 'FK0001',
        categoria: 'Ferramentas Elétricas',
        marca: 'Bosch',
        preco_base: 289.90,
        preco_promocional: 249.90,
        estoque_atual: 15,
        rating: 4.8,
        reviews: 127,
        imagem: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg',
        relevancia: 95,
        motivo_relevancia: 'Produto mais vendido na categoria',
        promocao_ativa: true,
        frete_gratis: true
      },
      {
        id: '2',
        nome: 'Parafusadeira Makita DF331D 12V',
        codigo: 'FK0002',
        categoria: 'Ferramentas Elétricas',
        marca: 'Makita',
        preco_base: 345.50,
        estoque_atual: 8,
        rating: 4.6,
        reviews: 89,
        imagem: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg',
        relevancia: 87,
        motivo_relevancia: 'Baseado no seu histórico de compras',
        promocao_ativa: false,
        frete_gratis: true
      },
      {
        id: '3',
        nome: 'Kit Chaves Philips e Fenda 12 Peças',
        codigo: 'FK0003',
        categoria: 'Ferramentas Manuais',
        marca: 'Tramontina',
        preco_base: 89.90,
        estoque_atual: 45,
        rating: 4.9,
        reviews: 203,
        imagem: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg',
        relevancia: 78,
        motivo_relevancia: 'Frequentemente comprado junto',
        promocao_ativa: false,
        frete_gratis: false
      }
    ].filter(produto => 
      produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.categoria.toLowerCase().includes(searchTerm.toLowerCase())
    )

    setTimeout(() => {
      setResults(mockResults)
      setShowResults(mockResults.length > 0)
      setLoading(false)
    }, 500)
  }

  const generateSuggestions = () => {
    const mockSuggestions = [
      'furadeira bosch',
      'parafusadeira makita',
      'kit ferramentas',
      'serra circular',
      'martelo profissional'
    ].filter(suggestion => 
      suggestion.includes(searchTerm.toLowerCase()) && 
      suggestion !== searchTerm.toLowerCase()
    )

    setSuggestions(mockSuggestions.slice(0, 5))
  }

  const handleVoiceSearch = async () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Reconhecimento de voz não suportado neste navegador')
      return
    }

    if (isListening) {
      setIsListening(false)
      return
    }

    setIsListening(true)

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.lang = 'pt-BR'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setSearchTerm(transcript)
      setIsListening(false)
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchTerm(suggestion)
    setSuggestions([])
  }

  const handleProductClick = (produto: any) => {
    if (onProductSelect) {
      onProductSelect(produto)
    }
    setShowResults(false)
  }

  const handleAddToCart = (produtoId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    if (onAddToCart) {
      onAddToCart(produtoId)
    }
  }

  const clearSearch = () => {
    setSearchTerm('')
    setResults([])
    setSuggestions([])
    setShowResults(false)
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Search className="h-5 w-5" />
        </div>
        
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="pl-12 pr-20 h-12 text-base"
        />

        <div className="absolute right-2 top-2 flex items-center gap-1">
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
          
          {showVoice && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleVoiceSearch}
              className={`h-8 w-8 p-0 ${isListening ? 'text-red-500' : 'text-gray-500'}`}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
          )}
          
          {enableFilterFeature && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFiltersPanel(!showFilters)}
              className="h-8 w-8 p-0"
            >
              <Filter className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Voice Indicator */}
      {isListening && (
        <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center gap-2 text-red-700">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Ouvindo... Fale agora</span>
          </div>
        </div>
      )}

      {/* Filters Panel */}
      {showFiltersPanel && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4">
          <h3 className="font-medium text-gray-900 mb-3">Filtros Avançados</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Categoria</label>
              <select
                value={filters.categoria}
                onChange={(e) => setFilters(prev => ({ ...prev, categoria: e.target.value }))}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
              >
                <option value="">Todas</option>
                <option value="ferramentas-eletricas">Ferramentas Elétricas</option>
                <option value="ferramentas-manuais">Ferramentas Manuais</option>
                <option value="equipamentos-seguranca">Equipamentos de Segurança</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Faixa de Preço</label>
              <select
                value={filters.faixa_preco}
                onChange={(e) => setFilters(prev => ({ ...prev, faixa_preco: e.target.value }))}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
              >
                <option value="">Qualquer</option>
                <option value="0-100">Até R$ 100</option>
                <option value="100-500">R$ 100 - R$ 500</option>
                <option value="500+">Acima de R$ 500</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && searchTerm && !showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-3">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Sugestões:</h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-gray-900 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-orange-500" />
                Resultados Inteligentes ({results.length})
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowResults(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Nenhum produto encontrado</p>
                <p className="text-sm text-gray-400">Tente termos diferentes ou ajuste os filtros</p>
              </div>
            ) : (
              <div className="space-y-3">
                {results.map((produto) => (
                  <div
                    key={produto.id}
                    onClick={() => handleProductClick(produto)}
                    className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
                  >
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={produto.imagem}
                        alt={produto.nome}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-medium text-gray-900 line-clamp-1">{produto.nome}</h4>
                        <div className="flex items-center gap-1 ml-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span className="text-xs text-orange-600 font-medium">
                            {produto.relevancia}% match
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-500 mb-1">
                        Cód: {produto.codigo} • {produto.categoria}
                      </p>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-600">{produto.rating}</span>
                          <span className="text-xs text-gray-400">({produto.reviews})</span>
                        </div>
                        
                        {produto.promocao_ativa && (
                          <Badge variant="destructive" className="text-xs">PROMOÇÃO</Badge>
                        )}
                        
                        {produto.frete_gratis && (
                          <Badge variant="default" className="text-xs">FRETE GRÁTIS</Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {produto.preco_promocional ? (
                            <>
                              <span className="text-lg font-bold text-red-600">
                                {produto.preco_promocional.toLocaleString('pt-BR', {
                                  style: 'currency',
                                  currency: 'BRL'
                                })}
                              </span>
                              <span className="text-sm text-gray-500 line-through">
                                {produto.preco_base.toLocaleString('pt-BR', {
                                  style: 'currency',
                                  currency: 'BRL'
                                })}
                              </span>
                            </>
                          ) : (
                            <span className="text-lg font-bold text-gray-900">
                              {produto.preco_base.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                              })}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            Estoque: {produto.estoque_atual}
                          </span>
                          
                          {onAddToCart && (
                            <Button
                              size="sm"
                              onClick={(e) => handleAddToCart(produto.id, e)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              Adicionar
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="mt-2">
                        <div className="flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-orange-500" />
                          <span className="text-xs text-orange-600">{produto.motivo_relevancia}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-3 border-t border-gray-200">
                  <Button variant="outline" size="sm" className="w-full">
                    Ver todos os {results.length} resultados
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}