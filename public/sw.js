// Service Worker para PWA
const CACHE_NAME = 'ferramentas-kennedy-v1'
const urlsToCache = [
  '/',
  '/dashboard',
  '/dashboard/catalogo',
  '/dashboard/carrinho',
  '/dashboard/pedidos',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
]

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache)
      })
  )
})

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName)
          }
        })
      )
    })
  )
})

// Interceptar requisições
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Retornar do cache se disponível
        if (response) {
          return response
        }
        
        // Buscar da rede
        return fetch(event.request)
      })
  )
})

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
      icon: '/icon-192x192.png',
      badge: '/badge-72x72.png',
      vibrate: [200, 100, 200],
      data: data.data
    }

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    )
  }
})

// Clique em notificação
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  
  event.waitUntil(
    clients.openWindow(event.notification.data?.url || '/')
  )
})

async function syncOfflineData() {
  try {
    const response = await fetch('/api/sync/offline', {
      method: 'POST'
    })
    
    if (response.ok) {
      console.log('Sincronização offline concluída')
    }
  } catch (error) {
    console.error('Erro na sincronização:', error)
  }
}