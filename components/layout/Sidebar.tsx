'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import {
  Home,
  ShoppingCart,
  Package,
  Clock,
  CreditCard,
  User,
  Settings,
  BarChart3,
  Gift,
  Truck,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Brain,
  Radio,
  Smartphone,
  FileText,
  TrendingUp
} from 'lucide-react'
import { Shield, Briefcase, Store, Star } from 'lucide-react'

const menuItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home
  },
  {
    title: 'BI & Analytics',
    href: '/dashboard/bi',
    icon: BarChart3
  },
  {
    title: 'Marketing',
    href: '/dashboard/marketing',
    icon: MessageCircle
  },
  {
    title: 'Catálogo',
    href: '/dashboard/catalogo',
    icon: Package
  },
  {
    title: 'Carrinho',
    href: '/dashboard/carrinho',
    icon: ShoppingCart
  },
  {
    title: 'Pedidos',
    href: '/dashboard/pedidos',
    icon: Clock
  },
  {
    title: 'Financeiro',
    href: '/dashboard/financeiro',
    icon: CreditCard
  },
  {
    title: 'Promoções',
    href: '/dashboard/promocoes',
    icon: Gift
  },
  {
    title: 'Rastreamento',
    href: '/dashboard/rastreamento',
    icon: Truck
  },
  {
    title: 'Fidelidade',
    href: '/dashboard/fidelidade',
    icon: Star
  },
  {
    title: 'IA & Inovação',
    href: '/dashboard/ia',
    icon: Brain
  },
  {
    title: 'IoT & Sensores',
    href: '/dashboard/iot',
    icon: Radio
  },
  {
    title: 'PWA & Mobile',
    href: '/dashboard/pwa',
    icon: Smartphone
  },
  {
    title: 'Predições IA',
    href: '/dashboard/predicoes',
    icon: TrendingUp
  },
  {
    title: 'Blockchain',
    href: '/dashboard/blockchain',
    icon: Shield
  },
  {
    title: 'Representante',
    href: '/dashboard/representante',
    icon: Briefcase
  },
  {
    title: 'Varejista',
    href: '/dashboard/varejista',
    icon: Store
  },
  {
    title: 'Analytics Avançados',
    href: '/dashboard/advanced-analytics',
    icon: Brain
  },
  {
    title: 'Suporte',
    href: '/dashboard/suporte',
    icon: MessageCircle
  },
  {
    title: 'Relatórios',
    href: '/dashboard/relatorios',
    icon: FileText
  },
  {
    title: 'Sistema',
    href: '/dashboard/sistema',
    icon: Settings
  },
  {
    title: 'Perfil',
    href: '/dashboard/perfil',
    icon: User
  },
  {
    title: 'Configurações',
    href: '/dashboard/configuracoes',
    icon: Settings
  }
]

export function Sidebar() {
  const pathname = usePathname()
  const { cliente } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Sidebar Desktop */}
      <div className={cn(
        "hidden lg:fixed lg:inset-y-0 lg:flex lg:flex-col lg:bg-white lg:border-r lg:border-gray-200 lg:pt-16 transition-all duration-300",
        collapsed ? "lg:w-16" : "lg:w-64"
      )}>
        {/* Toggle Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:shadow-md transition-shadow"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-600" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          )}
        </button>

        {/* User Info */}
        {!collapsed && cliente && (
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <span className="text-sm font-medium text-orange-600">
                    {cliente.razao_social.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="ml-3 min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {cliente.razao_social}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {cliente.cnpj}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-orange-100 text-orange-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  collapsed ? "justify-center" : ""
                )}
                title={collapsed ? item.title : undefined}
              >
                <Icon
                  className={cn(
                    "flex-shrink-0 h-5 w-5",
                    isActive ? "text-orange-500" : "text-gray-400 group-hover:text-gray-500",
                    collapsed ? "" : "mr-3"
                  )}
                />
                {!collapsed && item.title}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="px-4 py-4 border-t border-gray-200">
            <div className="text-xs text-gray-500">
              <p>Ferramentas Kennedy B2B</p>
              <p>Versão 1.0.0</p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sidebar Overlay */}
      <div className="lg:hidden">
        {/* Implementar sidebar mobile se necessário */}
      </div>
    </>
  )
}