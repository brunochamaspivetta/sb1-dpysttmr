'use client'

import { supabase } from '@/lib/supabase/client'
import mqtt from 'mqtt'

export interface IoTDevice {
  id: string
  codigo_dispositivo: string
  nome: string
  tipo: string
  status: 'ativo' | 'inativo' | 'manutencao' | 'erro'
  localizacao?: string
  bateria_nivel?: number
  ultima_comunicacao?: string
  configuracao: Record<string, any>
}

export interface SensorData {
  dispositivo_id: string
  tipo_sensor: string
  valor: number
  unidade: string
  timestamp_leitura: string
  qualidade_sinal?: number
}

export interface IoTAlert {
  id: string
  dispositivo_id: string
  tipo_alerta: string
  severidade: 'info' | 'warning' | 'error' | 'critical'
  titulo: string
  descricao?: string
  ativo: boolean
  resolvido: boolean
}

class IoTDeviceManager {
  private mqttClient: any = null
  private devices: Map<string, IoTDevice> = new Map()
  private alertCallbacks: Array<(alert: IoTAlert) => void> = []
  private dataCallbacks: Array<(data: SensorData) => void> = []

  constructor() {
    this.initializeMQTT()
    this.setupRealtimeSubscriptions()
  }

  // Inicializar conexão MQTT
  private async initializeMQTT() {
    try {
      // Usar broker MQTT mais confiável ou desabilitar se não configurado
      const brokerUrl = process.env.NEXT_PUBLIC_MQTT_BROKER
      
      if (!brokerUrl) {
        console.log('MQTT broker não configurado, funcionalidade IoT desabilitada')
        return
      }

      this.mqttClient = mqtt.connect(brokerUrl, {
        clientId: `web-client-${Math.random().toString(36).substr(2, 9)}`,
        clean: true,
        reconnectPeriod: 5000,
        connectTimeout: 10 * 1000,
        keepalive: 60
      })

      this.mqttClient.on('connect', () => {
        console.log('MQTT conectado')
        this.subscribeToTopics()
      })

      this.mqttClient.on('message', (topic: string, message: Buffer) => {
        this.handleMQTTMessage(topic, message.toString())
      })

      this.mqttClient.on('error', (error: Error) => {
        console.error('Erro MQTT:', error)
      })
    } catch (error) {
      console.error('Erro ao inicializar MQTT:', error)
    }
  }

