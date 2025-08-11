'use client'

import { useState } from 'react'

interface MockUser {
  id: string
  email: string
}

interface Usuario {
  id: string
  email: string
  nome: string
  telefone?: string
  role: string
  ativo: boolean
  created_at: string
  updated_at: string
}

interface Cliente {
  id: string
  usuario_id: string
  cnpj: string
  razao_social: string
  nome_fantasia?: string
  endereco: string
  numero: string
  bairro: string
  cidade: string
  uf: string
  cep: string
  pais: string
  limite_credito: number
  cashback_disponivel: number
  ativo: boolean
  created_at: string
  updated_at: string
}

interface DashboardStats {
  pedidos_mes: number
  valor_total_mes: number
  cashback_disponivel: number
  limite_credito_usado: number
  pedidos_recentes: any[]
}

interface AuthState {
  user: MockUser | null
  usuario: Usuario | null
  cliente: Cliente | null
  stats: DashboardStats | null
  loading: boolean
  error: any
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    usuario: null,
    cliente: null,
    stats: null,
    loading: false,
    error: null
  })

  const signIn = async (email: string, password: string) => {
    console.log('🔐 Mock login attempt:', email)
    
    if (email === 'demo@ferramentaskennedy.com.br' && password === 'demo123') {
      const mockUser = { id: 'demo-user', email }
      const mockUsuario = {
        id: 'demo-user',
        email: 'demo@ferramentaskennedy.com.br',
        nome: 'Usuário Demo',
        telefone: '(11) 99999-9999',
        role: 'cliente',
        ativo: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      
      const mockCliente = {
        id: 'cliente-demo',
        usuario_id: 'demo-user',
        cnpj: '12.345.678/0001-90',
        razao_social: 'Empresa Demo Ltda',
        nome_fantasia: 'Demo Company',
        endereco: 'Rua Demo, 123',
        numero: '123',
        bairro: 'Centro',
        cidade: 'São Paulo',
        uf: 'SP',
        cep: '01234-567',
        pais: 'Brasil',
        limite_credito: 50000,
        cashback_disponivel: 1250,
        ativo: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      const mockStats = {
        pedidos_mes: 5,
        valor_total_mes: 12500,
        cashback_disponivel: 1250,
        limite_credito_usado: 25,
        pedidos_recentes: []
      }

      setState({
        user: mockUser,
        usuario: mockUsuario,
        cliente: mockCliente,
        stats: mockStats,
        loading: false,
        error: null
      })

      return { error: null }
    }

    return { error: new Error('Use: demo@ferramentaskennedy.com.br / demo123') }
  }

  const signOut = async () => {
    setState({
      user: null,
      usuario: null,
      cliente: null,
      stats: null,
      loading: false,
      error: null
    })
    return { error: null }
  }

  const refreshStats = async () => {
    console.log('📊 Mock: Stats refreshed')
  }

  return {
    ...state,
    signIn,
    signOut,
    refreshStats
  }
}