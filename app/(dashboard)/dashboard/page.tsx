'use client'

import { useAuth } from '@/hooks/useAuth'
import { usePedidos } from '@/hooks/usePedidos'
import { AdvancedMetrics } from '@/components/dashboard/AdvancedMetrics'
import { SmartSearch } from '@/components/ai/SmartSearch'
import { RealTimeMetrics } from '@/components/analytics/RealTimeMetrics'
import { SmartInventory } from '@/components/inventory/SmartInventory'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { RecentOrders } from '@/components/dashboard/RecentOrders'
import { QuickReorder } from '@/components/dashboard/QuickReorder'
import { PromotionsSection } from '@/components/dashboard/PromotionsSection'
import { 
  ShoppingCart, 
  TrendingUp, 
  Wallet, 
  CreditCard,
  Package,
  Clock,
  Brain,
  Zap,
  BarChart3
} from 'lucide-react'

export default function DashboardPage() {
  const { cliente, stats } = useAuth()
  const { reordenar } = usePedidos()

  if (!cliente || !stats) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const limiteCredito = cliente.limite_credito
  const limiteUsado = (stats.valor_total_mes / limiteCredito) * 100
  const limiteDisponivel = limiteCredito - stats.valor_total_mes

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Olá, {cliente.razao_social}! 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Bem-vindo ao seu painel de controle B2B
        </p>
      </div>

      {/* Smart Search */}
      <div className="flex justify-center">
        <SmartSearch 
          onAddToCart={(produtoId) => console.log('Adicionar ao carrinho:', produtoId)}
          placeholder="Busque produtos com IA... (ex: 'furadeira para concreto')"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Pedidos este Mês"
          value={stats.pedidos_mes}
          description="Pedidos realizados"
          icon={Package}
          trend={{
            value: 12,
            label: "vs mês anterior",
            positive: true
          }}
        />

        <StatsCard
          title="Total Comprado"
          value={stats.valor_total_mes.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}
          description="Valor total do mês"
          icon={TrendingUp}
          trend={{
            value: 8,
            label: "vs mês anterior",
            positive: true
          }}
        />

        <StatsCard
          title="Cashback Disponível"
          value={stats.cashback_disponivel.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}
          description="Pronto para usar"
          icon={Wallet}
          badge={{
            text: "Disponível",
            variant: "default"
          }}
        />

        <StatsCard
          title="Limite de Crédito"
          value={limiteDisponivel.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}
          description={`${limiteUsado.toFixed(1)}% utilizado`}
          icon={CreditCard}
          badge={{
            text: limiteUsado > 80 ? "Atenção" : "OK",
            variant: limiteUsado > 80 ? "destructive" : "default"
          }}
        />
      </div>

      {/* Real-time Metrics */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <RealTimeMetrics autoRefresh={true} refreshInterval={3000} />
      </div>

      {/* Advanced Analytics Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Brain className="h-5 w-5 text-purple-600" />
          <h2 className="text-xl font-semibold text-gray-900">Analytics Avançados</h2>
        </div>
        <AdvancedMetrics clienteId={cliente.id} periodo="30_dias" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna Principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pedidos Recentes */}
          <RecentOrders 
            pedidos={stats.pedidos_recentes}
            onReorder={reordenar}
          />

          {/* Promoções */}
          <PromotionsSection />

          {/* Smart Inventory Preview */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Zap className="h-5 w-5 text-orange-500" />
                Gestão Inteligente de Estoque
              </h3>
              <Link href="/dashboard/estoque">
                <Button variant="outline" size="sm">
                  Ver Completo
                </Button>
              </Link>
            </div>
            <SmartInventory clienteId={cliente.id} showActions={false} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pedido Rápido */}
          <QuickReorder />

          {/* Ações Rápidas */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
            <div className="space-y-3">
              <a
                href="/dashboard/catalogo"
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <ShoppingCart className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-medium">Ver Catálogo</p>
                  <p className="text-sm text-gray-500">Explorar produtos</p>
                </div>
              </a>

              <a
                href="/dashboard/pedidos"
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <Clock className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-medium">Meus Pedidos</p>
                  <p className="text-sm text-gray-500">Acompanhar status</p>
                </div>
              </a>

              <a
                href="/dashboard/carrinho"
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <ShoppingCart className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium">Meu Carrinho</p>
                  <p className="text-sm text-gray-500">Finalizar compra</p>
                </div>
              </a>

              <a
                href="/dashboard/bi"
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <BarChart3 className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="font-medium">Business Intelligence</p>
                  <p className="text-sm text-gray-500">Analytics avançados</p>
                </div>
              </a>
            </div>
          </div>

          {/* Suporte */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200 p-6">
            <h3 className="text-lg font-semibold text-orange-900 mb-2">
              Precisa de Ajuda?
            </h3>
            <p className="text-orange-700 text-sm mb-4">
              Nossa equipe está pronta para atendê-lo
            </p>
            <div className="space-y-2">
              <a
                href="tel:+5511999999999"
                className="block text-sm font-medium text-orange-800 hover:text-orange-900"
              >
                📞 (11) 99999-9999
              </a>
              <a
                href="mailto:vendas@ferramentaskennedy.com.br"
                className="block text-sm font-medium text-orange-800 hover:text-orange-900"
              >
                ✉️ vendas@ferramentaskennedy.com.br
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-medium text-orange-800 hover:text-orange-900"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}