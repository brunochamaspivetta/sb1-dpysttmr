'use client'

import { supabase } from '@/lib/supabase/client'

export interface OfflineOperation {
  id: string
  operation: 'create' | 'update' | 'delete'
  table: string
  data: any
  timestamp: Date
  synced: boolean
}

export interface PWACapabilities {
  isOnline: boolean
  isInstalled: boolean
  canInstall: boolean
  hasNotificationPermission: boolean
  hasLocationPermission: boolean
  hasCameraPermission: boolean
}

class OfflineManager {
  private operations: OfflineOperation[] = []
  private syncInProgress = false
  private capabilities: PWACapabilities = {
    isOnline: navigator.onLine,
    isInstalled: false,
    canInstall: false,
    hasNotificationPermission: false,
    hasLocationPermission: false,
    hasCameraPermission: false
  }

  constructor() {
    this.initializeOfflineSupport()
    this.checkPWACapabilities()
    this.setupEventListeners()
  }

  // Inicializar suporte offline
  private async initializeOfflineSupport() {
    try {
      // Registrar Service Worker
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.register('/sw.js')
        console.log('Service Worker registrado:', registration)

        // Configurar sincronização em background
        if ('sync' in window.ServiceWorkerRegistration.prototype) {
          await registration.sync.register('background-sync')
        }
      }

      // Carregar operações pendentes
      await this.loadPendingOperations()
    } catch (error) {
      console.error('Erro ao inicializar suporte offline:', error)
    }
  }

  // Verificar capacidades PWA
  private async checkPWACapabilities() {
    // Verificar se está instalado
    this.capabilities.isInstalled = window.matchMedia('(display-mode: standalone)').matches

    // Verificar se pode instalar
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      this.capabilities.canInstall = true
    })

    // Verificar permissões
    if ('Notification' in window) {
      this.capabilities.hasNotificationPermission = Notification.permission === 'granted'
    }

    if ('geolocation' in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' })
        this.capabilities.hasLocationPermission = permission.state === 'granted'
      } catch (error) {
        console.log('Geolocation permission check failed')
      }
    }

    if ('mediaDevices' in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: 'camera' as PermissionName })
        this.capabilities.hasCameraPermission = permission.state === 'granted'
      } catch (error) {
        console.log('Camera permission check failed')
      }
    }
  }

  // Configurar event listeners
  private setupEventListeners() {
    // Status de conexão
    window.addEventListener('online', () => {
      this.capabilities.isOnline = true
      this.syncPendingOperations()
    })

    window.addEventListener('offline', () => {
      this.capabilities.isOnline = false
    })

    // Visibilidade da página
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.capabilities.isOnline) {
        this.syncPendingOperations()
      }
    })
  }

  // Carregar operações pendentes
  private async loadPendingOperations() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('sincronizacao_offline')
        .select('*')
        .eq('usuario_id', user.id)
        .eq('sincronizado', false)
        .order('created_at', { ascending: true })

      if (error) throw error

      this.operations = (data || []).map(op => ({
        id: op.id,
        operation: op.operacao as any,
        table: op.tabela,
        data: op.dados,
        timestamp: new Date(op.timestamp_operacao),
        synced: op.sincronizado
      }))
    } catch (error) {
      console.error('Erro ao carregar operações pendentes:', error)
    }
  }

  // Adicionar operação offline
  async addOfflineOperation(
    operation: 'create' | 'update' | 'delete',
    table: string,
    data: any
  ): Promise<string> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Usuário não autenticado')

    const operationId = `offline-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    const offlineOp: OfflineOperation = {
      id: operationId,
      operation,
      table,
      data,
      timestamp: new Date(),
      synced: false
    }

    this.operations.push(offlineOp)

    // Salvar no banco local (IndexedDB via Supabase)
    try {
      await supabase
        .from('sincronizacao_offline')
        .insert({
          id: operationId,
          usuario_id: user.id,
          operacao: operation,
          tabela: table,
          dados: data,
          timestamp_operacao: offlineOp.timestamp.toISOString()
        })
    } catch (error) {
      console.error('Erro ao salvar operação offline:', error)
    }

    // Tentar sincronizar imediatamente se online
    if (this.capabilities.isOnline) {
      this.syncPendingOperations()
    }

    return operationId
  }

  // Sincronizar operações pendentes
  async syncPendingOperations(): Promise<void> {
    if (this.syncInProgress || !this.capabilities.isOnline) return

    this.syncInProgress = true

    try {
      const pendingOps = this.operations.filter(op => !op.synced)
      
      for (const op of pendingOps) {
        try {
          await this.executeSyncOperation(op)
          
          // Marcar como sincronizado
          op.synced = true
          await supabase
            .from('sincronizacao_offline')
            .update({
              sincronizado: true,
              data_sincronizacao: new Date().toISOString()
            })
            .eq('id', op.id)

        } catch (error) {
          console.error(`Erro ao sincronizar operação ${op.id}:`, error)
          
          // Incrementar tentativas
          await supabase
            .from('sincronizacao_offline')
            .update({
              tentativas: supabase.sql`tentativas + 1`,
              erro_sincronizacao: error instanceof Error ? error.message : 'Erro desconhecido'
            })
            .eq('id', op.id)
        }
      }

      // Remover operações sincronizadas
      this.operations = this.operations.filter(op => !op.synced)
    } catch (error) {
      console.error('Erro na sincronização:', error)
    } finally {
      this.syncInProgress = false
    }
  }

  // Executar operação de sincronização
  private async executeSyncOperation(operation: OfflineOperation) {
    const { operation: op, table, data } = operation

    switch (op) {
      case 'create':
        const { error: createError } = await supabase
          .from(table)
          .insert(data)
        if (createError) throw createError
        break

      case 'update':
        const { error: updateError } = await supabase
          .from(table)
          .update(data.changes)
          .eq('id', data.id)
        if (updateError) throw updateError
        break

      case 'delete':
        const { error: deleteError } = await supabase
          .from(table)
          .delete()
          .eq('id', data.id)
        if (deleteError) throw deleteError
        break
    }
  }

  // Instalar PWA
  async installPWA(): Promise<boolean> {
    try {
      const deferredPrompt = (window as any).deferredPrompt
      if (!deferredPrompt) return false

      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      
      if (outcome === 'accepted') {
        this.capabilities.isInstalled = true
        this.capabilities.canInstall = false
        return true
      }

      return false
    } catch (error) {
      console.error('Erro ao instalar PWA:', error)
      return false
    }
  }

  // Solicitar permissões
  async requestNotificationPermission(): Promise<boolean> {
    try {
      if (!('Notification' in window)) return false

      const permission = await Notification.requestPermission()
      this.capabilities.hasNotificationPermission = permission === 'granted'
      
      return permission === 'granted'
    } catch (error) {
      console.error('Erro ao solicitar permissão de notificação:', error)
      return false
    }
  }

  async requestLocationPermission(): Promise<boolean> {
    try {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          () => {
            this.capabilities.hasLocationPermission = true
            resolve(true)
          },
          () => {
            this.capabilities.hasLocationPermission = false
            resolve(false)
          }
        )
      })
    } catch (error) {
      console.error('Erro ao solicitar permissão de localização:', error)
      return false
    }
  }

  // Enviar notificação push
  async sendPushNotification(
    title: string,
    body: string,
    options: {
      icon?: string
      image?: string
      badge?: string
      data?: any
      actions?: Array<{ action: string; title: string; icon?: string }>
      requireInteraction?: boolean
    } = {}
  ): Promise<boolean> {
    try {
      if (!this.capabilities.hasNotificationPermission) {
        const granted = await this.requestNotificationPermission()
        if (!granted) return false
      }

      const registration = await navigator.serviceWorker.ready
      
      await registration.showNotification(title, {
        body,
        icon: options.icon || '/icon-192x192.png',
        badge: options.badge || '/badge-72x72.png',
        image: options.image,
        data: options.data,
        actions: options.actions,
        requireInteraction: options.requireInteraction || false,
        vibrate: [200, 100, 200]
      })

      return true
    } catch (error) {
      console.error('Erro ao enviar notificação:', error)
      return false
    }
  }

  // Obter localização
  async getCurrentLocation(): Promise<{ latitude: number; longitude: number } | null> {
    try {
      if (!this.capabilities.hasLocationPermission) {
        const granted = await this.requestLocationPermission()
        if (!granted) return null
      }

      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            })
          },
          (error) => {
            console.error('Erro ao obter localização:', error)
            resolve(null)
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutos
          }
        )
      })
    } catch (error) {
      console.error('Erro ao obter localização:', error)
      return null
    }
  }

  // Verificar conectividade
  async checkConnectivity(): Promise<{
    online: boolean
    speed: 'slow' | 'fast' | 'unknown'
    type: string
  }> {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection

    return {
      online: navigator.onLine,
      speed: connection?.effectiveType === '4g' ? 'fast' : 
             connection?.effectiveType === '3g' ? 'slow' : 'unknown',
      type: connection?.type || 'unknown'
    }
  }

  // Obter capacidades
  getCapabilities(): PWACapabilities {
    return { ...this.capabilities }
  }

  // Obter operações pendentes
  getPendingOperations(): OfflineOperation[] {
    return this.operations.filter(op => !op.synced)
  }

  // Limpar dados offline antigos
  async cleanupOldData(daysOld: number = 30): Promise<void> {
    try {
      const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000)
      
      await supabase
        .from('sincronizacao_offline')
        .delete()
        .eq('sincronizado', true)
        .lt('created_at', cutoffDate.toISOString())

      console.log(`Dados offline antigos removidos (${daysOld} dias)`)
    } catch (error) {
      console.error('Erro ao limpar dados antigos:', error)
    }
  }
}

export const offlineManager = new OfflineManager()