  // Configurar subscriptions em tempo real
  private setupRealtimeSubscriptions() {
    // Dispositivos
    supabase
      .channel('iot-devices')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'dispositivos_iot'
      }, (payload) => {
        this.handleDeviceChange(payload)
      })
      .subscribe()

    // Alertas
    supabase
      .channel('iot-alerts')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'alertas_iot'
      }, (payload) => {
        this.handleNewAlert(payload.new as IoTAlert)
      })
      .subscribe()
  }

  // Subscrever tópicos MQTT
  private subscribeToTopics() {
    if (!this.mqttClient) return

    const topics = [
      'ferramentas-kennedy/+/sensor/+',
      'ferramentas-kennedy/+/status',
      'ferramentas-kennedy/+/alert'
    ]

    topics.forEach(topic => {
      this.mqttClient.subscribe(topic, (error: Error) => {
        if (error) {
          console.error(`Erro ao subscrever ${topic}:`, error)
        } else {
          console.log(`Subscrito ao tópico: ${topic}`)
        }
      })
    })
  }

  // Processar mensagens MQTT
  private handleMQTTMessage(topic: string, message: string) {
    try {
      const data = JSON.parse(message)
      const topicParts = topic.split('/')

      if (topicParts.length >= 4) {
        const deviceId = topicParts[1]
        const messageType = topicParts[2]

        switch (messageType) {
          case 'sensor':
            this.processSensorData(deviceId, data)
            break
          case 'status':
            this.processStatusUpdate(deviceId, data)
            break
          case 'alert':
            this.processAlert(deviceId, data)
            break
        }
      }
    } catch (error) {
      console.error('Erro ao processar mensagem MQTT:', error)
    }
  }

  // Processar dados do sensor
  private async processSensorData(deviceId: string, data: any) {
    try {
      const sensorData: SensorData = {
        dispositivo_id: deviceId,
        tipo_sensor: data.type,
        valor: data.value,
        unidade: data.unit,
        timestamp_leitura: data.timestamp || new Date().toISOString(),
        qualidade_sinal: data.signal_quality
      }

      // Salvar no banco
      await supabase
        .from('sensores_dados')
        .insert(sensorData)

      // Verificar alertas
      await this.checkAlerts(deviceId, sensorData)

      // Notificar callbacks
      this.dataCallbacks.forEach(callback => callback(sensorData))
    } catch (error) {
      console.error('Erro ao processar dados do sensor:', error)
    }
  }

  // Processar atualização de status
  private async processStatusUpdate(deviceId: string, data: any) {
    try {
      await supabase
        .from('dispositivos_iot')
        .update({
          status: data.status,
          bateria_nivel: data.battery_level,
          ultima_comunicacao: new Date().toISOString()
        })
        .eq('codigo_dispositivo', deviceId)
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
    }
  }

  // Processar alerta
  private async processAlert(deviceId: string, data: any) {
    try {
      const alert: Partial<IoTAlert> = {
        dispositivo_id: deviceId,
        tipo_alerta: data.type,
        severidade: data.severity,
        titulo: data.title,
        descricao: data.description,
        valor_trigger: data.trigger_value,
        dados_contexto: data.context || {}
      }

      const { data: alertData, error } = await supabase
        .from('alertas_iot')
        .insert(alert)
        .select()
        .single()

      if (error) throw error

      this.handleNewAlert(alertData as IoTAlert)
    } catch (error) {
      console.error('Erro ao processar alerta:', error)
    }
  }

  // Verificar condições de alerta
  private async checkAlerts(deviceId: string, sensorData: SensorData) {
    try {
      // Buscar configurações de alerta do dispositivo
      const { data: device } = await supabase
        .from('dispositivos_iot')
        .select('alertas_configurados')
        .eq('id', deviceId)
        .single()

      if (!device?.alertas_configurados) return

      const alertConfigs = device.alertas_configurados as any[]

      for (const config of alertConfigs) {
        if (config.tipo_sensor === sensorData.tipo_sensor) {
          const shouldAlert = this.evaluateAlertCondition(sensorData.valor, config)
          
          if (shouldAlert) {
            await this.createAlert(deviceId, config, sensorData)
          }
        }
      }
    } catch (error) {
      console.error('Erro ao verificar alertas:', error)
    }
  }

  // Avaliar condição de alerta
  private evaluateAlertCondition(valor: number, config: any): boolean {
    switch (config.operador) {
      case '>':
        return valor > config.valor_limite
      case '<':
        return valor < config.valor_limite
      case '>=':
        return valor >= config.valor_limite
      case '<=':
        return valor <= config.valor_limite
      case '==':
        return valor === config.valor_limite
      case '!=':
        return valor !== config.valor_limite
      default:
        return false
    }
  }

  // Criar alerta
  private async createAlert(deviceId: string, config: any, sensorData: SensorData) {
    try {
      const alert = {
        dispositivo_id: deviceId,
        tipo_alerta: config.tipo_alerta,
        severidade: config.severidade,
        titulo: config.titulo,
        descricao: config.descricao?.replace('{valor}', sensorData.valor.toString()),
        valor_trigger: sensorData.valor,
        condicao_trigger: `${sensorData.tipo_sensor} ${config.operador} ${config.valor_limite}`,
        dados_contexto: {
          sensor_data: sensorData,
          config: config
        }
      }

      await supabase
        .from('alertas_iot')
        .insert(alert)
    } catch (error) {
      console.error('Erro ao criar alerta:', error)
    }
  }

  // Gerenciar mudanças de dispositivo
  private handleDeviceChange(payload: any) {
    const device = payload.new as IoTDevice
    this.devices.set(device.id, device)
  }

  // Gerenciar novos alertas
  private handleNewAlert(alert: IoTAlert) {
    this.alertCallbacks.forEach(callback => callback(alert))
    
    // Enviar notificação push se crítico
    if (alert.severidade === 'critical') {
      this.sendCriticalAlert(alert)
    }
  }

  // Enviar alerta crítico
  private async sendCriticalAlert(alert: IoTAlert) {
    try {
      // Buscar usuários para notificar
      const { data: device } = await supabase
        .from('dispositivos_iot')
        .select('cliente_id, clientes(usuario_id)')
        .eq('id', alert.dispositivo_id)
        .single()

      if (device?.clientes?.usuario_id) {
        await supabase
          .from('notificacoes_push')
          .insert({
            usuario_id: device.clientes.usuario_id,
            titulo: `🚨 ${alert.titulo}`,
            corpo: alert.descricao || 'Alerta crítico detectado',
            dados_personalizados: {
              tipo: 'iot_alert',
              alert_id: alert.id,
              device_id: alert.dispositivo_id
            }
          })
      }
    } catch (error) {
      console.error('Erro ao enviar alerta crítico:', error)
    }
  }

  // Métodos públicos
  async getDevices(clienteId?: string): Promise<IoTDevice[]> {
    try {
      let query = supabase
        .from('dispositivos_iot')
        .select('*')
        .order('nome')

      if (clienteId) {
        query = query.eq('cliente_id', clienteId)
      }

      const { data, error } = await query

      if (error) throw error

      return data || []
    } catch (error) {
      console.error('Erro ao buscar dispositivos:', error)
      return []
    }
  }

  async getSensorData(
    deviceId: string, 
    startDate?: Date, 
    endDate?: Date
  ): Promise<SensorData[]> {
    try {
      let query = supabase
        .from('sensores_dados')
        .select('*')
        .eq('dispositivo_id', deviceId)
        .order('timestamp_leitura', { ascending: false })

      if (startDate) {
        query = query.gte('timestamp_leitura', startDate.toISOString())
      }

      if (endDate) {
        query = query.lte('timestamp_leitura', endDate.toISOString())
      }

      const { data, error } = await query.limit(1000)

      if (error) throw error

      return data || []
    } catch (error) {
      console.error('Erro ao buscar dados do sensor:', error)
      return []
    }
  }

  async getAlerts(deviceId?: string, onlyActive: boolean = true): Promise<IoTAlert[]> {
    try {
      let query = supabase
        .from('alertas_iot')
        .select('*')
        .order('created_at', { ascending: false })

      if (deviceId) {
        query = query.eq('dispositivo_id', deviceId)
      }

      if (onlyActive) {
        query = query.eq('ativo', true).eq('resolvido', false)
      }

      const { data, error } = await query

      if (error) throw error

      return data || []
    } catch (error) {
      console.error('Erro ao buscar alertas:', error)
      return []
    }
  }

  async resolveAlert(alertId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('alertas_iot')
        .update({
          resolvido: true,
          data_resolucao: new Date().toISOString()
        })
        .eq('id', alertId)

      return !error
    } catch (error) {
      console.error('Erro ao resolver alerta:', error)
      return false
    }
  }

  async sendCommand(deviceId: string, command: string, parameters: any = {}) {
    try {
      if (!this.mqttClient) {
        throw new Error('Cliente MQTT não conectado')
      }

      const topic = `ferramentas-kennedy/${deviceId}/command`
      const message = JSON.stringify({
        command,
        parameters,
        timestamp: new Date().toISOString()
      })

      this.mqttClient.publish(topic, message)
      return true
    } catch (error) {
      console.error('Erro ao enviar comando:', error)
      return false
    }
  }

  // Callbacks para eventos
  onAlert(callback: (alert: IoTAlert) => void) {
    this.alertCallbacks.push(callback)
  }

  onData(callback: (data: SensorData) => void) {
    this.dataCallbacks.push(callback)
  }

  // Limpar recursos
  disconnect() {
    if (this.mqttClient) {
      this.mqttClient.end()
    }
  }
}

export const iotDeviceManager = new IoTDeviceManager()