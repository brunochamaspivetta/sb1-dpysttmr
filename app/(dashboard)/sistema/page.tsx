'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { 
  Settings, 
  Database, 
  Shield, 
  Zap,
  Globe,
  Bell,
  Mail,
  Smartphone,
  Radio,
  Brain,
  Activity,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  Upload,
  Save,
  Eye,
  Edit
} from 'lucide-react'

export default function SistemaPage() {
  const [activeTab, setActiveTab] = useState<'geral' | 'integracoes' | 'seguranca' | 'backup' | 'monitoramento'>('geral')
  const [loading, setLoading] = useState(false)

  const systemStatus = {
    uptime: '99.9%',
    response_time: '245ms',
    cpu_usage: 23,
    memory_usage: 67,
    disk_usage: 45,
    active_users: 247,
    api_calls_today: 12847,
    errors_today: 3
  }

  const integrations = [
    { nome: 'SAP HANA', status: 'conectado', tipo: 'ERP', ultima_sync: '2 min atrás', health: 98 },
    { nome: 'Correios API', status: 'conectado', tipo: 'Logística', ultima_sync: '5 min atrás', health: 95 },
    { nome: 'WhatsApp Business', status: 'conectado', tipo: 'Comunicação', ultima_sync: '30 seg atrás', health: 100 },
    { nome: 'Google Analytics', status: 'conectado', tipo: 'Analytics', ultima_sync: '1 min atrás', health: 97 },
    { nome: 'Jadlog API', status: 'erro', tipo: 'Logística', ultima_sync: '1 hora atrás', health: 0 },
    { nome: 'SendGrid', status: 'conectado', tipo: 'Email', ultima_sync: '3 min atrás', health: 99 }
  ]

  const securitySettings = [
    { nome: 'Autenticação 2FA', ativo: true, descricao: 'Autenticação de dois fatores obrigatória' },
    { nome: 'Criptografia de Dados', ativo: true, descricao: 'Criptografia AES-256 para dados sensíveis' },
    { nome: 'Logs de Auditoria', ativo: true, descricao: 'Registro completo de atividades' },
    { nome: 'Firewall Avançado', ativo: true, descricao: 'Proteção contra ataques DDoS' },
    { nome: 'Backup Automático', ativo: true, descricao: 'Backup diário automático' },
    { nome: 'Monitoramento 24/7', ativo: true, descricao: 'Monitoramento contínuo de segurança' }
  ]

  const handleSaveSettings = async () => {
    setLoading(true)
    // Simular salvamento
    setTimeout(() => {
      setLoading(false)
      alert('Configurações salvas com sucesso!')
    }, 1000)
  }

  const handleTestIntegration = (integration: string) => {
    console.log(`Testando integração: ${integration}`)
  }

  const handleBackupNow = () => {
    console.log('Iniciando backup manual...')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Administração do Sistema</h1>
          <p className="text-gray-600 mt-1">
            Configurações avançadas e monitoramento do sistema
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar Logs
          </Button>
          <Button onClick={handleSaveSettings} disabled={loading}>
            {loading ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Salvar Configurações
          </Button>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Uptime</p>
                <p className="text-2xl font-bold text-green-600">{systemStatus.uptime}</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tempo Resposta</p>
                <p className="text-2xl font-bold text-blue-600">{systemStatus.response_time}</p>
              </div>
              <Zap className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Usuários Ativos</p>
                <p className="text-2xl font-bold text-purple-600">{systemStatus.active_users}</p>
              </div>
              <Globe className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">API Calls Hoje</p>
                <p className="text-2xl font-bold text-orange-600">{systemStatus.api_calls_today.toLocaleString()}</p>
              </div>
              <Database className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'geral', label: 'Geral', icon: Settings },
            { id: 'integracoes', label: 'Integrações', icon: Zap },
            { id: 'seguranca', label: 'Segurança', icon: Shield },
            { id: 'backup', label: 'Backup', icon: Database },
            { id: 'monitoramento', label: 'Monitoramento', icon: Activity }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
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
        {/* Integrações */}
        {activeTab === 'integracoes' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          integration.status === 'conectado' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <Zap className={`h-5 w-5 ${
                            integration.status === 'conectado' ? 'text-green-600' : 'text-red-600'
                          }`} />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{integration.nome}</h3>
                          <p className="text-sm text-gray-500">{integration.tipo}</p>
                        </div>
                      </div>
                      
                      <Badge variant={integration.status === 'conectado' ? 'default' : 'destructive'}>
                        {integration.status === 'conectado' ? 'Conectado' : 'Erro'}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Última Sync:</span>
                        <span className="font-medium">{integration.ultima_sync}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Health:</span>
                        <span className={`font-medium ${
                          integration.health > 90 ? 'text-green-600' :
                          integration.health > 70 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {integration.health}%
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleTestIntegration(integration.nome)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Testar
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="h-4 w-4 mr-1" />
                        Config
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Segurança */}
        {activeTab === 'seguranca' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Segurança</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {securitySettings.map((setting, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{setting.nome}</h4>
                      <p className="text-sm text-gray-600">{setting.descricao}</p>
                    </div>
                    <Switch checked={setting.ativo} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Logs de Segurança</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { evento: 'Login bem-sucedido', usuario: 'admin@ferramentaskennedy.com.br', ip: '192.168.1.100', tempo: '2 min atrás' },
                      { evento: 'Tentativa de login falhada', usuario: 'unknown@email.com', ip: '203.45.67.89', tempo: '15 min atrás' },
                      { evento: 'Configuração alterada', usuario: 'admin@ferramentaskennedy.com.br', ip: '192.168.1.100', tempo: '1 hora atrás' }
                    ].map((log, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{log.evento}</p>
                          <p className="text-xs text-gray-500">{log.usuario} • {log.ip}</p>
                        </div>
                        <span className="text-xs text-gray-400">{log.tempo}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Certificados SSL</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { dominio: 'ferramentaskennedy.com.br', validade: '2025-06-15', status: 'válido' },
                      { dominio: 'api.ferramentaskennedy.com.br', validade: '2025-06-15', status: 'válido' },
                      { dominio: 'cdn.ferramentaskennedy.com.br', validade: '2025-06-15', status: 'válido' }
                    ].map((cert, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{cert.dominio}</p>
                          <p className="text-sm text-gray-500">Válido até: {cert.validade}</p>
                        </div>
                        <Badge variant="default">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Válido
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Backup */}
        {activeTab === 'backup' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Status do Backup</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div>
                      <p className="font-medium text-green-900">Último Backup</p>
                      <p className="text-sm text-green-700">Hoje, 03:00 - Sucesso</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div>
                      <p className="font-medium text-blue-900">Próximo Backup</p>
                      <p className="text-sm text-blue-700">Amanhã, 03:00 - Agendado</p>
                    </div>
                    <Clock className="h-8 w-8 text-blue-500" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tamanho do Backup:</span>
                      <span className="font-medium">2.4 GB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tempo de Backup:</span>
                      <span className="font-medium">12 min</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Retenção:</span>
                      <span className="font-medium">30 dias</span>
                    </div>
                  </div>

                  <Button onClick={handleBackupNow} className="w-full">
                    <Database className="h-4 w-4 mr-2" />
                    Executar Backup Agora
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Histórico de Backups</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { data: '20/01/2024 03:00', status: 'sucesso', tamanho: '2.4 GB', tempo: '12 min' },
                      { data: '19/01/2024 03:00', status: 'sucesso', tamanho: '2.3 GB', tempo: '11 min' },
                      { data: '18/01/2024 03:00', status: 'sucesso', tamanho: '2.2 GB', tempo: '10 min' },
                      { data: '17/01/2024 03:00', status: 'erro', tamanho: '0 GB', tempo: '0 min' },
                      { data: '16/01/2024 03:00', status: 'sucesso', tamanho: '2.1 GB', tempo: '9 min' }
                    ].map((backup, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{backup.data}</p>
                          <p className="text-sm text-gray-500">{backup.tamanho} • {backup.tempo}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={backup.status === 'sucesso' ? 'default' : 'destructive'}>
                            {backup.status === 'sucesso' ? (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            ) : (
                              <AlertTriangle className="h-3 w-3 mr-1" />
                            )}
                            {backup.status}
                          </Badge>
                          {backup.status === 'sucesso' && (
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Monitoramento */}
        {activeTab === 'monitoramento' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recursos do Sistema</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CPU</span>
                      <span>{systemStatus.cpu_usage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${systemStatus.cpu_usage}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Memória</span>
                      <span>{systemStatus.memory_usage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${systemStatus.memory_usage}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Disco</span>
                      <span>{systemStatus.disk_usage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${systemStatus.disk_usage}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Alertas do Sistema</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { tipo: 'info', mensagem: 'Backup concluído com sucesso', tempo: '3:00' },
                      { tipo: 'warning', mensagem: 'CPU acima de 80% por 5 min', tempo: '14:30' },
                      { tipo: 'success', mensagem: 'Integração SAP restaurada', tempo: '12:15' }
                    ].map((alerta, index) => (
                      <div key={index} className={`p-3 rounded-lg border ${
                        alerta.tipo === 'success' ? 'bg-green-50 border-green-200' :
                        alerta.tipo === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                        'bg-blue-50 border-blue-200'
                      }`}>
                        <p className="text-sm font-medium">{alerta.mensagem}</p>
                        <p className="text-xs text-gray-500">{alerta.tempo}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Métricas de Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">99.9%</p>
                      <p className="text-sm text-green-700">Disponibilidade</p>
                    </div>

                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">245ms</p>
                      <p className="text-sm text-blue-700">Tempo Médio</p>
                    </div>

                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">12.8K</p>
                      <p className="text-sm text-purple-700">Requests/hora</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}