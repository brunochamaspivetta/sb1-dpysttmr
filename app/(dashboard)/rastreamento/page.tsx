'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  Search,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RotateCcw,
  Camera,
  FileText
} from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function RastreamentoPage() {
  const [activeTab, setActiveTab] = useState<'rastreamento' | 'devolucoes'>('rastreamento')
  const [codigoBusca, setCodigoBusca] = useState('')
  const [rastreamentoBusca, setRastreamentoBusca] = useState<any>(null)
  const [loadingBusca, setLoadingBusca] = useState(false)

  // Mock data
  const rastreamentos = [
    {
      id: '1',
      codigo_rastreamento: 'BR123456789BR',
      status_atual: 'em_transito',
      data_postagem: '2024-01-18T10:00:00Z',
      data_entrega_prevista: '2024-01-25T18:00:00Z',
      tentativas_entrega: 0,
      endereco_atual: 'Centro de Distribuição - São Paulo/SP',
      transportadoras: {
        nome: 'Correios'
      },
      eventos_rastreamento: [
        {
          id: '1',
          status: 'postado',
          descricao: 'Objeto postado nos Correios',
          data_evento: '2024-01-18T10:00:00Z',
          local: 'AC São Paulo - SP'
        },
        {
          id: '2',
          status: 'em_transito',
          descricao: 'Objeto em trânsito para o destino',
          data_evento: '2024-01-19T14:30:00Z',
          local: 'Centro de Distribuição - São Paulo/SP'
        }
      ]
    }
  ]

  const devolucoes = [
    {
      id: '1',
      codigo_autorizacao: 'DEV20240001',
      tipo: 'devolucao',
      motivo: 'Produto com defeito',
      descricao: 'Produto apresentou defeito após 2 dias de uso',
      status: 'em_analise',
      valor_devolucao: 289.90,
      data_solicitacao: '2024-01-20T09:00:00Z',
      observacoes_cliente: 'Produto parou de funcionar sem motivo aparente'
    }
  ]

  const handleBuscarRastreamento = async () => {
    if (!codigoBusca.trim()) return

    setLoadingBusca(true)
    
    // Simular busca
    setTimeout(() => {
      if (codigoBusca === 'BR123456789BR') {
        setRastreamentoBusca(rastreamentos[0])
      } else {
        setRastreamentoBusca(null)
        alert('Código de rastreamento não encontrado')
      }
      setLoadingBusca(false)
    }, 1000)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'preparando': 'bg-yellow-100 text-yellow-800',
      'postado': 'bg-blue-100 text-blue-800',
      'em_transito': 'bg-purple-100 text-purple-800',
      'saiu_para_entrega': 'bg-orange-100 text-orange-800',
      'entregue': 'bg-green-100 text-green-800',
      'tentativa_entrega': 'bg-red-100 text-red-800',
      'devolvido': 'bg-gray-100 text-gray-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'preparando': Package,
      'postado': Truck,
      'em_transito': Truck,
      'saiu_para_entrega': MapPin,
      'entregue': CheckCircle,
      'tentativa_entrega': AlertTriangle,
      'devolvido': XCircle
    }
    const Icon = icons[status as keyof typeof icons] || Package
    return <Icon className="h-4 w-4" />
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      'preparando': 'Preparando',
      'postado': 'Postado',
      'em_transito': 'Em Trânsito',
      'saiu_para_entrega': 'Saiu para Entrega',
      'entregue': 'Entregue',
      'tentativa_entrega': 'Tentativa de Entrega',
      'devolvido': 'Devolvido'
    }
    return labels[status as keyof typeof labels] || status
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Rastreamento e Logística</h1>
        <p className="text-gray-600 mt-1">
          Acompanhe seus pedidos e gerencie devoluções
        </p>
      </div>

      {/* Busca por Código */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Buscar por Código de Rastreamento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="Digite o código de rastreamento... (ex: BR123456789BR)"
              value={codigoBusca}
              onChange={(e) => setCodigoBusca(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleBuscarRastreamento()}
            />
            <Button 
              onClick={handleBuscarRastreamento}
              disabled={loadingBusca || !codigoBusca.trim()}
            >
              {loadingBusca ? (
                <RefreshCw className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              Buscar
            </Button>
          </div>

          {/* Resultado da Busca */}
          {rastreamentoBusca && (
            <div className="mt-4 p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">
                  Código: {rastreamentoBusca.codigo_rastreamento}
                </h3>
                <Badge className={getStatusColor(rastreamentoBusca.status_atual)}>
                  {getStatusIcon(rastreamentoBusca.status_atual)}
                  <span className="ml-1">{getStatusLabel(rastreamentoBusca.status_atual)}</span>
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium">Transportadora:</span>
                  <br />
                  {rastreamentoBusca.transportadoras?.nome}
                </div>
                <div>
                  <span className="font-medium">Data de Postagem:</span>
                  <br />
                  {rastreamentoBusca.data_postagem 
                    ? format(new Date(rastreamentoBusca.data_postagem), 'dd/MM/yyyy', { locale: ptBR })
                    : 'Não informado'
                  }
                </div>
                <div>
                  <span className="font-medium">Previsão de Entrega:</span>
                  <br />
                  {rastreamentoBusca.data_entrega_prevista 
                    ? format(new Date(rastreamentoBusca.data_entrega_prevista), 'dd/MM/yyyy', { locale: ptBR })
                    : 'Não informado'
                  }
                </div>
              </div>

              {/* Histórico de Eventos */}
              {rastreamentoBusca.eventos_rastreamento && rastreamentoBusca.eventos_rastreamento.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Histórico de Movimentação:</h4>
                  <div className="space-y-2">
                    {rastreamentoBusca.eventos_rastreamento.map((evento: any) => (
                      <div key={evento.id} className="flex items-start gap-3 p-2 bg-gray-50 rounded">
                        <div className="flex-shrink-0 mt-1">
                          {getStatusIcon(evento.status)}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{evento.descricao}</p>
                          <p className="text-xs text-gray-500">
                            {format(new Date(evento.data_evento), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                            {evento.local && ` - ${evento.local}`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'rastreamento', label: 'Meus Rastreamentos', icon: Truck },
            { id: 'devolucoes', label: 'Devoluções', icon: RotateCcw }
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
      <div className="space-y-4">
        {/* Rastreamentos */}
        {activeTab === 'rastreamento' && (
          <div className="space-y-4">
            {rastreamentos.map((rastreamento) => (
              <Card key={rastreamento.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {rastreamento.codigo_rastreamento}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {rastreamento.transportadoras?.nome}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Badge className={getStatusColor(rastreamento.status_atual)}>
                        {getStatusIcon(rastreamento.status_atual)}
                        <span className="ml-1">{getStatusLabel(rastreamento.status_atual)}</span>
                      </Badge>
                      
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Atualizar
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">Data de Postagem:</span>
                      <p>
                        {rastreamento.data_postagem 
                          ? format(new Date(rastreamento.data_postagem), 'dd/MM/yyyy', { locale: ptBR })
                          : 'Não informado'
                        }
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Previsão de Entrega:</span>
                      <p>
                        {rastreamento.data_entrega_prevista 
                          ? format(new Date(rastreamento.data_entrega_prevista), 'dd/MM/yyyy', { locale: ptBR })
                          : 'Não informado'
                        }
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Tentativas:</span>
                      <p>{rastreamento.tentativas_entrega}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Localização Atual:</span>
                      <p>{rastreamento.endereco_atual || 'Não informado'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Devoluções */}
        {activeTab === 'devolucoes' && (
          <div className="space-y-4">
            {devolucoes.map((devolucao) => (
              <Card key={devolucao.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {devolucao.tipo === 'devolucao' ? 'Devolução' : 'Troca'}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Código: {devolucao.codigo_autorizacao}
                      </p>
                    </div>
                    
                    <Badge variant={
                      devolucao.status === 'aprovada' ? 'default' :
                      devolucao.status === 'em_analise' ? 'secondary' :
                      devolucao.status === 'rejeitada' ? 'destructive' : 'outline'
                    }>
                      {devolucao.status === 'solicitada' && 'Solicitada'}
                      {devolucao.status === 'em_analise' && 'Em Análise'}
                      {devolucao.status === 'aprovada' && 'Aprovada'}
                      {devolucao.status === 'rejeitada' && 'Rejeitada'}
                      {devolucao.status === 'concluida' && 'Concluída'}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <span className="font-medium text-gray-600">Motivo:</span>
                      <p>{devolucao.motivo}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Valor:</span>
                      <p>{devolucao.valor_devolucao.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Data da Solicitação:</span>
                      <p>{format(new Date(devolucao.data_solicitacao), 'dd/MM/yyyy', { locale: ptBR })}</p>
                    </div>
                  </div>

                  {devolucao.descricao && (
                    <div className="mb-4">
                      <span className="font-medium text-gray-600">Descrição:</span>
                      <p className="text-sm mt-1">{devolucao.descricao}</p>
                    </div>
                  )}

                  {devolucao.observacoes_cliente && (
                    <div className="mb-4">
                      <span className="font-medium text-gray-600">Suas Observações:</span>
                      <p className="text-sm mt-1">{devolucao.observacoes_cliente}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}