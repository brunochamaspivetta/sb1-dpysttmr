'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { 
  Settings, 
  Bell, 
  Shield, 
  Palette,
  Globe,
  Smartphone,
  Database,
  Zap,
  Save,
  RefreshCw
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState<'geral' | 'notificacoes' | 'seguranca' | 'integracao'>('geral')
  const [loading, setLoading] = useState(false)
  const [configs, setConfigs] = useState<Record<string, any>>({
    tema: 'light',
    idioma: 'pt-BR',
    timezone: 'America/Sao_Paulo',
    notificacoes_email: true,
    notificacoes_push: true,
    notificacoes_sms: false,
    autenticacao_2fa: false,
    sessao_timeout: 30,
    backup_automatico: true
  })

  const handleSaveConfigs = async () => {
    setLoading(true)
    try {
      // Salvar configurações no banco
      const configEntries = Object.entries(configs).map(([chave, valor]) => ({
        chave: `user_${chave}`,
        valor: String(valor),
        categoria: 'usuario'
      }))

      const { error } = await supabase
        .from('configuracoes_sistema')
        .upsert(configEntries, { onConflict: 'chave' })

      if (error) throw error

      alert('Configurações salvas com sucesso!')
    } catch (error) {
      console.error('Erro ao salvar configurações:', error)
      alert('Erro ao salvar configurações')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
          <p className="text-gray-600 mt-1">
            Personalize sua experiência na plataforma
          </p>
        </div>

        <Button onClick={handleSaveConfigs} disabled={loading}>
          {loading ? (
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Salvar Alterações
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'geral', label: 'Geral', icon: Settings },
            { id: 'notificacoes', label: 'Notificações', icon: Bell },
            { id: 'seguranca', label: 'Segurança', icon: Shield },
            { id: 'integracao', label: 'Integração', icon: Zap }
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
        {/* Configurações Gerais */}
        {activeTab === 'geral' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Aparência
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tema
                  </label>
                  <select
                    value={configs.tema}
                    onChange={(e) => setConfigs(prev => ({ ...prev, tema: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="light">Claro</option>
                    <option value="dark">Escuro</option>
                    <option value="auto">Automático</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Idioma
                  </label>
                  <select
                    value={configs.idioma}
                    onChange={(e) => setConfigs(prev => ({ ...prev, idioma: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="pt-BR">Português (Brasil)</option>
                    <option value="en-US">English (US)</option>
                    <option value="es-ES">Español</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fuso Horário
                  </label>
                  <select
                    value={configs.timezone}
                    onChange={(e) => setConfigs(prev => ({ ...prev, timezone: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="America/Sao_Paulo">São Paulo (GMT-3)</option>
                    <option value="America/Manaus">Manaus (GMT-4)</option>
                    <option value="America/Rio_Branco">Rio Branco (GMT-5)</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Preferências
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Backup Automático</p>
                    <p className="text-sm text-gray-600">Fazer backup dos dados automaticamente</p>
                  </div>
                  <Switch
                    checked={configs.backup_automatico}
                    onCheckedChange={(checked) => setConfigs(prev => ({ ...prev, backup_automatico: checked }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Timeout da Sessão (minutos)
                  </label>
                  <Input
                    type="number"
                    value={configs.sessao_timeout}
                    onChange={(e) => setConfigs(prev => ({ ...prev, sessao_timeout: parseInt(e.target.value) }))}
                    min={5}
                    max={120}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Notificações */}
        {activeTab === 'notificacoes' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Preferências de Notificação
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Notificações por Email</p>
                    <p className="text-sm text-gray-600">Receber atualizações por email</p>
                  </div>
                  <Switch
                    checked={configs.notificacoes_email}
                    onCheckedChange={(checked) => setConfigs(prev => ({ ...prev, notificacoes_email: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Notificações Push</p>
                    <p className="text-sm text-gray-600">Receber notificações no navegador</p>
                  </div>
                  <Switch
                    checked={configs.notificacoes_push}
                    onCheckedChange={(checked) => setConfigs(prev => ({ ...prev, notificacoes_push: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Notificações SMS</p>
                    <p className="text-sm text-gray-600">Receber SMS para atualizações importantes</p>
                  </div>
                  <Switch
                    checked={configs.notificacoes_sms}
                    onCheckedChange={(checked) => setConfigs(prev => ({ ...prev, notificacoes_sms: checked }))}
                  />
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-medium mb-3">Tipos de Notificação</h3>
                <div className="space-y-3">
                  {[
                    'Atualizações de pedidos',
                    'Promoções e ofertas',
                    'Novos produtos',
                    'Lembretes de pagamento',
                    'Alertas de estoque',
                    'Newsletter semanal'
                  ].map((tipo) => (
                    <div key={tipo} className="flex items-center justify-between">
                      <span className="text-sm">{tipo}</span>
                      <Switch defaultChecked />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Segurança */}
        {activeTab === 'seguranca' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Segurança da Conta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Autenticação de Dois Fatores</p>
                    <p className="text-sm text-gray-600">Adicionar camada extra de segurança</p>
                  </div>
                  <Switch
                    checked={configs.autenticacao_2fa}
                    onCheckedChange={(checked) => setConfigs(prev => ({ ...prev, autenticacao_2fa: checked }))}
                  />
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    Alterar Senha
                  </Button>
                  <Button variant="outline" className="w-full">
                    Gerenciar Sessões Ativas
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Atividade Recente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { acao: 'Login realizado', data: 'Hoje, 14:30', ip: '192.168.1.1' },
                    { acao: 'Pedido criado', data: 'Ontem, 16:45', ip: '192.168.1.1' },
                    { acao: 'Perfil atualizado', data: '2 dias atrás', ip: '192.168.1.1' }
                  ].map((atividade, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="text-sm font-medium">{atividade.acao}</p>
                        <p className="text-xs text-gray-500">{atividade.data}</p>
                      </div>
                      <code className="text-xs bg-gray-200 px-2 py-1 rounded">
                        {atividade.ip}
                      </code>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Integração */}
        {activeTab === 'integracao' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Integrações Disponíveis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { nome: 'SAP HANA', status: 'conectado', descricao: 'ERP empresarial' },
                    { nome: 'WhatsApp Business', status: 'conectado', descricao: 'Atendimento via WhatsApp' },
                    { nome: 'Correios API', status: 'conectado', descricao: 'Cálculo de frete' },
                    { nome: 'Google Analytics', status: 'desconectado', descricao: 'Análise de dados' }
                  ].map((integracao) => (
                    <div key={integracao.nome} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <h4 className="font-medium">{integracao.nome}</h4>
                        <p className="text-sm text-gray-600">{integracao.descricao}</p>
                      </div>
                      <Badge variant={integracao.status === 'conectado' ? 'default' : 'secondary'}>
                        {integracao.status === 'conectado' ? 'Conectado' : 'Desconectado'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Aplicativo Mobile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-medium text-gray-900 mb-2">
                    Baixe nosso aplicativo
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Acesse a plataforma diretamente do seu celular
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button variant="outline">
                      📱 App Store
                    </Button>
                    <Button variant="outline">
                      🤖 Google Play
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}