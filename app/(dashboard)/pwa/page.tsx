'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Smartphone, Download, Wifi, WifiOff, Bell, MapPin, Camera, RefreshCw as Sync, CheckCircle, XCircle, Clock, Zap } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function PWAPage() {
  const [capabilities] = useState({
    isOnline: navigator.onLine,
    isInstalled: window.matchMedia('(display-mode: standalone)').matches,
    canInstall: false,
    hasNotificationPermission: Notification.permission === 'granted',
    hasLocationPermission: false,
    hasCameraPermission: false
  })
  
  const [pendingOperations] = useState([
    { id: '1', operation: 'create', table: 'pedidos', timestamp: new Date() },
    { id: '2', operation: 'update', table: 'clientes', timestamp: new Date() }
  ])
  
  const [connectivity] = useState({
    online: true,
    speed: 'fast',
    type: '4g'
  })
  
  const [location, setLocation] = useState<any>(null)
  const [syncProgress, setSyncProgress] = useState(0)

  const handleInstallApp = async () => {
    console.log('📱 Mock: App installation triggered')
  }

  const handleRequestPermissions = async () => {
    console.log('🔐 Mock: Permissions requested')
  }

  const handleSyncData = async () => {
    setSyncProgress(0)
    const interval = setInterval(() => {
      setSyncProgress(prev => Math.min(prev + 20, 90))
    }, 200)

    setTimeout(() => {
      clearInterval(interval)
      setSyncProgress(100)
      setTimeout(() => setSyncProgress(0), 2000)
    }, 1000)
  }

  const handleTestNotification = async () => {
    if (Notification.permission === 'granted') {
      new Notification('Teste de Notificação', {
        body: 'Esta é uma notificação de teste do sistema PWA',
        icon: '/icon-192x192.png'
      })
    } else {
      console.log('🔔 Mock: Notification would be sent')
    }
  }

  const handleGetLocation = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        },
        () => {
          setLocation({
            latitude: -23.5505,
            longitude: -46.6333
          })
        }
      )
    } else {
      setLocation({
        latitude: -23.5505,
        longitude: -46.6333
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Smartphone className="h-6 w-6 text-purple-600" />
          Progressive Web App (PWA)
        </h1>
        <p className="text-gray-600 mt-1">
          Funcionalidades nativas e experiência mobile otimizada
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Status da Conexão</p>
                <p className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  {capabilities.isOnline ? (
                    <>
                      <Wifi className="h-5 w-5 text-green-500" />
                      Online
                    </>
                  ) : (
                    <>
                      <WifiOff className="h-5 w-5 text-red-500" />
                      Offline
                    </>
                  )}
                </p>
              </div>
              <Badge variant={capabilities.isOnline ? 'default' : 'destructive'}>
                {connectivity?.speed || 'unknown'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">App Instalado</p>
                <p className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  {capabilities.isInstalled ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Sim
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-gray-400" />
                      Não
                    </>
                  )}
                </p>
              </div>
              {capabilities.canInstall && (
                <Button size="sm" onClick={handleInstallApp}>
                  <Download className="h-4 w-4 mr-1" />
                  Instalar
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Operações Pendentes</p>
                <p className="text-lg font-bold text-gray-900">
                  {pendingOperations.length}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {syncProgress > 0 && (
                  <div className="w-8 h-8">
                    <Progress value={syncProgress} className="h-2" />
                  </div>
                )}
                <Button size="sm" onClick={handleSyncData} disabled={!capabilities.isOnline}>
                  <Sync className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Permissões</p>
                <p className="text-lg font-bold text-gray-900">
                  {[
                    capabilities.hasNotificationPermission,
                    capabilities.hasLocationPermission,
                    capabilities.hasCameraPermission
                  ].filter(Boolean).length}/3
                </p>
              </div>
              <Button size="sm" onClick={handleRequestPermissions}>
                <Zap className="h-4 w-4 mr-1" />
                Configurar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Funcionalidades PWA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Permissões e Capacidades */}
        <Card>
          <CardHeader>
            <CardTitle>Permissões e Capacidades</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Bell className={`h-5 w-5 ${capabilities.hasNotificationPermission ? 'text-green-500' : 'text-gray-400'}`} />
                <span>Notificações Push</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={capabilities.hasNotificationPermission ? 'default' : 'secondary'}>
                  {capabilities.hasNotificationPermission ? 'Ativa' : 'Inativa'}
                </Badge>
                <Button size="sm" onClick={handleTestNotification}>
                  Testar
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <MapPin className={`h-5 w-5 ${capabilities.hasLocationPermission ? 'text-green-500' : 'text-gray-400'}`} />
                <span>Localização</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={capabilities.hasLocationPermission ? 'default' : 'secondary'}>
                  {capabilities.hasLocationPermission ? 'Ativa' : 'Inativa'}
                </Badge>
                <Button size="sm" onClick={handleGetLocation}>
                  {location ? 'Atualizar' : 'Obter'}
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Camera className={`h-5 w-5 ${capabilities.hasCameraPermission ? 'text-green-500' : 'text-gray-400'}`} />
                <span>Câmera</span>
              </div>
              <Badge variant={capabilities.hasCameraPermission ? 'default' : 'secondary'}>
                {capabilities.hasCameraPermission ? 'Ativa' : 'Inativa'}
              </Badge>
            </div>

            {location && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-800">Localização Atual:</p>
                <p className="text-sm text-green-700">
                  Lat: {location.latitude.toFixed(6)}, Lng: {location.longitude.toFixed(6)}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sincronização Offline */}
        <Card>
          <CardHeader>
            <CardTitle>Sincronização Offline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div>
                <p className="font-medium text-blue-900">Status da Sincronização</p>
                <p className="text-sm text-blue-700">
                  {pendingOperations.length === 0 
                    ? 'Todos os dados sincronizados' 
                    : `${pendingOperations.length} operações pendentes`
                  }
                </p>
              </div>
              <Button 
                onClick={handleSyncData}
                disabled={!capabilities.isOnline || pendingOperations.length === 0}
                size="sm"
              >
                <Sync className="h-4 w-4 mr-1" />
                Sincronizar
              </Button>
            </div>

            {syncProgress > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sincronizando...</span>
                  <span>{syncProgress}%</span>
                </div>
                <Progress value={syncProgress} />
              </div>
            )}

            {pendingOperations.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Operações Pendentes:</h4>
                {pendingOperations.slice(0, 5).map((op) => (
                  <div key={op.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div>
                      <p className="text-sm font-medium">{op.operation} em {op.table}</p>
                      <p className="text-xs text-gray-500">
                        {format(op.timestamp, 'dd/MM HH:mm', { locale: ptBR })}
                      </p>
                    </div>
                    <Clock className="h-4 w-4 text-gray-400" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Testes de Funcionalidades */}
      <Card>
        <CardHeader>
          <CardTitle>Testar Funcionalidades PWA</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={handleTestNotification}
              disabled={!capabilities.hasNotificationPermission}
              className="h-20 flex flex-col items-center justify-center"
            >
              <Bell className="h-6 w-6 mb-2" />
              Testar Notificação
            </Button>

            <Button 
              onClick={handleGetLocation}
              disabled={!capabilities.hasLocationPermission}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center"
            >
              <MapPin className="h-6 w-6 mb-2" />
              Obter Localização
            </Button>

            <Button 
              onClick={handleSyncData}
              disabled={!capabilities.isOnline}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center"
            >
              <Sync className="h-6 w-6 mb-2" />
              Sincronizar Dados
            </Button>

            <Button 
              disabled={!capabilities.hasCameraPermission}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center"
            >
              <Camera className="h-6 w-6 mb-2" />
              Testar Câmera
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Informações Técnicas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Informações de Conectividade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Status:</span>
                <Badge variant={connectivity.online ? 'default' : 'destructive'}>
                  {connectivity.online ? 'Online' : 'Offline'}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span>Velocidade:</span>
                <Badge variant="outline">{connectivity.speed}</Badge>
              </div>
              <div className="flex justify-between">
                <span>Tipo de Conexão:</span>
                <Badge variant="outline">{connectivity.type}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Capacidades do Dispositivo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Service Worker:</span>
                <Badge variant={'serviceWorker' in navigator ? 'default' : 'destructive'}>
                  {'serviceWorker' in navigator ? 'Suportado' : 'Não Suportado'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Push Notifications:</span>
                <Badge variant={'PushManager' in window ? 'default' : 'destructive'}>
                  {'PushManager' in window ? 'Suportado' : 'Não Suportado'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Background Sync:</span>
                <Badge variant={'serviceWorker' in navigator ? 'default' : 'destructive'}>
                  {'serviceWorker' in navigator ? 'Suportado' : 'Não Suportado'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Geolocation:</span>
                <Badge variant={'geolocation' in navigator ? 'default' : 'destructive'}>
                  {'geolocation' in navigator ? 'Suportado' : 'Não Suportado'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Camera:</span>
                <Badge variant={'mediaDevices' in navigator ? 'default' : 'destructive'}>
                  {'mediaDevices' in navigator ? 'Suportado' : 'Não Suportado'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Guia de Instalação */}
      {!capabilities.isInstalled && (
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-900">Instalar Aplicativo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-purple-800">
                Instale nosso aplicativo para uma experiência ainda melhor:
              </p>
              
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Acesso rápido sem abrir o navegador</li>
                <li>• Funciona offline com sincronização automática</li>
                <li>• Notificações push em tempo real</li>
                <li>• Interface otimizada para mobile</li>
                <li>• Menor consumo de bateria</li>
              </ul>

              {capabilities.canInstall ? (
                <Button onClick={handleInstallApp} className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Instalar Aplicativo
                </Button>
              ) : (
                <div className="text-sm text-purple-600">
                  Para instalar, use o menu do navegador ou procure por "Adicionar à tela inicial"
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}