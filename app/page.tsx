'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useProducts } from '@/hooks/useProducts'
import { useCarrinho } from '@/hooks/useCarrinho'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  ArrowRight, 
  Shield, 
  Truck, 
  CreditCard, 
  Users, 
  Package,
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  TrendingUp,
  Zap,
  Globe,
  CheckCircle,
  Play,
  Search,
  Menu,
  X,
  ShoppingCart,
  Heart,
  Eye,
  Filter,
  Grid,
  List,
  ChevronDown,
  ChevronRight,
  Gift,
  Percent,
  Timer,
  Flame
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import type { Produto, Promocao } from '@/lib/supabase/types'

export default function HomePage() {
  const { user } = useAuth()
  const { produtos, loading: produtosLoading, searchProducts } = useProducts()
  const { adicionarItem } = useCarrinho()
  
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<Produto[]>([])
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [categorias, setCategorias] = useState<any[]>([])
  const [promocoes, setPromocoes] = useState<Promocao[]>([])
  const [produtosFeatured, setProdutosFeatured] = useState<Produto[]>([])
  const [produtosPopulares, setProdutosPopulares] = useState<Produto[]>([])
  const [showMegaMenu, setShowMegaMenu] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const loadHomeData = async () => {
    console.log('🏠 Mock: Loading demo data synchronously...')
    
    const mockCategorias = [
      { nome: 'Ferramentas Elétricas', count: 1250, slug: 'ferramentas-eletricas', imagem: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg' },
      { nome: 'Ferramentas Manuais', count: 890, slug: 'ferramentas-manuais', imagem: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg' },
      { nome: 'Equipamentos de Segurança', count: 567, slug: 'equipamentos-seguranca', imagem: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg' },
      { nome: 'Materiais de Construção', count: 2340, slug: 'materiais-construcao', imagem: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg' },
      { nome: 'Máquinas Industriais', count: 345, slug: 'maquinas-industriais', imagem: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg' }
    ]
    setCategorias(mockCategorias)

    const mockPromocoes = [
      {
        id: '1',
        nome: 'Black Friday Ferramentas',
        descricao: 'Até 50% de desconto em ferramentas selecionadas',
        tipo: 'desconto_percentual',
        valor: 50,
        data_fim: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        valor_minimo_pedido: 200,
        ativo: true
      },
      {
        id: '2',
        nome: 'Frete Grátis',
        descricao: 'Frete grátis para todo o Brasil',
        tipo: 'frete_gratis',
        valor: 0,
        data_fim: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        valor_minimo_pedido: 500,
        ativo: true
      }
    ]
    setPromocoes(mockPromocoes as any)

    const mockProdutos = Array.from({ length: 8 }, (_, i) => ({
      id: `produto-${i + 1}`,
      codigo: `FK${String(i + 1).padStart(4, '0')}`,
      nome: `Produto Demo ${i + 1}`,
      categoria: 'Ferramentas',
      preco_base: 150 + (i * 50),
      estoque_atual: 10 + i,
      imagens: ['https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg'],
      ativo: true
    }))
    setProdutosFeatured(mockProdutos as any)
    setProdutosPopulares(mockProdutos as any)
  }

  useEffect(() => {
    // Load data synchronously to avoid any async issues
    loadHomeData()
  }, [])

  const getImageForCategory = (categoria: string) => {
    const images: Record<string, string> = {
      'Ferramentas Elétricas': 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg',
      'Ferramentas Manuais': 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg',
      'Equipamentos de Segurança': 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg',
      'Materiais de Construção': 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg',
      'Máquinas Industriais': 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg'
    }
    return images[categoria] || 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg'
  }

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setShowSearchResults(false)
      return
    }

    try {
      const results = await searchProducts(searchTerm)
      setSearchResults(results.slice(0, 8))
      setShowSearchResults(true)
    } catch (error) {
      console.error('Erro na busca:', error)
    }
  }

  const handleAddToCart = async (produtoId: string) => {
    if (!user) {
      // Redirecionar para login se não estiver logado
      window.location.href = '/login'
      return
    }
    
    try {
      await adicionarItem(produtoId, 1)
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error)
    }
  }

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  const getPromocaoDescricao = (promocao: Promocao) => {
    switch (promocao.tipo) {
      case 'desconto_percentual':
        return `${promocao.valor}% OFF`
      case 'desconto_valor':
        return `R$ ${promocao.valor} OFF`
      case 'frete_gratis':
        return 'FRETE GRÁTIS'
      case 'cashback_extra':
        return `+${promocao.valor}% CASHBACK`
      default:
        return 'PROMOÇÃO'
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">FK</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-xl text-gray-900">Ferramentas Kennedy</h1>
                <p className="text-xs text-gray-500">Atacado Profissional</p>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8 relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Buscar ferramentas, equipamentos, materiais..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-12 pr-20 h-12 text-base"
                />
                <Button 
                  onClick={handleSearch}
                  className="absolute right-2 top-2 h-8"
                  size="sm"
                >
                  Buscar
                </Button>
              </div>

              {/* Search Results Dropdown */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 mb-3">Resultados da Busca</h3>
                    <div className="space-y-2">
                      {searchResults.map((produto) => (
                        <Link
                          key={produto.id}
                          href={`/produto/${produto.id}`}
                          className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                          onClick={() => setShowSearchResults(false)}
                        >
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Package className="h-6 w-6 text-gray-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{produto.nome}</p>
                            <p className="text-sm text-gray-500">Cód: {produto.codigo}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-orange-600">{formatPrice(produto.preco_base)}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <Link
                        href={`/catalogo?q=${encodeURIComponent(searchTerm)}`}
                        className="text-orange-600 hover:text-orange-700 font-medium text-sm"
                        onClick={() => setShowSearchResults(false)}
                      >
                        Ver todos os resultados →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Link href="/dashboard/carrinho">
                    <Button variant="outline" size="sm" className="relative">
                      <ShoppingCart className="h-4 w-4" />
                      <Badge 
                        variant="destructive" 
                        className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                      >
                        0
                      </Badge>
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button size="sm">
                      Minha Conta
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="outline" size="sm">
                      Entrar
                    </Button>
                  </Link>
                  <Link href="/cadastro">
                    <Button size="sm">
                      Cadastrar
                    </Button>
                  </Link>
                </>
              )}
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="hidden lg:block border-t border-gray-200">
            <nav className="flex items-center space-x-8 py-4">
              <div 
                className="relative"
                onMouseEnter={() => setShowMegaMenu(true)}
                onMouseLeave={() => setShowMegaMenu(false)}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-orange-600 font-medium transition-colors">
                  <Package className="h-4 w-4" />
                  Produtos
                  <ChevronDown className="h-4 w-4" />
                </button>

                {/* Mega Menu */}
                {showMegaMenu && (
                  <div className="absolute top-full left-0 mt-2 w-screen max-w-4xl bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                    <div className="p-6">
                      <div className="grid grid-cols-4 gap-6">
                        {categorias.slice(0, 8).map((categoria) => (
                          <Link
                            key={categoria.nome}
                            href={`/catalogo?categoria=${categoria.slug}`}
                            className="group"
                          >
                            <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden mb-3">
                              <Image
                                src={categoria.imagem}
                                alt={categoria.nome}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform"
                              />
                            </div>
                            <h3 className="font-medium text-gray-900 group-hover:text-orange-600 transition-colors">
                              {categoria.nome}
                            </h3>
                            <p className="text-sm text-gray-500">{categoria.count} produtos</p>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <Link
                          href="/catalogo"
                          className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium"
                        >
                          Ver todo o catálogo
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/promocoes" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">
                Promoções
              </Link>
              <Link href="/marcas" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">
                Marcas
              </Link>
              <Link href="/sobre" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">
                Sobre Nós
              </Link>
              <Link href="/contato" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">
                Contato
              </Link>
              <Link href="/suporte" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">
                Suporte
              </Link>
            </nav>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4">
              <nav className="space-y-3">
                <Link href="/catalogo" className="block text-gray-700 hover:text-orange-600 font-medium">Produtos</Link>
                <Link href="/promocoes" className="block text-gray-700 hover:text-orange-600 font-medium">Promoções</Link>
                <Link href="/marcas" className="block text-gray-700 hover:text-orange-600 font-medium">Marcas</Link>
                <Link href="/sobre" className="block text-gray-700 hover:text-orange-600 font-medium">Sobre Nós</Link>
                <Link href="/contato" className="block text-gray-700 hover:text-orange-600 font-medium">Contato</Link>
                <Link href="/suporte" className="block text-gray-700 hover:text-orange-600 font-medium">Suporte</Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-orange-500 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-white/20 text-white border-white/30">
                🔥 Ofertas Imperdíveis
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                As Melhores
                <br />
                <span className="text-yellow-300">Ferramentas</span>
                <br />
                do Brasil
              </h1>
              <p className="text-xl text-orange-100 leading-relaxed">
                Mais de 50.000 produtos profissionais com os melhores preços do mercado. 
                Entrega rápida e garantia total.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/catalogo">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    <Package className="h-5 w-5 mr-2" />
                    Ver Catálogo
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-orange-600">
                  <Phone className="h-5 w-5 mr-2" />
                  (11) 99999-9999
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Ferramentas Profissionais"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Promoções em Destaque */}
      {promocoes.length > 0 && (
        <section className="py-8 bg-red-50 border-b border-red-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-red-900 flex items-center gap-2">
                <Flame className="h-6 w-6" />
                Ofertas Relâmpago
              </h2>
              <Link href="/promocoes">
                <Button variant="outline" size="sm" className="text-red-600 border-red-300 hover:bg-red-100">
                  Ver Todas
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {promocoes.slice(0, 3).map((promocao) => (
                <div key={promocao.id} className="bg-white border border-red-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="destructive" className="text-xs">
                      {getPromocaoDescricao(promocao)}
                    </Badge>
                    <div className="flex items-center gap-1 text-red-600">
                      <Timer className="h-4 w-4" />
                      <span className="text-sm font-medium">
                        {Math.ceil((new Date(promocao.data_fim).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} dias
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{promocao.nome}</h3>
                  <p className="text-sm text-gray-600">{promocao.descricao}</p>
                  {promocao.valor_minimo_pedido > 0 && (
                    <p className="text-xs text-gray-500 mt-2">
                      Mínimo: {formatPrice(promocao.valor_minimo_pedido)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categorias Principais */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Explore por Categoria
            </h2>
            <p className="text-xl text-gray-600">
              Encontre exatamente o que precisa para seu projeto
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categorias.slice(0, 10).map((categoria) => (
              <Link
                key={categoria.nome}
                href={`/catalogo?categoria=${categoria.slug}`}
                className="group"
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <div className="aspect-square relative">
                    <Image
                      src={categoria.imagem}
                      alt={categoria.nome}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="font-bold text-sm mb-1">{categoria.nome}</h3>
                      <p className="text-xs opacity-90">{categoria.count} produtos</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Produtos em Destaque
              </h2>
              <p className="text-xl text-gray-600">
                Selecionados especialmente para você
              </p>
            </div>
            <Link href="/catalogo">
              <Button variant="outline">
                Ver Todos
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {produtosFeatured.map((produto) => (
              <Card key={produto.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="aspect-square relative bg-gray-100">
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
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3">
                    <Badge variant="destructive" className="text-xs">
                      DESTAQUE
                    </Badge>
                  </div>

                  {/* Actions Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="mb-3">
                    <h3 className="font-medium text-gray-900 line-clamp-2 mb-1">
                      {produto.nome}
                    </h3>
                    <p className="text-sm text-gray-500">Cód: {produto.codigo}</p>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">4.8</span>
                      <span className="text-xs text-gray-500">(127)</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {produto.categoria}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-2xl font-bold text-orange-600">
                        {formatPrice(produto.preco_base)}
                      </p>
                      <p className="text-sm text-gray-500">
                        ou 12x de {formatPrice(produto.preco_base / 12)}
                      </p>
                    </div>

                    <Button
                      onClick={() => handleAddToCart(produto.id)}
                      className="w-full"
                      size="sm"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Adicionar ao Carrinho
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos Populares */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Mais Vendidos
            </h2>
            <p className="text-xl text-gray-600">
              Os produtos preferidos dos nossos clientes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {produtosPopulares.map((produto, index) => (
              <Card key={produto.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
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
                        <Package className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                    
                    <div className="absolute top-2 left-2">
                      <Badge variant="default" className="text-xs">
                        #{index + 1}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-2">
                    {produto.nome}
                  </h3>
                  
                  <p className="text-lg font-bold text-orange-600 mb-2">
                    {formatPrice(produto.preco_base)}
                  </p>

                  <Button
                    onClick={() => handleAddToCart(produto.id)}
                    size="sm"
                    className="w-full"
                  >
                    <ShoppingCart className="h-3 w-3 mr-1" />
                    Comprar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Por que Escolher a Ferramentas Kennedy?
            </h2>
            <p className="text-xl text-gray-300">
              Mais de 25 anos de experiência no mercado B2B
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: 'Entrega Expressa',
                description: 'Frete grátis acima de R$ 500 e entrega em 24h para SP'
              },
              {
                icon: Shield,
                title: 'Garantia Total',
                description: 'Produtos originais com garantia de fábrica'
              },
              {
                icon: CreditCard,
                title: 'Pagamento Flexível',
                description: 'Parcelamento em até 12x e crédito empresarial'
              },
              {
                icon: Award,
                title: 'Programa de Fidelidade',
                description: 'Cashback e benefícios exclusivos para empresas'
              }
            ].map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-300">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Fique por Dentro das Novidades
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Receba ofertas exclusivas e lançamentos em primeira mão
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              placeholder="Seu melhor email"
              className="flex-1 h-12"
            />
            <Button size="lg" variant="secondary">
              <Mail className="h-5 w-5 mr-2" />
              Cadastrar
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">FK</span>
                </div>
                <span className="font-bold text-xl">Ferramentas Kennedy</span>
              </div>
              <p className="text-gray-400 mb-6">
                Líder em fornecimento de ferramentas profissionais para empresas em todo o Brasil.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-orange-400" />
                  <span className="text-gray-300">(11) 99999-9999</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-orange-400" />
                  <span className="text-gray-300">vendas@ferramentaskennedy.com.br</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-orange-400" />
                  <span className="text-gray-300">São Paulo, SP</span>
                </div>
              </div>
            </div>

            {/* Categorias */}
            <div>
              <h3 className="font-semibold text-lg mb-6">Categorias</h3>
              <ul className="space-y-3 text-gray-400">
                {categorias.slice(0, 6).map((categoria) => (
                  <li key={categoria.nome}>
                    <Link 
                      href={`/catalogo?categoria=${categoria.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {categoria.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Atendimento */}
            <div>
              <h3 className="font-semibold text-lg mb-6">Atendimento</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/contato" className="hover:text-white transition-colors">Fale Conosco</Link></li>
                <li><Link href="/suporte" className="hover:text-white transition-colors">Central de Ajuda</Link></li>
                <li><Link href="/devolucoes" className="hover:text-white transition-colors">Trocas e Devoluções</Link></li>
                <li><Link href="/garantia" className="hover:text-white transition-colors">Garantia</Link></li>
                <li><Link href="/rastreamento" className="hover:text-white transition-colors">Rastrear Pedido</Link></li>
              </ul>
            </div>

            {/* Institucional */}
            <div>
              <h3 className="font-semibold text-lg mb-6">Institucional</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/sobre" className="hover:text-white transition-colors">Sobre Nós</Link></li>
                <li><Link href="/trabalhe-conosco" className="hover:text-white transition-colors">Trabalhe Conosco</Link></li>
                <li><Link href="/sustentabilidade" className="hover:text-white transition-colors">Sustentabilidade</Link></li>
                <li><Link href="/politica-privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link></li>
                <li><Link href="/termos-uso" className="hover:text-white transition-colors">Termos de Uso</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 mb-4 md:mb-0">
                © 2025 Ferramentas Kennedy. Todos os direitos reservados.
              </p>
              
              <div className="flex items-center gap-6">
                <span className="text-gray-400">Siga-nos:</span>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">YouTube</a>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-800 text-center">
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <span>CNPJ: 12.345.678/0001-90</span>
                <span>IE: 123.456.789.123</span>
                <span>Razão Social: Ferramentas Kennedy Ltda</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Click outside to close search results */}
      {showSearchResults && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowSearchResults(false)}
        />
      )}
    </div>
  )
}