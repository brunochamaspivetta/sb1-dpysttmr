'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { useCarrinho } from '@/hooks/useCarrinho'
import { usePedidos } from '@/hooks/usePedidos'
import { useFrete } from '@/hooks/useFrete'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  Gift,
  CheckCircle,
  ArrowLeft,
  Lock,
  Package
} from 'lucide-react'

export default function CheckoutPage() {
  const router = useRouter()
  const { cliente } = useAuth()
  const { itens, resumo, validarCarrinho } = useCarrinho()
  const { criarPedido } = usePedidos()
  const { calcularFrete } = useFrete()
  
  const [step, setStep] = useState<'endereco' | 'frete' | 'pagamento' | 'confirmacao'>('endereco')
  const [enderecoSelecionado, setEnderecoSelecionado] = useState<string>('')
  const [freteSelecionado, setFreteSelecionado] = useState<any>(null)
  const [opcoesFrete, setOpcoesFrete] = useState<any[]>([])
  const [formaPagamento, setFormaPagamento] = useState<'boleto' | 'pix' | 'cartao'>('pix')
  const [cashbackUsado, setCashbackUsado] = useState(0)
  const [observacoes, setObservacoes] = useState('')
  const [loading, setLoading] = useState(false)
  const [enderecos, setEnderecos] = useState<any[]>([])

  useEffect(() => {
    if (!itens || itens.length === 0) {
      router.push('/dashboard/carrinho')
      return
    }
    
    loadEnderecos()
  }, [resumo, router])

  useEffect(() => {
    if (enderecoSelecionado && itens && itens.length > 0) {
      calcularOpcoesFreteAsync()
    }
  }, [enderecoSelecionado, itens])

  const loadEnderecos = async () => {
    if (!cliente) return

    try {
      const { data, error } = await supabase
        .from('enderecos_entrega')
        .select('*')
        .eq('cliente_id', cliente.id)
        .eq('ativo', true)
        .order('principal', { ascending: false })

      if (error) throw error

      setEnderecos(data || [])
      
      // Selecionar endereço principal automaticamente
      const principal = data?.find(e => e.principal)
      if (principal) {
        setEnderecoSelecionado(principal.id)
      }
    } catch (error) {
      console.error('Erro ao carregar endereços:', error)
    }
  }

  const calcularOpcoesFreteAsync = async () => {
    if (!itens || itens.length === 0 || !enderecoSelecionado) return

    try {
      const itensComPeso = itens.map(item => ({
        produto_id: item.produto.id,
        quantidade: item.quantidade,
        peso: item.produto.peso || 1
      }))

      const opcoes = await calcularFrete(enderecoSelecionado, itensComPeso)
      if (opcoes) {
        setOpcoesFrete(opcoes.opcoes)
        // Selecionar a opção mais barata automaticamente
        if (opcoes.opcoes.length > 0) {
          setFreteSelecionado(opcoes.opcoes[0])
        }
      }
    } catch (error) {
      console.error('Erro ao calcular frete:', error)
    }
  }

  const handleFinalizarPedido = async () => {
    if (!itens || itens.length === 0 || !enderecoSelecionado || !freteSelecionado) return

    setLoading(true)
    try {
      // Validar carrinho
      const isValid = await validarCarrinho()
      if (!isValid) {
        setLoading(false)
        return
      }

      // Criar pedido
      const pedido = await criarPedido(
        itens,
        enderecoSelecionado,
        observacoes,
        cashbackUsado
      )

      if (pedido) {
        router.push(`/dashboard/pedidos/${pedido.id}?success=true`)
      }
    } catch (error) {
      console.error('Erro ao finalizar pedido:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalComFrete = (resumo?.total || 0) + (freteSelecionado?.valor || 0) - cashbackUsado
  const maxCashback = Math.min(cliente?.cashback_disponivel || 0, resumo?.total || 0)

  if (!itens || itens.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">Carrinho vazio</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finalizar Pedido</h1>
          <p className="text-gray-600">Complete sua compra em poucos passos</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[
          { id: 'endereco', label: 'Endereço', icon: MapPin },
          { id: 'frete', label: 'Frete', icon: Truck },
          { id: 'pagamento', label: 'Pagamento', icon: CreditCard },
          { id: 'confirmacao', label: 'Confirmação', icon: CheckCircle }
        ].map((stepItem, index) => {
          const Icon = stepItem.icon
          const isActive = step === stepItem.id
          const isCompleted = ['endereco', 'frete', 'pagamento', 'confirmacao'].indexOf(step) > index
          
          return (
            <div key={stepItem.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                isActive ? 'border-orange-500 bg-orange-500 text-white' :
                isCompleted ? 'border-green-500 bg-green-500 text-white' :
                'border-gray-300 bg-white text-gray-400'
              }`}>
                <Icon className="h-5 w-5" />
              </div>
              <span className={`ml-2 text-sm font-medium ${
                isActive ? 'text-orange-600' :
                isCompleted ? 'text-green-600' :
                'text-gray-400'
              }`}>
                {stepItem.label}
              </span>
              {index < 3 && (
                <div className={`w-8 h-0.5 mx-4 ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Endereço de Entrega */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Endereço de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {enderecos.map((endereco) => (
                <div
                  key={endereco.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    enderecoSelecionado === endereco.id
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => setEnderecoSelecionado(endereco.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{endereco.nome_endereco}</h4>
                    {endereco.principal && (
                      <Badge variant="default">Principal</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {endereco.logradouro}, {endereco.numero}
                    {endereco.complemento && `, ${endereco.complemento}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    {endereco.bairro}, {endereco.cidade} - {endereco.uf}
                  </p>
                  <p className="text-sm text-gray-600">CEP: {endereco.cep}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Opções de Frete */}
          {enderecoSelecionado && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Opções de Frete
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {opcoesFrete.map((opcao, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      freteSelecionado === opcao
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => setFreteSelecionado(opcao)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{opcao.transportadora.nome}</h4>
                        <p className="text-sm text-gray-600">{opcao.servico}</p>
                        <p className="text-sm text-gray-500">
                          {opcao.prazo_minimo === opcao.prazo_maximo 
                            ? `${opcao.prazo_minimo} dias úteis`
                            : `${opcao.prazo_minimo} a ${opcao.prazo_maximo} dias úteis`
                          }
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          {opcao.valor === 0 ? (
                            <Badge variant="default">Grátis</Badge>
                          ) : (
                            opcao.valor.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Forma de Pagamento */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Forma de Pagamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { id: 'pix', label: 'PIX', desc: 'Pagamento instantâneo', icon: '💳' },
                { id: 'boleto', label: 'Boleto Bancário', desc: 'Vencimento em 3 dias úteis', icon: '🏦' },
                { id: 'cartao', label: 'Cartão de Crédito', desc: 'Parcelamento disponível', icon: '💳' }
              ].map((forma) => (
                <div
                  key={forma.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    formaPagamento === forma.id
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => setFormaPagamento(forma.id as any)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{forma.icon}</span>
                    <div>
                      <h4 className="font-medium">{forma.label}</h4>
                      <p className="text-sm text-gray-600">{forma.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Observações */}
          <Card>
            <CardHeader>
              <CardTitle>Observações (Opcional)</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                placeholder="Adicione observações sobre seu pedido..."
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                rows={3}
              />
            </CardContent>
          </Card>
        </div>

        {/* Resumo do Pedido */}
        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Resumo do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Itens */}
              <div className="space-y-2">
                {itens.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="truncate">{item.produto.nome}</span>
                    <span>{item.quantidade}x</span>
                  </div>
                ))}
                {itens.length > 3 && (
                  <p className="text-sm text-gray-500">
                    +{itens.length - 3} outros itens
                  </p>
                )}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{resumo.subtotal.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}</span>
                </div>

                {resumo.desconto > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Desconto</span>
                    <span>-{resumo.desconto.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Frete</span>
                  <span>
                    {freteSelecionado?.valor === 0 ? (
                      <Badge variant="default" className="text-xs">Grátis</Badge>
                    ) : (
                      (freteSelecionado?.valor || 0).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })
                    )}
                  </span>
                </div>

                {/* Cashback */}
                {maxCashback > 0 && (
                  <div className="border-t pt-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Gift className="h-4 w-4 text-orange-500" />
                      <span className="text-sm font-medium">Usar Cashback</span>
                    </div>
                    <Input
                      type="number"
                      placeholder="0,00"
                      value={cashbackUsado}
                      onChange={(e) => setCashbackUsado(Math.min(Number(e.target.value), maxCashback, resumo.total))}
                      max={Math.min(maxCashback, resumo.total)}
                      min={0}
                      step={0.01}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Disponível: {maxCashback.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </p>
                  </div>
                )}

                {cashbackUsado > 0 && (
                  <div className="flex justify-between text-orange-600">
                    <span>Cashback usado</span>
                    <span>-{cashbackUsado.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}</span>
                  </div>
                )}

                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{totalComFrete.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleFinalizarPedido}
                disabled={!enderecoSelecionado || !freteSelecionado || loading}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  'Processando...'
                ) : (
                  <>
                    <Lock className="h-4 w-4 mr-2" />
                    Finalizar Pedido
                  </>
                )}
              </Button>

              <div className="text-center">
                <p className="text-xs text-gray-500">
                  🔒 Pagamento 100% seguro e protegido
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}