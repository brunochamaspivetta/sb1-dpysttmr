'use client'

import { useState } from 'react'
import { ChatBot } from '@/components/ai/ChatBot'
import { ProductRecommendations } from '@/components/ai/ProductRecommendations'
import { ARViewer } from '@/components/ar/ARViewer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  MessageCircle, 
  Sparkles, 
  Camera, 
  Mic,
  Eye,
  Zap,
  TrendingUp,
  Shield,
  Smartphone
} from 'lucide-react'

export default function IAPage() {
  const [chatBotOpen, setChatBotOpen] = useState(false)
  const [arViewerOpen, setArViewerOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  const aiFeatures = [
    {
      icon: MessageCircle,
      title: 'Chatbot Inteligente',
      description: 'Assistente virtual com GPT-4 para atendimento 24/7',
      status: 'Ativo',
      color: 'bg-blue-100 text-blue-800',
      action: () => setChatBotOpen(true)
    },
    {
      icon: Sparkles,
      title: 'Recomendações ML',
      description: 'Sugestões personalizadas baseadas em machine learning',
      status: 'Ativo',
      color: 'bg-green-100 text-green-800',
      action: () => {}
    },
    {
      icon: Camera,
      title: 'Realidade Aumentada',
      description: 'Visualização 3D de produtos em tempo real',
      status: 'Beta',
      color: 'bg-purple-100 text-purple-800',
      action: () => setArViewerOpen(true)
    },
    {
      icon: Mic,
      title: 'Comandos de Voz',
      description: 'Controle por voz com reconhecimento avançado',
      status: 'Ativo',
      color: 'bg-orange-100 text-orange-800',
      action: () => setChatBotOpen(true)
    },
    {
      icon: Eye,
      title: 'Análise Preditiva',
      description: 'Previsões de vendas e comportamento do cliente',
      status: 'Ativo',
      color: 'bg-indigo-100 text-indigo-800',
      action: () => {}
    },
    {
      icon: Shield,
      title: 'Blockchain',
      description: 'Autenticidade e rastreabilidade via blockchain',
      status: 'Beta',
      color: 'bg-yellow-100 text-yellow-800',
      action: () => {}
    }
  ]

  const metrics = [
    {
      title: 'Interações IA',
      value: '2,847',
      change: '+23%',
      positive: true
    },
    {
      title: 'Taxa de Conversão AR',
      value: '34.2%',
      change: '+12%',
      positive: true
    },
    {
      title: 'Satisfação Chatbot',
      value: '4.8/5',
      change: '+0.3',
      positive: true
    },
    {
      title: 'Comandos de Voz',
      value: '1,234',
      change: '+45%',
      positive: true
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Brain className="h-6 w-6 text-purple-600" />
          Inteligência Artificial & Inovação
        </h1>
        <p className="text-gray-600 mt-1">
          Tecnologias de ponta para uma experiência B2B revolucionária
        </p>
      </div>

      {/* Métricas de IA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                </div>
                <div className={`text-sm font-medium ${
                  metric.positive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Funcionalidades de IA */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Funcionalidades Inteligentes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon
              
              return (
                <div
                  key={index}
                  className="group p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer"
                  onClick={feature.action}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                      <Icon className="h-6 w-6 text-gray-600" />
                    </div>
                    <Badge className={feature.color}>
                      {feature.status}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    {feature.description}
                  </p>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    Experimentar
                  </Button>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recomendações Inteligentes */}
      <ProductRecommendations
        title="Recomendações Baseadas em IA"
        context={{
          pagina_atual: '/dashboard/ia'
        }}
        limit={6}
      />

      {/* Demonstração de Tecnologias */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Análise Preditiva */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Análise Preditiva
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium">Previsão de Vendas (30 dias)</span>
                <span className="text-lg font-bold text-green-600">R$ 847.2K</span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium">Produtos em Alta</span>
                <span className="text-lg font-bold text-blue-600">23 itens</span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                <span className="text-sm font-medium">Clientes em Risco</span>
                <span className="text-lg font-bold text-orange-600">12 clientes</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tecnologias Emergentes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-purple-500" />
              Tecnologias Emergentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Camera className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium">Realidade Aumentada</span>
                </div>
                <Badge className="bg-purple-100 text-purple-800">34% conversão</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Shield className="h-4 w-4 text-yellow-600" />
                  </div>
                  <span className="text-sm font-medium">Blockchain</span>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">100% seguro</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Mic className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium">Comandos de Voz</span>
                </div>
                <Badge className="bg-blue-100 text-blue-800">95% precisão</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chatbot */}
      <ChatBot 
        isOpen={chatBotOpen} 
        onToggle={() => setChatBotOpen(!chatBotOpen)} 
      />

      {/* AR Viewer Modal */}
      {arViewerOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full">
            <ARViewer
              produtoId="produto-demo"
              produtoNome="Furadeira Profissional"
              onClose={() => setArViewerOpen(false)}
              onConversion={() => {
                setArViewerOpen(false)
                // Redirecionar para produto ou carrinho
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}