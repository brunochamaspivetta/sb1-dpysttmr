'use client'

import { useState, useEffect } from 'react'
import { offlineManager, PWACapabilities } from '@/lib/pwa/offlineManager'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

export function usePWA() {
  const { user } = useAuth()
  const [capabilities, setCapabilities] = useState<PWACapabilities>(offlineManager.getCapabilities())
  const [pendingOperations, setPendingOperations] = useState(offlineManager.getPendingOperations())
  const [installPrompt, setInstallPrompt] = useState<any>(null)

  useEffect(() => {
    // Listener para prompt de instalação
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e)
      setCapabilities(prev => ({ ...prev, canInstall: true }))
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    // Listener para instalação concluída
    window.addEventListener('appinstalled', () => {
      setCapabilities(prev => ({ ...prev, isInstalled: true, canInstall: false }))
      setInstallPrompt(null)
      toast.success('App instalado com sucesso!')
    })

    // Atualizar status de conexão
    const updateOnlineStatus = () => {
      setCapabilities(prev => ({ ...prev, isOnline: navigator.onLine }))
    }

    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)

    // Atualizar operações pendentes periodicamente
    const interval = setInterval(() => {
      setPendingOperations(offlineManager.getPendingOperations())
    }, 5000)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', () => {})
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
      clearInterval(interval)
    }
  }, [])

  // Instalar PWA
  const installApp = async (): Promise<boolean> => {
    try {
      if (!installPrompt) return false

      installPrompt.prompt()
      const { outcome } = await installPrompt.userChoice

      if (outcome === 'accepted') {
        setInstallPrompt(null)
        return true
      }

      return false
    } catch (error) {
      console.error('Erro ao instalar app:', error)
      toast.error('Erro ao instalar aplicativo')
      return false
    }
  }

  // Solicitar permissões
  const requestPermissions = async () => {
    const results = {
      notifications: false,
      location: false,
      camera: false
    }

    try {
      // Notificações
      results.notifications = await offlineManager.requestNotificationPermission()
      
      // Localização
      results.location = await offlineManager.requestLocationPermission()

      // Câmera (para QR codes e AR)
      if ('mediaDevices' in navigator) {
        try {
          await navigator.mediaDevices.getUserMedia({ video: true })
          results.camera = true
        } catch (error) {
          results.camera = false
        }
      }

      // Atualizar capabilities
      setCapabilities(prev => ({
        ...prev,
        hasNotificationPermission: results.notifications,
        hasLocationPermission: results.location,
        hasCameraPermission: results.camera
      }))

      return results
    } catch (error) {
      console.error('Erro ao solicitar permissões:', error)
      return results
    }
  }

  // Adicionar operação offline
  const addOfflineOperation = async (
    operation: 'create' | 'update' | 'delete',
    table: string,
    data: any
  ): Promise<string | null> => {
    try {
      const operationId = await offlineManager.addOfflineOperation(operation, table, data)
      setPendingOperations(offlineManager.getPendingOperations())
      
      if (!capabilities.isOnline) {
        toast.success('Operação salva para sincronização posterior')
      }

      return operationId
    } catch (error) {
      console.error('Erro ao adicionar operação offline:', error)
      toast.error('Erro ao salvar operação')
      return null
    }
  }

  // Sincronizar dados
  const syncData = async (): Promise<boolean> => {
    try {
      if (!capabilities.isOnline) {
        toast.error('Sem conexão com a internet')
        return false
      }

      await offlineManager.syncPendingOperations()
      setPendingOperations(offlineManager.getPendingOperations())
      
      if (pendingOperations.length > 0) {
        toast.success('Dados sincronizados com sucesso')
      }

      return true
    } catch (error) {
      console.error('Erro na sincronização:', error)
      toast.error('Erro ao sincronizar dados')
      return false
    }
  }

  // Enviar notificação
  const sendNotification = async (
    title: string,
    body: string,
    options?: {
      icon?: string
      data?: any
      actions?: Array<{ action: string; title: string }>
    }
  ): Promise<boolean> => {
    try {
      return await offlineManager.sendPushNotification(title, body, options)
    } catch (error) {
      console.error('Erro ao enviar notificação:', error)
      return false
    }
  }

  // Obter localização atual
  const getCurrentLocation = async () => {
    try {
      return await offlineManager.getCurrentLocation()
    } catch (error) {
      console.error('Erro ao obter localização:', error)
      return null
    }
  }

  // Verificar conectividade
  const checkConnectivity = async () => {
    try {
      return await offlineManager.checkConnectivity()
    } catch (error) {
      console.error('Erro ao verificar conectividade:', error)
      return { online: navigator.onLine, speed: 'unknown' as const, type: 'unknown' }
    }
  }

  // Registrar analytics PWA
  const trackPWAEvent = async (evento: string, dados: any = {}) => {
    try {
      if (!user) return

      await supabase
        .from('pwa_analytics')
        .insert({
          usuario_id: user.id,
          sessao_id: `session-${Date.now()}`,
          evento,
          plataforma: capabilities.isInstalled ? 'pwa' : 'web',
          dados_evento: dados,
          offline: !capabilities.isOnline
        })
    } catch (error) {
      console.error('Erro ao registrar evento PWA:', error)
    }
  }

  return {
    capabilities,
    pendingOperations,
    installApp,
    requestPermissions,
    addOfflineOperation,
    syncData,
    sendNotification,
    getCurrentLocation,
    checkConnectivity,
    trackPWAEvent
  }
}