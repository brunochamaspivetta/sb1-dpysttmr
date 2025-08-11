'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Shield, 
  Link as LinkIcon, 
  Coins, 
  FileCheck,
  Truck,
  Eye,
  Download,
  Copy,
  CheckCircle,
  AlertTriangle,
  Zap,
  Globe
} from 'lucide-react'

export default function BlockchainPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'nfts' | 'rastreabilidade' | 'contratos'>('overview')
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const connectWallet = () => {
    // Simular conexão de carteira
    setWalletConnected(true)
    setWalletAddress('0x742d35Cc6634C0532925a3b8D4C9db96590b5b8e')
  }

  const blockchainStats = {
    transacoes_mes: 1247,
    nfts_criados: 89,
    contratos_ativos: 23,
    economia_gas: 2340
  }

  const nfts = [
    {
      id: '1',
      produto: 'Furadeira Bosch GSB 550',
      token_id: 'FK-NFT-001',
      status: 'Ativo',
      autenticidade: 'Verificada',
      proprietario: '0x742d...5b8e',
      data_criacao: '2024-01-15'
    },
    {
      id: '2',
      produto: 'Parafusadeira Makita DF331D',
      token_id: 'FK-NFT-002',
      status: 'Ativo',
      autenticidade: 'Verificada',
      proprietario: '0x742d...5b8e',
      data_criacao: '2024-01-18'
    }
  ]

  const transacoes = [
    {
      id: '1',
      hash: '0x8f2a...c4d9',
      tipo: 'Autenticidade',
      produto: 'Furadeira Bosch GSB 550',
      status: 'Confirmada',
      confirmacoes: 12,
      gas_usado: 21000,
      data: '2024-01-20 14:30'
    },
    {
      id: '2',
      hash: '0x7b1e...a8f2',
      tipo: 'Rastreabilidade',
      pedido: '#PED-2024-001',
      status: 'Confirmada',
      confirmacoes: 8,
      gas_usado: 45000,
      data: '2024-01-20 15:45'
    }
  ]

  const contratos = [
    {
      id: '1',
      nome: 'Contrato de Fornecimento Bosch',
      endereco: '0x1234...5678',
      status: 'Ativo',
      valor_total: 250000,
      execucoes: 15,
      proxima_execucao: '2024-02-01'
    },
    {
      id: '2',
      nome: 'Acordo de Distribuição Regional',
      endereco: '0x9876...4321',
      status: 'Ativo',
      valor_total: 500000,
      execucoes: 8,
      proxima_execucao: '2024-02-15'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" />
            Blockchain & Web3
          </h1>
          <p className="text-gray-600 mt-1">
            Autenticidade, rastreabilidade e contratos inteligentes
          </p>
        </div>

        <div className="flex items-center gap-3">
          {walletConnected ? (
            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Carteira Conectada
              </Badge>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </code>
            </div>
          ) : (
            <Button onClick={connectWallet}>
              <Coins className="h-4 w-4 mr-2" />
              Conectar Carteira
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <LinkIcon className="h-8 w-8 text-blue-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {blockchainStats.transacoes_mes.toLocaleString('pt-BR')}
            </p>
            <p className="text-sm text-gray-600">Transações este Mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <FileCheck className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {blockchainStats.nfts_criados}
            </p>
            <p className="text-sm text-gray-600">NFTs de Autenticidade</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Zap className="h-8 w-8 text-purple-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {blockchainStats.contratos_ativos}
            </p>
            <p className="text-sm text-gray-600">Contratos Inteligentes</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Coins className="h-8 w-8 text-orange-500 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-900">
              {blockchainStats.economia_gas.toLocaleString('pt-BR')}
            </p>
            <p className="text-sm text-gray-600">Economia em Gas</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Visão Geral', icon: Globe },
            { id: 'nfts', label: 'NFTs Autenticidade', icon: FileCheck },
            { id: 'rastreabilidade', label: 'Rastreabilidade', icon: Truck },
            { id: 'contratos', label: 'Contratos Inteligentes', icon: Zap }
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
        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Transações Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transacoes.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{tx.tipo}</p>
                        <p className="text-xs text-gray-500">
                          {tx.produto || tx.pedido} • {tx.data}
                        </p>
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {tx.hash}
                        </code>
                      </div>
                      <div className="text-right">
                        <Badge variant="default">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {tx.confirmacoes} confirmações
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">
                          Gas: {tx.gas_usado.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Benefícios Blockchain</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <Shield className="h-6 w-6 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">Autenticidade Garantida</p>
                      <p className="text-sm text-green-700">100% dos produtos verificados</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <Truck className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-900">Rastreabilidade Total</p>
                      <p className="text-sm text-blue-700">Histórico completo e imutável</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Zap className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="font-medium text-purple-900">Contratos Automáticos</p>
                      <p className="text-sm text-purple-700">Execução sem intermediários</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                    <Coins className="h-6 w-6 text-orange-600" />
                    <div>
                      <p className="font-medium text-orange-900">Redução de Custos</p>
                      <p className="text-sm text-orange-700">-30% em custos de verificação</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* NFTs */}
        {activeTab === 'nfts' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">NFTs de Autenticidade</h2>
              <Button>
                <FileCheck className="h-4 w-4 mr-2" />
                Criar NFT
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nfts.map((nft) => (
                <Card key={nft.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="default">NFT #{nft.token_id}</Badge>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verificado
                      </Badge>
                    </div>

                    <h3 className="font-medium text-gray-900 mb-2">{nft.produto}</h3>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className="font-medium">{nft.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Autenticidade:</span>
                        <span className="font-medium text-green-600">{nft.autenticidade}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Criado em:</span>
                        <span className="font-medium">{nft.data_criacao}</span>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-gray-50 rounded">
                      <p className="text-xs text-gray-600">Proprietário:</p>
                      <code className="text-xs font-mono">{nft.proprietario}</code>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Download className="h-4 w-4 mr-1" />
                        Baixar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Rastreabilidade */}
        {activeTab === 'rastreabilidade' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Verificar Rastreabilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input placeholder="Digite o código do produto ou pedido..." />
                  <Button>
                    <Eye className="h-4 w-4 mr-2" />
                    Verificar
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Histórico de Rastreabilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      etapa: 'Fabricação',
                      local: 'Fábrica Bosch - Campinas/SP',
                      data: '2024-01-10 08:00',
                      hash: '0xa1b2...c3d4',
                      status: 'Confirmado'
                    },
                    {
                      etapa: 'Controle de Qualidade',
                      local: 'Centro de Qualidade - Campinas/SP',
                      data: '2024-01-10 14:30',
                      hash: '0xe5f6...g7h8',
                      status: 'Confirmado'
                    },
                    {
                      etapa: 'Expedição',
                      local: 'CD Ferramentas Kennedy - São Paulo/SP',
                      data: '2024-01-12 09:15',
                      hash: '0xi9j0...k1l2',
                      status: 'Confirmado'
                    },
                    {
                      etapa: 'Entrega',
                      local: 'Cliente Final - Rio de Janeiro/RJ',
                      data: '2024-01-15 16:45',
                      hash: '0xm3n4...o5p6',
                      status: 'Confirmado'
                    }
                  ].map((etapa, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-sm">{index + 1}</span>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{etapa.etapa}</h4>
                        <p className="text-sm text-gray-600">{etapa.local}</p>
                        <p className="text-xs text-gray-500">{etapa.data}</p>
                      </div>
                      
                      <div className="text-right">
                        <Badge variant="default">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {etapa.status}
                        </Badge>
                        <code className="block text-xs text-gray-500 mt-1">
                          {etapa.hash}
                        </code>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Contratos Inteligentes */}
        {activeTab === 'contratos' && (
          <div className="space-y-4">
            {contratos.map((contrato) => (
              <Card key={contrato.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-medium text-gray-900">{contrato.nome}</h3>
                      <code className="text-xs text-gray-500">{contrato.endereco}</code>
                    </div>
                    <Badge variant="default">
                      <Zap className="h-3 w-3 mr-1" />
                      {contrato.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Valor Total:</span>
                      <p className="font-medium">
                        {contrato.valor_total.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Execuções:</span>
                      <p className="font-medium">{contrato.execucoes}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Próxima Execução:</span>
                      <p className="font-medium">{contrato.proxima_execucao}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Ações:</span>
                      <div className="flex gap-1 mt-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}