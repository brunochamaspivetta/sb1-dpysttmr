'use client'

import { supabase } from '@/lib/supabase/client'

export interface AnalyticsEvent {
  evento: string
  categoria?: string
  acao?: string
  label?: string
  valor?: number
  propriedades?: Record<string, any>
}

class AnalyticsService {
  private sessaoId: string
  private userId: string | null = null

  constructor() {
    this.sessaoId = this.generateSessionId()
    this.initializeSession()
  }

  private generateSessionId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  private async initializeSession() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      this.userId = user?.id || null

      // Registrar início da sessão
      await supabase
        .from('sessoes_usuario')
        .insert({
          usuario_id: this.userId,
          sessao_id: this.sessaoId,
          data_inicio: new Date().toISOString(),
          dispositivo: this.getDeviceInfo(),
          navegador: this.getBrowserInfo(),
          sistema_operacional: this.getOSInfo(),
          resolucao: `${window.screen.width}x${window.screen.height}`,
          referrer: document.referrer || null,
          utm_source: this.getURLParam('utm_source'),
          utm_medium: this.getURLParam('utm_medium'),
          utm_campaign: this.getURLParam('utm_campaign')
        })

      // Listener para fim da sessão
      window.addEventListener('beforeunload', () => {
        this.endSession()
      })

      // Atualizar sessão periodicamente
      setInterval(() => {
        this.updateSession()
      }, 30000) // A cada 30 segundos

    } catch (error) {
      console.error('Erro ao inicializar sessão:', error)
    }
  }

  private getURLParam(param: string): string | null {
    const urlParams = new URLSearchParams(window.location.search)
    return urlParams.get(param)
  }

  private getDeviceInfo(): string {
    const width = window.screen.width
    if (width < 768) return 'mobile'
    if (width < 1024) return 'tablet'
    return 'desktop'
  }

  private getBrowserInfo(): string {
    const userAgent = navigator.userAgent
    if (userAgent.includes('Chrome')) return 'Chrome'
    if (userAgent.includes('Firefox')) return 'Firefox'
    if (userAgent.includes('Safari')) return 'Safari'
    if (userAgent.includes('Edge')) return 'Edge'
    return 'Unknown'
  }

  private getOSInfo(): string {
    const userAgent = navigator.userAgent
    if (userAgent.includes('Windows')) return 'Windows'
    if (userAgent.includes('Mac')) return 'macOS'
    if (userAgent.includes('Linux')) return 'Linux'
    if (userAgent.includes('Android')) return 'Android'
    if (userAgent.includes('iOS')) return 'iOS'
    return 'Unknown'
  }

  async track(event: AnalyticsEvent) {
    try {
      await supabase
        .from('eventos_analytics')
        .insert({
          usuario_id: this.userId,
          sessao_id: this.sessaoId,
          evento: event.evento,
          categoria: event.categoria,
          acao: event.acao,
          label: event.label,
          valor: event.valor,
          propriedades: event.propriedades || {},
          url: window.location.href,
          user_agent: navigator.userAgent,
          ip_address: null // Será preenchido pelo servidor
        })

      // Também enviar para Google Analytics se configurado
      if (typeof gtag !== 'undefined') {
        gtag('event', event.evento, {
          event_category: event.categoria,
          event_label: event.label,
          value: event.valor,
          custom_map: event.propriedades
        })
      }

    } catch (error) {
      console.error('Erro ao rastrear evento:', error)
    }
  }

  // Eventos específicos do e-commerce
  async trackPageView(page: string, title?: string) {
    await this.track({
      evento: 'page_view',
      categoria: 'navigation',
      acao: 'view',
      label: page,
      propriedades: { title, timestamp: new Date().toISOString() }
    })
  }

  async trackProductView(produto: any) {
    await this.track({
      evento: 'product_view',
      categoria: 'ecommerce',
      acao: 'view',
      label: produto.nome,
      valor: produto.preco_base,
      propriedades: {
        product_id: produto.id,
        product_code: produto.codigo,
        category: produto.categoria,
        brand: produto.marca
      }
    })
  }

  async trackAddToCart(produto: any, quantidade: number) {
    await this.track({
      evento: 'add_to_cart',
      categoria: 'ecommerce',
      acao: 'add',
      label: produto.nome,
      valor: produto.preco_base * quantidade,
      propriedades: {
        product_id: produto.id,
        product_code: produto.codigo,
        quantity: quantidade,
        unit_price: produto.preco_base
      }
    })
  }

  async trackRemoveFromCart(produto: any, quantidade: number) {
    await this.track({
      evento: 'remove_from_cart',
      categoria: 'ecommerce',
      acao: 'remove',
      label: produto.nome,
      valor: produto.preco_base * quantidade,
      propriedades: {
        product_id: produto.id,
        quantity: quantidade
      }
    })
  }

  async trackPurchase(pedido: any) {
    await this.track({
      evento: 'purchase',
      categoria: 'ecommerce',
      acao: 'buy',
      label: `Pedido ${pedido.numero_pedido}`,
      valor: pedido.valor_total,
      propriedades: {
        order_id: pedido.id,
        order_number: pedido.numero_pedido,
        payment_method: pedido.forma_pagamento,
        shipping_method: pedido.forma_entrega,
        items_count: pedido.itens_pedido?.length || 0
      }
    })
  }

  async trackSearch(termo: string, resultados: number) {
    await this.track({
      evento: 'search',
      categoria: 'engagement',
      acao: 'search',
      label: termo,
      valor: resultados,
      propriedades: {
        search_term: termo,
        results_count: resultados
      }
    })
  }

  async trackLogin(method: string = 'email') {
    await this.track({
      evento: 'login',
      categoria: 'authentication',
      acao: 'login',
      label: method,
      propriedades: {
        login_method: method
      }
    })
  }

  async trackLogout() {
    await this.track({
      evento: 'logout',
      categoria: 'authentication',
      acao: 'logout'
    })
  }

  private async updateSession() {
    try {
      await supabase
        .from('sessoes_usuario')
        .update({
          data_fim: new Date().toISOString(),
          duracao_segundos: Math.floor((Date.now() - parseInt(this.sessaoId.split('-')[0])) / 1000),
          updated_at: new Date().toISOString()
        })
        .eq('sessao_id', this.sessaoId)
    } catch (error) {
      console.error('Erro ao atualizar sessão:', error)
    }
  }

  private async endSession() {
    try {
      await supabase
        .from('sessoes_usuario')
        .update({
          data_fim: new Date().toISOString(),
          duracao_segundos: Math.floor((Date.now() - parseInt(this.sessaoId.split('-')[0])) / 1000)
        })
        .eq('sessao_id', this.sessaoId)
    } catch (error) {
      console.error('Erro ao finalizar sessão:', error)
    }
  }
}

// Instância singleton
export const analytics = new AnalyticsService()

// Hook para usar analytics em componentes React
export function useAnalytics() {
  return {
    track: analytics.track.bind(analytics),
    trackPageView: analytics.trackPageView.bind(analytics),
    trackProductView: analytics.trackProductView.bind(analytics),
    trackAddToCart: analytics.trackAddToCart.bind(analytics),
    trackRemoveFromCart: analytics.trackRemoveFromCart.bind(analytics),
    trackPurchase: analytics.trackPurchase.bind(analytics),
    trackSearch: analytics.trackSearch.bind(analytics),
    trackLogin: analytics.trackLogin.bind(analytics),
    trackLogout: analytics.trackLogout.bind(analytics)
  }
}