'use client'

import { useState, useEffect } from 'react'
import { iotDeviceManager, IoTDevice, SensorData, IoTAlert } from '@/lib/iot/deviceManager'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

export function useIoT() {
  const { cliente } = useAuth()
  const [devices, setDevices] = useState<IoTDevice[]>([])
  const [alerts, setAlerts] = useState<IoTAlert[]>([])
  const [sensorData, setSensorData] = useState<Map<string, SensorData[]>>(new Map())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cliente) {
      loadDevices()
      loadAlerts()
      setupRealtimeListeners()
    }

    return () => {
      iotDeviceManager.disconnect()
    }
  }, [cliente])

  const loadDevices = async () => {
    if (!cliente) return

    setLoading(true)
    setError(null)

    try {
      const deviceList = await iotDeviceManager.getDevices(cliente.id)
      setDevices(deviceList)

      // Carregar dados dos sensores para cada dispositivo
      for (const device of deviceList) {
        const data = await iotDeviceManager.getSensorData(device.id)
        setSensorData(prev => new Map(prev.set(device.id, data)))
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao carregar dispositivos'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const loadAlerts = async () => {
    if (!cliente) return

    try {
      const alertList = await iotDeviceManager.getAlerts()
      setAlerts(alertList)
    } catch (err) {
      console.error('Erro ao carregar alertas:', err)
    }
  }

  const setupRealtimeListeners = () => {
    // Listener para novos alertas
    iotDeviceManager.onAlert((alert) => {
      setAlerts(prev => [alert, ...prev])
      
      // Mostrar toast para alertas importantes
      if (alert.severidade === 'critical' || alert.severidade === 'error') {
        toast.error(`🚨 ${alert.titulo}`)
      } else if (alert.severidade === 'warning') {
        toast.error(`⚠️ ${alert.titulo}`)
      }
    })

    // Listener para novos dados de sensores
    iotDeviceManager.onData((data) => {
      setSensorData(prev => {
        const deviceData = prev.get(data.dispositivo_id) || []
        const newData = [data, ...deviceData.slice(0, 99)] // Manter últimos 100 registros
        return new Map(prev.set(data.dispositivo_id, newData))
      })
    })
  }

  const resolveAlert = async (alertId: string) => {
    try {
      const success = await iotDeviceManager.resolveAlert(alertId)
      
      if (success) {
        setAlerts(prev => prev.map(alert => 
          alert.id === alertId 
            ? { ...alert, resolvido: true }
            : alert
        ))
        toast.success('Alerta resolvido')
      }
    } catch (error) {
      console.error('Erro ao resolver alerta:', error)
      toast.error('Erro ao resolver alerta')
    }
  }

  const sendDeviceCommand = async (deviceId: string, command: string, parameters: any = {}) => {
    try {
      const success = await iotDeviceManager.sendCommand(deviceId, command, parameters)
      
      if (success) {
        toast.success('Comando enviado com sucesso')
      } else {
        toast.error('Erro ao enviar comando')
      }

      return success
    } catch (error) {
      console.error('Erro ao enviar comando:', error)
      toast.error('Erro ao enviar comando')
      return false
    }
  }

  const getDeviceStatus = (deviceId: string): {
    isOnline: boolean
    batteryLevel?: number
    lastCommunication?: Date
    signalQuality?: number
  } => {
    const device = devices.find(d => d.id === deviceId)
    const recentData = sensorData.get(deviceId)?.[0]

    return {
      isOnline: device?.status === 'ativo',
      batteryLevel: device?.bateria_nivel,
      lastCommunication: device?.ultima_comunicacao ? new Date(device.ultima_comunicacao) : undefined,
      signalQuality: recentData?.qualidade_sinal
    }
  }

  const getDeviceMetrics = (deviceId: string, hours: number = 24) => {
    const data = sensorData.get(deviceId) || []
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000)
    const recentData = data.filter(d => new Date(d.timestamp_leitura) > cutoff)

    if (recentData.length === 0) {
      return {
        dataPoints: 0,
        avgValue: 0,
        minValue: 0,
        maxValue: 0,
        trend: 'stable' as const
      }
    }

    const values = recentData.map(d => d.valor)
    const avgValue = values.reduce((a, b) => a + b, 0) / values.length
    const minValue = Math.min(...values)
    const maxValue = Math.max(...values)

    // Calcular tendência simples
    const firstHalf = values.slice(0, Math.floor(values.length / 2))
    const secondHalf = values.slice(Math.floor(values.length / 2))
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length
    
    const trend = secondAvg > firstAvg * 1.05 ? 'rising' : 
                  secondAvg < firstAvg * 0.95 ? 'falling' : 'stable'

    return {
      dataPoints: recentData.length,
      avgValue,
      minValue,
      maxValue,
      trend
    }
  }

  return {
    devices,
    alerts,
    sensorData,
    loading,
    error,
    resolveAlert,
    sendDeviceCommand,
    getDeviceStatus,
    getDeviceMetrics,
    refetch: () => {
      loadDevices()
      loadAlerts()
    }
  }
}