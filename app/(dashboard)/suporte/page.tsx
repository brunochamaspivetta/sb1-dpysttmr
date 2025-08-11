'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Send,
  Search,
  Book,
  Video,
  Download,
  ExternalLink
} from 'lucide-react'

export default function SuportePage() {
  const [activeTab, setActiveTab] = useState<'contato' | 'tickets' | 'faq' | 'recursos'>('contato')
  const [searchTerm, setSearchTerm] = useState('')

  const faqItems = [
    {
      categoria: 'Pedidos',
      pergunta: 'Como acompanhar meu pedido?',
      resposta: 'Você pode acompanhar seu pedido na seção "Meus Pedidos" do dashboard ou através do código de rastreamento enviado por email.'
    },
    {
      categoria: 'Pagamento',
      pergunta: 'Quais formas de pagamento são aceitas?',
      resposta: 'Aceitamos PIX, boleto bancário, cartão de crédito e oferecemos crédito empresarial para clientes aprovados.'
    },
    {
      categoria: 'Frete',
      pergunta: 'Como funciona o frete grátis?',
      resposta: 'Oferecemos frete grátis para pedidos acima de R$ 500,00 para todo o Brasil. O prazo varia conforme a região.'
    },
    {
      categoria: 'Produtos',
      pergunta: 'Como verificar a disponibilidade de um produto?',
      resposta: 'A disponibilidade é mostrada em tempo real no catálogo. Produtos em estoque baixo são sinalizados.'
    },
    {
      categoria: 'Devolução',
      pergunta: 'Como solicitar uma devolução?',
      resposta: 'Acesse a seção "Rastreamento" e clique em "Solicitar Devolução". Você tem até 30 dias após o recebimento.'
    }
  ]

  const recursos = [
    {
      titulo: 'Manual do Usuário',
      descricao: 'Guia completo para usar a plataforma',
      tipo: 'PDF',
      icon: Book,
      url: '#'
    },
    {
      titulo: 'Tutorial em Vídeo',
      descricao: 'Aprenda a usar as principais funcionalidades',
      tipo: 'Vídeo',
      icon: Video,
      url: '#'
    },
    {
      titulo: 'API Documentation',
      descricao: 'Documentação técnica para integrações',
      tipo: 'Web',
      icon: ExternalLink,
      url: '#'
    },
    {
      titulo: 'Catálogo de Produtos',
      descricao: 'Lista completa de produtos em PDF',
      tipo: 'PDF',
      icon: Download,
      url: '#'
    }
  ]

  const filteredFaq = faqItems.filter(item =>
    item.pergunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.resposta.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const benefits = [
    {
      icon: Package,
      title: 'Catálogo Completo',
      description: 'Acesso a mais de 50.000 produtos profissionais'
    },
    {
      icon: TrendingUp,
      title: 'Preços Especiais',
      description: 'Condições exclusivas para empresas'
    },
    {
      icon: Shield,
      title: 'Pagamento Seguro',
      description: 'Múltiplas formas de pagamento e crédito empresarial'
    },
    {
      icon: Users,
      title: 'Suporte Dedicado',
      description: 'Atendimento especializado para seu negócio'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Central de Suporte</h1>
        <p className="text-gray-600 mt-1">
          Estamos aqui para ajudar você com qualquer dúvida
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'contato', label: 'Contato', icon: MessageCircle },
            { id: 'tickets', label: 'Meus Tickets', icon: Clock },
            { id: 'faq', label: 'FAQ', icon: Book },
            { id: 'recursos', label: 'Recursos', icon: Download }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* Contato */}
        {activeTab === 'contato' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Canais de Atendimento */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">Canais de Atendimento</h2>
              
              <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-green-900">WhatsApp Business</h3>
                      <p className="text-green-700 text-sm">Atendimento rápido e personalizado</p>
                      <p className="text-green-800 font-medium">(11) 99999-9999</p>
                    </div>
                    <Button className="bg-green-600 hover:bg-green-700">
                      Conversar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Telefone</h3>
                      <p className="text-gray-600 text-sm">Segunda a sexta, 8h às 18h</p>
                      <p className="text-gray-900 font-medium">(11) 3333-4444</p>
                    </div>
                    <Button variant="outline">
                      Ligar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600 text-sm">Resposta em até 2 horas</p>
                      <p className="text-gray-900 font-medium">suporte@ferramentaskennedy.com.br</p>
                    </div>
                    <Button variant="outline">
                      Enviar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Formulário de Contato */}
            <Card>
              <CardHeader>
                <CardTitle>Enviar Mensagem</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Assunto
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                    <option>Dúvida sobre produto</option>
                    <option>Problema com pedido</option>
                    <option>Questão financeira</option>
                    <option>Sugestão</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    placeholder="Descreva sua dúvida ou problema..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 resize-none"
                    rows={6}
                  />
                </div>

                <Button className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Mensagem
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* FAQ */}
        {activeTab === 'faq' && (
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar nas perguntas frequentes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {filteredFaq.map((item, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Badge variant="outline">{item.categoria}</Badge>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 mb-2">
                          {item.pergunta}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.resposta}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Recursos */}
        {activeTab === 'recursos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recursos.map((recurso, index) => {
              const Icon = recurso.icon
              
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Icon className="h-6 w-6 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{recurso.titulo}</h3>
                        <p className="text-sm text-gray-600">{recurso.descricao}</p>
                      </div>
                      <Badge variant="outline">{recurso.tipo}</Badge>
                    </div>
                    
                    <Button variant="outline" className="w-full">
                      {recurso.tipo === 'PDF' ? 'Baixar' : 'Acessar'}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Tickets */}
        {activeTab === 'tickets' && (
          <div className="space-y-4">
            <Card>
              <CardContent className="text-center py-12">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Nenhum ticket aberto
                </h3>
                <p className="text-gray-500 mb-6">
                  Você não possui tickets de suporte em andamento
                </p>
                <Button>
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Abrir Novo Ticket
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}