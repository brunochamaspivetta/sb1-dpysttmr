'use client'

import { useState } from 'react'
import { useIoT } from '@/hooks/useIoT'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Wifi, 
  WifiOff, 
  Battery, 
  Thermometer, 
  Droplets,
  Activity,
  AlertTriangle,
  CheckCircle,
  Radio,
  MapPin,
  Settings,
  Power,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function IoTPage() {
  const [devices] = useState([
    {
      id: '1',
      nome: 'Sensor Temperatura Estoque',
      tipo: 'sensor_temperatura',
      status: 'ativo',
      localizacao: 'Estoque Principal - Setor A',
      bateria_nivel: 87,
      ultima_comunicacao: new Date().toISOString(),
      valor_atual: 22.5,
      unidade: '°C'
    },
    {
      id: '2', 
      nome: 'Monitor Umidade Depósito',
      tipo: 'sensor_umidade',
      status: 'ativo',
      localizacao: 'Depósito - Setor B',
      bateria_nivel: 92,
      ultima_comunicacao: new Date().toISOString(),
      valor_atual: 45,
      unidade: '%'
    },
    {
      id: '3',
      nome: 'Detector Movimento Portão',
      tipo: 'sensor_movimento',
      status: 'ativo',
      localizacao: 'Entrada Principal',
      bateria_nivel: 78,
      ultima_comunicacao: new Date().toISOString(),
      valor_atual: 1,
      unidade: 'ativo'
    }
  ])

  const [alerts] = useState([
    {
      id: '1',
      dispositivo_id: '1',
      tipo_alerta: 'temperatura_alta',
      severidade: 'warning',
      titulo: 'Temperatura acima do normal',
      descricao: 'Sensor detectou 28°C no estoque',
      resolvido: false,
      created_at: new Date().toISOString()
    }
  ])

  const [activeTab, setActiveTab] = useState<'devices' | 'sensors' | 'alerts'>('devices')
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ativo':
        return <Wifi className="h-4 w-4 text-green-500" />
      case 'inativo':
        return <WifiOff className="h-4 w-4 text-gray-400" />
      case 'erro':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Radio className="h-4 w-4 text-yellow-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativo':
        return 'bg-green-100 text-green-800'
      case 'inativo':
        return 'bg-gray-100 text-gray-800'
      case 'erro':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800'
      case 'error':
        return 'bg-red-100 text-red-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'sensor_temperatura':
        return <Thermometer className="h-4 w-4" />
      case 'sensor_umidade':
        return <Droplets className="h-4 w-4" />
      case 'sensor_movimento':
        return <Activity className="h-4 w-4" />
      default:
        return <Radio className="h-4 w-4" />
    }
  }

  const mockSensorData = Array.from({ length: 20 }, (_, i) => ({
    time: format(new Date(Date.now() - (19 - i) * 60000), 'HH:mm', { locale: ptBR }),
    value: 20 + Math.random() * 10,
    quality: 90 + Math.random() * 10
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Radio className="h-6 w-6 text-blue-600" />
            Internet das Coisas (IoT)
          </h1>
          <p className="text-gray-600 mt-1">
            Monitoramento inteligente de dispositivos e sensores
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="default">
            Online
          </Badge>
          
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configurar
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Dispositivos Ativos</p>
                <p className="text-2xl font-bold text-gray-900">
                  {devices.filter(d => d.status === 'ativo').length}
                </p>
              </div>
              <Wifi className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Alertas Ativos</p>
                <p className="text-2xl font-bold text-gray-900">
                  {alerts.filter(a => !a.resolvido).length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Dados Coletados</p>
                <p className="text-2xl font-bold text-gray-900">1,247</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Bateria Média</p>
                <p className="text-2xl font-bold text-gray-900">85%</p>
              </div>
              <Battery className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'devices', label: 'Dispositivos', icon: Radio },
            { id: 'sensors', label: 'Sensores', icon: Activity },
            { id: 'alerts', label: 'Alertas', icon: AlertTriangle }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* Dispositivos */}
        {activeTab === 'devices' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {devices.map((device) => (
              <Card key={device.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{device.nome}</CardTitle>
                    <Badge className={getStatusColor(device.status)}>
                      {getStatusIcon(device.status)}
                      <span className="ml-1 capitalize">{device.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Tipo:</span>
                      <p className="font-medium capitalize">{device.tipo.replace('_', ' ')}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Localização:</span>
                      <p className="font-medium">{device.localizacao}</p>
                    </div>
                  </div>

                  {/* Valor Atual */}
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">
                      {device.valor_atual} {device.unidade}
                    </p>
                    <p className="text-sm text-blue-700">Valor Atual</p>
                  </div>

                  {/* Bateria */}
                  <div className="flex items-center gap-2">
                    <Battery className={`h-4 w-4 ${
                      device.bateria_nivel > 50 ? 'text-green-500' : 
                      device.bateria_nivel > 20 ? 'text-yellow-500' : 'text-red-500'
                    }`} />
                    <div className="flex-1">
                      <div className="flex justify-between text-sm">
                        <span>Bateria</span>
                        <span>{device.bateria_nivel}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full ${
                            device.bateria_nivel > 50 ? 'bg-green-500' : 
                            device.bateria_nivel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${device.bateria_nivel}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Última comunicação */}
                  <div className="text-xs text-gray-500">
                    Última comunicação: {format(new Date(device.ultima_comunicacao), 'dd/MM HH:mm', { locale: ptBR })}
                  </div>

                  {/* Ações */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedDevice(device.id)}
                      className="flex-1"
                    >
                      Ver Detalhes
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                    >
                      <Power className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Sensores */}
        {activeTab === 'sensors' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Dados do Sensor em Tempo Real</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockSensorData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#3B82F6" 
                      strokeWidth={2}
                      dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Dados Recentes */}
            <Card>
              <CardHeader>
                <CardTitle>Leituras Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {devices.map((device) => (
                    <div key={device.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getSensorIcon(device.tipo)}
                        <div>
                          <p className="font-medium">{device.nome}</p>
                          <p className="text-sm text-gray-500">
                            {format(new Date(device.ultima_comunicacao), 'dd/MM HH:mm:ss', { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-bold text-lg">
                          {device.valor_atual} {device.unidade}
                        </p>
                        <p className="text-xs text-gray-500">
                          Sinal: 95%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Alertas */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum alerta ativo</p>
                </CardContent>
              </Card>
            ) : (
              alerts.map((alert) => (
                <Card key={alert.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className={`h-6 w-6 ${
                          alert.severidade === 'critical' ? 'text-red-500' :
                          alert.severidade === 'error' ? 'text-red-500' :
                          alert.severidade === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                        }`} />
                        <div>
                          <h3 className="font-medium text-gray-900">{alert.titulo}</h3>
                          <p className="text-sm text-gray-500">{alert.descricao}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Badge className={getSeverityColor(alert.severidade)}>
                          {alert.severidade}
                        </Badge>
                        
                        {!alert.resolvido && (
                          <Button size="sm">
                            Resolver
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Dispositivo:</span>
                        <p className="font-medium">
                          {devices.find(d => d.id === alert.dispositivo_id)?.nome || 'Desconhecido'}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Tipo:</span>
                        <p className="font-medium">{alert.tipo_alerta}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Criado em:</span>
                        <p className="font-medium">
                          {format(new Date(alert.created_at), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}