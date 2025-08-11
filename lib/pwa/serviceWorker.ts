'use client'

import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching'
import { registerRoute } from 'workbox-routing'
import { StaleWhileRevalidate, CacheFirst, NetworkFirst } from 'workbox-strategies'

declare const self: ServiceWorkerGlobalScope

// Precache de recursos estáticos
precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

// Cache de imagens
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images-cache',
    plugins: [{
      cacheKeyWillBeUsed: async ({ request }) => {
        return `${request.url}?v=${Date.now()}`
      }
    }]
  })
)

// Cache de APIs
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 3,
    plugins: [{
      cacheWillUpdate: async ({ response }) => {
        return response.status === 200 ? response : null
      }
    }]
  })
)

// Cache de dados do Supabase
registerRoute(
  ({ url }) => url.hostname.includes('supabase.co'),
  new StaleWhileRevalidate({
    cacheName: 'supabase-cache',
    plugins: [{
      cacheKeyWillBeUsed: async ({ request }) => {
        const url = new URL(request.url)
        // Remover parâmetros de autenticação do cache key
        url.searchParams.delete('apikey')
        return url.toString()
      }
    }]
  })
)

// Sincronização em background
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(syncOfflineData())
  }
})

// Notificações push
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json()
    
    const options = {
      body: data.body,
      icon: data.icon || '/icon-192x192.png',
      badge: '/badge-72x72.png',
      image: data.image,
      data: data.data,
      actions: data.actions || [],
      requireInteraction: data.requireInteraction || false,
      silent: data.silent || false,
      vibrate: data.vibrate || [200, 100, 200]
    }

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    )
  }
})

// Clique em notificação
self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  if (event.action) {
    // Ação específica da notificação
    handleNotificationAction(event.action, event.notification.data)
  } else {
    // Abrir aplicação
    event.waitUntil(
      self.clients.openWindow(event.notification.data?.url || '/')
    )
  }
})

// Sincronizar dados offline
async function syncOfflineData() {
  try {
    // Buscar dados pendentes de sincronização
    const response = await fetch('/api/sync/offline-data', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (response.ok) {
      console.log('Sincronização offline concluída')
    }
  } catch (error) {
    console.error('Erro na sincronização offline:', error)
  }
}

// Processar ações de notificação
async function handleNotificationAction(action: string, data: any) {
  switch (action) {
    case 'view_order':
      await self.clients.openWindow(`/dashboard/pedidos/${data.order_id}`)
      break
    case 'add_to_cart':
      await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: data.product_id })
      })
      break
    case 'contact_support':
      await self.clients.openWindow('/dashboard/suporte')
      break
  }
}

// Estratégia de cache inteligente
class IntelligentCache {
  private static instance: IntelligentCache
  private cacheStats: Map<string, { hits: number; misses: number; lastAccess: Date }> = new Map()

  static getInstance(): IntelligentCache {
    if (!IntelligentCache.instance) {
      IntelligentCache.instance = new IntelligentCache()
    }
    return IntelligentCache.instance
  }

  async get(key: string): Promise<any> {
    try {
      const cache = await caches.open('intelligent-cache')
      const response = await cache.match(key)

      if (response) {
        this.recordHit(key)
        return await response.json()
      } else {
        this.recordMiss(key)
        return null
      }
    } catch (error) {
      console.error('Erro ao buscar cache:', error)
      return null
    }
  }

  async set(key: string, data: any, ttl: number = 3600): Promise<void> {
    try {
      const cache = await caches.open('intelligent-cache')
      const response = new Response(JSON.stringify(data), {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': `max-age=${ttl}`,
          'X-Cache-Timestamp': Date.now().toString()
        }
      })

      await cache.put(key, response)
    } catch (error) {
      console.error('Erro ao salvar cache:', error)
    }
  }

  private recordHit(key: string) {
    const stats = this.cacheStats.get(key) || { hits: 0, misses: 0, lastAccess: new Date() }
    stats.hits++
    stats.lastAccess = new Date()
    this.cacheStats.set(key, stats)
  }

  private recordMiss(key: string) {
    const stats = this.cacheStats.get(key) || { hits: 0, misses: 0, lastAccess: new Date() }
    stats.misses++
    stats.lastAccess = new Date()
    this.cacheStats.set(key, stats)
  }

  getStats(): Record<string, any> {
    const stats: Record<string, any> = {}
    this.cacheStats.forEach((value, key) => {
      stats[key] = {
        ...value,
        hitRate: value.hits / (value.hits + value.misses)
      }
    })
    return stats
  }
}

export const intelligentCache = IntelligentCache.getInstance()