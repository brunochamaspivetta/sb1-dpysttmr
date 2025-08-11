'use client'

import { useState } from 'react'
import { useFidelidade } from '@/hooks/useFidelidade'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Gift, 
  Star, 
  Trophy, 
  Crown, 
  Gem,
  History,
  ShoppingBag,
  Ticket,
  Calendar,
  TrendingUp
} from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function FidelidadePage() {
  const [activeTab, setActiveTab] = useState<'programa' | 'recompensas' | 'historico' | 'resgates'>('programa')

  // Mock data para demonstração
  const programa = {
    id: '1',
    cliente_id: 'cliente-demo',
    pontos_atual: 2450,
    pontos_total_acumulado: 8750,
    nivel_fidelidade: 'ouro' as const,
    data_ultimo_nivel: '2024-01-15',
    multiplicador_pontos: 1.5,
    beneficios_ativos: [],
    historico_niveis: []
  }

  const transacoes = [
    {
      id: '1',
      tipo: 'ganho' as const,
      pontos: 150,
      descricao: 'Compra do pedido #PED-2024-001',
      created_at: new Date().toISOString(),
      status: 'ativo' as const
    },
    {
      id: '2',
      tipo: 'resgate' as const,
      pontos: -500,
      descricao: 'Resgate: Desconto 10%',
      created_at: new Date(Date.now() - 86400000).toISOString(),
      status: 'ativo' as const
    }
  ]

  const recompensas = [
    {
      id: '1',
      nome: 'Desconto 10%',
      descricao: 'Desconto de 10% em qualquer produto',
      tipo: 'desconto_percentual' as const,
      valor: 10,
      pontos_necessarios: 500,
      nivel_minimo: 'bronze',
      limite_uso: 5,
      usos_realizados: 2,
      validade_dias: 30,
      ativo: true
    },
    {
      id: '2',
      nome: 'Frete Grátis',
      descricao: 'Frete grátis para qualquer pedido',
      tipo: 'frete_gratis' as const,
      valor: 0,
      pontos_necessarios: 800,
      nivel_minimo: 'prata',
      limite_uso: 3,
      usos_realizados: 0,
      validade_dias: 60,
      ativo: true
    },
    {
      id: '3',
      nome: 'Produto Premium Grátis',
      descricao: 'Kit de ferramentas premium grátis',
      tipo: 'produto_gratis' as const,
      valor: 0,
      pontos_necessarios: 2000,
      nivel_minimo: 'ouro',
      limite_uso: 1,
      usos_realizados: 0,
      validade_dias: 90,
      ativo: true
    }
  ]

  const resgates = [
    {
      id: '1',
      pontos_utilizados: 500,
      codigo_resgate: 'FK-DESC-001',
      status: 'ativo' as const,
      data_expiracao: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      recompensas_fidelidade: recompensas[0]
    }
  ]

  const getNivelIcon = (nivel: string) => {
    const icons = {
      'bronze': Star,
      'prata': Trophy,
      'ouro': Crown,
      'diamante': Gem
    }
    const Icon = icons[nivel as keyof typeof icons] || Star
    return <Icon className="h-5 w-5" />
  }

  const getNivelColor = (nivel: string) => {
    const colors = {
      'bronze': 'text-amber-600 bg-amber-100',
      'prata': 'text-gray-600 bg-gray-100',
      'ouro': 'text-yellow-600 bg-yellow-100',
      'diamante': 'text-purple-600 bg-purple-100'
    }
    return colors[nivel as keyof typeof colors] || 'text-gray-600 bg-gray-100'
  }

  const getTipoTransacaoIcon = (tipo: string) => {
    const icons = {
      'ganho': TrendingUp,
      'resgate': Gift,
      'expiracao': Calendar,
      'bonus': Star
    }
    const Icon = icons[tipo as keyof typeof icons] || TrendingUp
    return <Icon className="h-4 w-4" />
  }

  const getTipoTransacaoColor = (tipo: string) => {
    const colors = {
      'ganho': 'text-green-600',
      'resgate': 'text-red-600',
      'expiracao': 'text-gray-600',
      'bonus': 'text-blue-600'
    }
    return colors[tipo as keyof typeof colors] || 'text-gray-600'
  }

  const getBeneficiosNivel = (nivel: string) => {
    const beneficios = {
      bronze: {
        multiplicador: 1.0,
        frete_gratis_valor: 500,
        desconto_aniversario: 5,
        suporte_prioritario: false
      },
      prata: {
        multiplicador: 1.2,
        frete_gratis_valor: 400,
        desconto_aniversario: 10,
        suporte_prioritario: false
      },
      ouro: {
        multiplicador: 1.5,
        frete_gratis_valor: 300,
        desconto_aniversario: 15,
        suporte_prioritario: true
      },
      diamante: {
        multiplicador: 2.0,
        frete_gratis_valor: 200,
        desconto_aniversario: 20,
        suporte_prioritario: true
      }
    }

    return beneficios[nivel as keyof typeof beneficios] || beneficios.bronze
  }

  const pontosParaProximoNivel = (nivelAtual: string, pontosAtuais: number) => {
    const requisitos = {
      bronze: 2000,
      prata: 5000,
      ouro: 10000,
      diamante: Infinity
    }

    const niveis = ['bronze', 'prata', 'ouro', 'diamante']
    const indexAtual = niveis.indexOf(nivelAtual)
    
    if (indexAtual === niveis.length - 1) return 0 // Já está no nível máximo
    
    const proximoNivel = niveis[indexAtual + 1]
    const pontosNecessarios = requisitos[proximoNivel as keyof typeof requisitos]
    
    return Math.max(0, pontosNecessarios - pontosAtuais)
  }

  const beneficios = getBeneficiosNivel(programa.nivel_fidelidade)
  const pontosProximoNivel = pontosParaProximoNivel(programa.nivel_fidelidade, programa.pontos_total_acumulado)
  const progressoNivel = pontosProximoNivel > 0 
    ? ((programa.pontos_total_acumulado % 2000) / 2000) * 100 
    : 100

  const calcularPontosCompra = (valorCompra: number): number => {
    const pontosBase = Math.floor(valorCompra / 10) // 1 ponto a cada R$ 10
    return Math.floor(pontosBase * programa.multiplicador_pontos)
  }

  const resgatarRecompensa = async (recompensaId: string) => {
    console.log('🎁 Mock: Resgatando recompensa:', recompensaId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Programa de Fidelidade</h1>
        <p className="text-gray-600 mt-1">
          Acumule pontos e troque por recompensas exclusivas
        </p>
      </div>

      {/* Status do Programa */}
      <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`h-12 w-12 rounded-full flex items-center justify-center ${getNivelColor(programa.nivel_fidelidade)}`}>
                {getNivelIcon(programa.nivel_fidelidade)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 capitalize">
                  Nível {programa.nivel_fidelidade}
                </h2>
                <p className="text-gray-600">
                  Multiplicador: {programa.multiplicador_pontos}x pontos
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-3xl font-bold text-orange-600">
                {programa.pontos_atual.toLocaleString('pt-BR')}
              </p>
              <p className="text-sm text-gray-600">pontos disponíveis</p>
            </div>
          </div>

          {/* Progresso para próximo nível */}
          {pontosProximoNivel > 0 && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Progresso para o próximo nível
                </span>
                <span className="text-sm text-gray-600">
                  {pontosProximoNivel.toLocaleString('pt-BR')} pontos restantes
                </span>
              </div>
              <Progress value={progressoNivel} className="h-2" />
            </div>
          )}

          {/* Benefícios do Nível */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white/50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Multiplicador</p>
              <p className="text-lg font-bold text-orange-600">{beneficios.multiplicador}x</p>
            </div>
            <div className="text-center p-3 bg-white/50 rounded-lg">
              <ShoppingBag className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Frete Grátis</p>
              <p className="text-lg font-bold text-green-600">
                R$ {beneficios.frete_gratis_valor}+
              </p>
            </div>
            <div className="text-center p-3 bg-white/50 rounded-lg">
              <Gift className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Desconto Aniversário</p>
              <p className="text-lg font-bold text-purple-600">{beneficios.desconto_aniversario}%</p>
            </div>
            <div className="text-center p-3 bg-white/50 rounded-lg">
              <Star className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Suporte</p>
              <p className="text-lg font-bold text-blue-600">
                {beneficios.suporte_prioritario ? 'Prioritário' : 'Padrão'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'programa', label: 'Visão Geral', icon: Star },
            { id: 'recompensas', label: 'Recompensas', icon: Gift },
            { id: 'historico', label: 'Histórico', icon: History },
            { id: 'resgates', label: 'Meus Resgates', icon: Ticket }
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
        {/* Visão Geral */}
        {activeTab === 'programa' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Como Ganhar Pontos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <ShoppingBag className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-medium">Fazendo Compras</p>
                    <p className="text-sm text-gray-600">
                      1 ponto a cada R$ 10 gastos (x{programa.multiplicador_pontos} no seu nível)
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Star className="h-6 w-6 text-blue-600" />
                  <div>
                    <p className="font-medium">Bônus Especiais</p>
                    <p className="text-sm text-gray-600">
                      Promoções sazonais e eventos especiais
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <Calendar className="h-6 w-6 text-purple-600" />
                  <div>
                    <p className="font-medium">Aniversário</p>
                    <p className="text-sm text-gray-600">
                      Pontos bônus no mês do seu aniversário
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Simulador de Pontos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor da Compra (R$)
                    </label>
                    <input
                      type="number"
                      placeholder="100.00"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      onChange={(e) => {
                        const valor = parseFloat(e.target.value) || 0
                        const pontos = calcularPontosCompra(valor)
                        const elemento = document.getElementById('pontos-simulados')
                        if (elemento) {
                          elemento.textContent = pontos.toLocaleString('pt-BR')
                        }
                      }}
                    />
                  </div>
                  
                  <div className="p-4 bg-orange-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">Pontos que você ganhará:</p>
                    <p className="text-2xl font-bold text-orange-600" id="pontos-simulados">0</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recompensas */}
        {activeTab === 'recompensas' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recompensas.map((recompensa) => {
              const podeResgatar = programa.pontos_atual >= recompensa.pontos_necessarios
              const nivelSuficiente = ['bronze', 'prata', 'ouro', 'diamante'].indexOf(programa.nivel_fidelidade) >= 
                                     ['bronze', 'prata', 'ouro', 'diamante'].indexOf(recompensa.nivel_minimo)
              
              return (
                <Card key={recompensa.id} className={`${podeResgatar && nivelSuficiente ? 'ring-2 ring-orange-200' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-gray-900">{recompensa.nome}</h3>
                      <Badge variant={podeResgatar && nivelSuficiente ? 'default' : 'secondary'}>
                        {recompensa.pontos_necessarios.toLocaleString('pt-BR')} pts
                      </Badge>
                    </div>
                    
                    {recompensa.descricao && (
                      <p className="text-sm text-gray-600 mb-3">{recompensa.descricao}</p>
                    )}
                    
                    <div className="space-y-2 text-xs text-gray-500 mb-4">
                      <p>Tipo: {recompensa.tipo.replace('_', ' ')}</p>
                      <p>Nível mínimo: {recompensa.nivel_minimo}</p>
                      {recompensa.validade_dias && (
                        <p>Validade: {recompensa.validade_dias} dias</p>
                      )}
                      {recompensa.limite_uso && (
                        <p>Limite: {recompensa.limite_uso - recompensa.usos_realizados} restantes</p>
                      )}
                    </div>
                    
                    <Button
                      className="w-full"
                      disabled={!podeResgatar || !nivelSuficiente}
                      onClick={() => resgatarRecompensa(recompensa.id)}
                    >
                      {!nivelSuficiente ? `Nível ${recompensa.nivel_minimo} necessário` :
                       !podeResgatar ? 'Pontos insuficientes' :
                       'Resgatar'}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Histórico */}
        {activeTab === 'historico' && (
          <div className="space-y-4">
            {transacoes.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <History className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhuma transação encontrada</p>
                </CardContent>
              </Card>
            ) : (
              transacoes.map((transacao) => (
                <Card key={transacao.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ${getTipoTransacaoColor(transacao.tipo)}`}>
                          {getTipoTransacaoIcon(transacao.tipo)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{transacao.descricao}</p>
                          <p className="text-sm text-gray-500">
                            {format(new Date(transacao.created_at), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className={`font-bold ${transacao.pontos > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {transacao.pontos > 0 ? '+' : ''}{transacao.pontos.toLocaleString('pt-BR')} pts
                        </p>
                        <Badge variant={transacao.status === 'ativo' ? 'default' : 'secondary'}>
                          {transacao.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Resgates */}
        {activeTab === 'resgates' && (
          <div className="space-y-4">
            {resgates.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Ticket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum resgate realizado ainda</p>
                </CardContent>
              </Card>
            ) : (
              resgates.map((resgate) => (
                <Card key={resgate.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {resgate.recompensas_fidelidade.nome}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Código: {resgate.codigo_resgate}
                        </p>
                      </div>
                      
                      <Badge variant={
                        resgate.status === 'ativo' ? 'default' :
                        resgate.status === 'usado' ? 'secondary' : 'destructive'
                      }>
                        {resgate.status === 'ativo' && 'Disponível'}
                        {resgate.status === 'usado' && 'Utilizado'}
                        {resgate.status === 'expirado' && 'Expirado'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-600">Pontos Utilizados:</span>
                        <p>{resgate.pontos_utilizados.toLocaleString('pt-BR')}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Data do Resgate:</span>
                        <p>{format(new Date(resgate.created_at), 'dd/MM/yyyy', { locale: ptBR })}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">
                          {resgate.data_expiracao ? 'Expira em:' : 'Validade:'}
                        </span>
                        <p>
                          {resgate.data_expiracao 
                            ? format(new Date(resgate.data_expiracao), 'dd/MM/yyyy', { locale: ptBR })
                            : 'Sem expiração'
                          }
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