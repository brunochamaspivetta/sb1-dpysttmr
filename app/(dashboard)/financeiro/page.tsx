'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  DollarSign, 
  CreditCard, 
  FileText, 
  AlertTriangle,
  Calendar,
  Download,
  Eye,
  Send,
  CheckCircle,
  XCircle,
  Clock,
  Banknote,
  QrCode
} from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface NotaFiscal {
  id: string
  numero_nf: string
  serie: string
  data_emissao: string
  valor_total: number
  status: string
  pdf_url?: string
  chave_acesso: string
}

interface Boleto {
  id: string
  nosso_numero: string
  valor: number
  data_vencimento: string
  data_pagamento?: string
  status: string
  pdf_url?: string
  linha_digitavel: string
}

interface PagamentoPix {
  id: string
  txid: string
  valor: number
  status: string
  data_expiracao: string
  data_pagamento?: string
  qr_code: string
  qr_code_image?: string
}

interface ContaReceber {
  id: string
  numero_documento: string
  valor_original: number
  valor_em_aberto: number
  data_vencimento: string
  status: string
  dias_atraso: number
}

export default function FinanceiroPage() {
  const [activeTab, setActiveTab] = useState<'notas' | 'boletos' | 'pix' | 'contas'>('notas')
  const [loading, setLoading] = useState(false)

  // Mock data
  const notasFiscais: NotaFiscal[] = [
    {
      id: '1',
      numero_nf: '000001',
      serie: '001',
      data_emissao: '2024-01-20T10:00:00Z',
      valor_total: 2847.50,
      status: 'emitida',
      chave_acesso: '35240112345678000190550010000000011234567890',
      pdf_url: '#'
    },
    {
      id: '2',
      numero_nf: '000002',
      serie: '001',
      data_emissao: '2024-01-18T14:30:00Z',
      valor_total: 1456.80,
      status: 'enviada',
      chave_acesso: '35240112345678000190550010000000021234567891',
      pdf_url: '#'
    }
  ]

  const boletos: Boleto[] = [
    {
      id: '1',
      nosso_numero: '12345678901',
      valor: 2847.50,
      data_vencimento: '2024-02-20T00:00:00Z',
      status: 'emitido',
      linha_digitavel: '34191.79001 01234.567890 12345.678901 1 98760000284750',
      pdf_url: '#'
    }
  ]

  const pagamentosPix: PagamentoPix[] = [
    {
      id: '1',
      txid: 'FK2024001',
      valor: 1456.80,
      status: 'pendente',
      data_expiracao: '2024-01-21T23:59:59Z',
      qr_code: '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-426614174000520400005303986540515.005802BR5925FERRAMENTAS KENNEDY LTDA6009SAO PAULO62070503***6304ABCD'
    }
  ]

  const contasReceber: ContaReceber[] = [
    {
      id: '1',
      numero_documento: 'DUP-2024-001',
      valor_original: 5000.00,
      valor_em_aberto: 5000.00,
      data_vencimento: '2024-02-15T00:00:00Z',
      status: 'em_aberto',
      dias_atraso: 0
    },
    {
      id: '2',
      numero_documento: 'DUP-2024-002',
      valor_original: 3200.00,
      valor_em_aberto: 3200.00,
      data_vencimento: '2024-01-15T00:00:00Z',
      status: 'vencido',
      dias_atraso: 6
    }
  ]

  const getStatusBadge = (status: string, type: 'nf' | 'boleto' | 'pix' | 'conta') => {
    const statusConfig = {
      nf: {
        emitida: { variant: 'default' as const, label: 'Emitida' },
        enviada: { variant: 'default' as const, label: 'Enviada' },
        cancelada: { variant: 'destructive' as const, label: 'Cancelada' }
      },
      boleto: {
        emitido: { variant: 'outline' as const, label: 'Emitido' },
        registrado: { variant: 'default' as const, label: 'Registrado' },
        pago: { variant: 'default' as const, label: 'Pago' },
        vencido: { variant: 'destructive' as const, label: 'Vencido' },
        cancelado: { variant: 'destructive' as const, label: 'Cancelado' }
      },
      pix: {
        pendente: { variant: 'outline' as const, label: 'Pendente' },
        pago: { variant: 'default' as const, label: 'Pago' },
        expirado: { variant: 'destructive' as const, label: 'Expirado' },
        cancelado: { variant: 'destructive' as const, label: 'Cancelado' }
      },
      conta: {
        em_aberto: { variant: 'outline' as const, label: 'Em Aberto' },
        vencido: { variant: 'destructive' as const, label: 'Vencido' },
        pago: { variant: 'default' as const, label: 'Pago' },
        cancelado: { variant: 'destructive' as const, label: 'Cancelado' }
      }
    }

    const config = statusConfig[type][status as keyof typeof statusConfig[typeof type]]
    return config ? (
      <Badge variant={config.variant}>{config.label}</Badge>
    ) : (
      <Badge variant="outline">{status}</Badge>
    )
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copiado para área de transferência')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Gestão Financeira</h1>
        <p className="text-gray-600 mt-1">
          Controle completo das suas finanças e documentos fiscais
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Notas Fiscais</p>
                <p className="text-2xl font-bold text-gray-900">{notasFiscais.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Boletos Pendentes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {boletos.filter(b => b.status === 'emitido').length}
                </p>
              </div>
              <Banknote className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">PIX Pendentes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {pagamentosPix.filter(p => p.status === 'pendente').length}
                </p>
              </div>
              <QrCode className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Contas Vencidas</p>
                <p className="text-2xl font-bold text-red-600">
                  {contasReceber.filter(c => c.status === 'vencido').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'notas', label: 'Notas Fiscais', icon: FileText },
            { id: 'boletos', label: 'Boletos', icon: Banknote },
            { id: 'pix', label: 'PIX', icon: QrCode },
            { id: 'contas', label: 'Contas a Receber', icon: DollarSign }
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
        {/* Notas Fiscais */}
        {activeTab === 'notas' && (
          <div className="space-y-4">
            {notasFiscais.map((nf) => (
              <Card key={nf.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-gray-900">
                          NF-e {nf.numero_nf}/{nf.serie}
                        </h3>
                        {getStatusBadge(nf.status, 'nf')}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Data de Emissão:</span>
                          <br />
                          {format(new Date(nf.data_emissao), 'dd/MM/yyyy', { locale: ptBR })}
                        </div>
                        <div>
                          <span className="font-medium">Valor Total:</span>
                          <br />
                          <span className="text-lg font-bold text-gray-900">
                            {nf.valor_total.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Chave de Acesso:</span>
                          <br />
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {nf.chave_acesso}
                          </code>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      {nf.pdf_url && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          PDF
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Detalhes
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Boletos */}
        {activeTab === 'boletos' && (
          <div className="space-y-4">
            {boletos.map((boleto) => (
              <Card key={boleto.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-gray-900">
                          Boleto {boleto.nosso_numero}
                        </h3>
                        {getStatusBadge(boleto.status, 'boleto')}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Vencimento:</span>
                          <br />
                          {format(new Date(boleto.data_vencimento), 'dd/MM/yyyy', { locale: ptBR })}
                        </div>
                        <div>
                          <span className="font-medium">Valor:</span>
                          <br />
                          <span className="text-lg font-bold text-gray-900">
                            {boleto.valor.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Linha Digitável:</span>
                          <br />
                          <div className="flex items-center gap-2">
                            <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {boleto.linha_digitavel}
                            </code>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(boleto.linha_digitavel)}
                            >
                              Copiar
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      {boleto.pdf_url && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          PDF
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* PIX */}
        {activeTab === 'pix' && (
          <div className="space-y-4">
            {pagamentosPix.map((pix) => (
              <Card key={pix.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-gray-900">
                          PIX {pix.txid}
                        </h3>
                        {getStatusBadge(pix.status, 'pix')}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Valor:</span>
                          <br />
                          <span className="text-lg font-bold text-gray-900">
                            {pix.valor.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Expira em:</span>
                          <br />
                          {format(new Date(pix.data_expiracao), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                        </div>
                        <div>
                          <span className="font-medium">Status:</span>
                          <br />
                          {pix.data_pagamento ? (
                            <span className="text-green-600">
                              Pago em {format(new Date(pix.data_pagamento), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                            </span>
                          ) : (
                            <span className="text-orange-600">Aguardando pagamento</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      {pix.status === 'pendente' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(pix.qr_code)}
                        >
                          <QrCode className="h-4 w-4 mr-1" />
                          Copiar QR Code
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Contas a Receber */}
        {activeTab === 'contas' && (
          <div className="space-y-4">
            {contasReceber.map((conta) => (
              <Card key={conta.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-gray-900">
                          {conta.numero_documento}
                        </h3>
                        {getStatusBadge(conta.status, 'conta')}
                        {conta.dias_atraso > 0 && (
                          <Badge variant="destructive">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            {conta.dias_atraso} dias em atraso
                          </Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Valor Original:</span>
                          <br />
                          <span className="text-lg font-bold text-gray-900">
                            {conta.valor_original.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Em Aberto:</span>
                          <br />
                          <span className="text-lg font-bold text-red-600">
                            {conta.valor_em_aberto.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Vencimento:</span>
                          <br />
                          {format(new Date(conta.data_vencimento), 'dd/MM/yyyy', { locale: ptBR })}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      {conta.status === 'em_aberto' && (
                        <Button size="sm">
                          <CreditCard className="h-4 w-4 mr-1" />
                          Pagar
                        </Button>
                      )}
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