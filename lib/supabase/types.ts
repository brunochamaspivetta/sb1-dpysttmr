export interface Database {
  public: {
    Tables: {
      enderecos_entrega: {
        Row: {
          id: string
          cliente_id: string
          nome_endereco: string
          cep: string
          logradouro: string
          numero: string
          complemento: string | null
          bairro: string
          cidade: string
          uf: string
          pais: string
          principal: boolean
          ativo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          cliente_id: string
          nome_endereco: string
          cep: string
          logradouro: string
          numero: string
          complemento?: string | null
          bairro: string
          cidade: string
          uf: string
          pais?: string
          principal?: boolean
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          cliente_id?: string
          nome_endereco?: string
          cep?: string
          logradouro?: string
          numero?: string
          complemento?: string | null
          bairro?: string
          cidade?: string
          uf?: string
          pais?: string
          principal?: boolean
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      promocoes: {
        Row: {
          id: string
          codigo_sap: string | null
          nome: string
          descricao: string | null
          tipo: 'desconto_percentual' | 'desconto_valor' | 'frete_gratis' | 'cashback_extra'
          valor: number
          data_inicio: string
          data_fim: string
          valor_minimo_pedido: number
          limite_uso_cliente: number | null
          limite_uso_total: number | null
          usos_realizados: number
          produtos_aplicaveis: string[]
          categorias_aplicaveis: string[]
          clientes_aplicaveis: string[]
          ativo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          codigo_sap?: string | null
          nome: string
          descricao?: string | null
          tipo: 'desconto_percentual' | 'desconto_valor' | 'frete_gratis' | 'cashback_extra'
          valor: number
          data_inicio: string
          data_fim: string
          valor_minimo_pedido?: number
          limite_uso_cliente?: number | null
          limite_uso_total?: number | null
          usos_realizados?: number
          produtos_aplicaveis?: string[]
          categorias_aplicaveis?: string[]
          clientes_aplicaveis?: string[]
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          codigo_sap?: string | null
          nome?: string
          descricao?: string | null
          tipo?: 'desconto_percentual' | 'desconto_valor' | 'frete_gratis' | 'cashback_extra'
          valor?: number
          data_inicio?: string
          data_fim?: string
          valor_minimo_pedido?: number
          limite_uso_cliente?: number | null
          limite_uso_total?: number | null
          usos_realizados?: number
          produtos_aplicaveis?: string[]
          categorias_aplicaveis?: string[]
          clientes_aplicaveis?: string[]
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      transportadoras: {
        Row: {
          id: string
          codigo_sap: string | null
          nome: string
          cnpj: string | null
          api_endpoint: string | null
          api_key: string | null
          tipos_servico: any
          prazo_minimo: number
          prazo_maximo: number
          ativo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          codigo_sap?: string | null
          nome: string
          cnpj?: string | null
          api_endpoint?: string | null
          api_key?: string | null
          tipos_servico?: any
          prazo_minimo?: number
          prazo_maximo?: number
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          codigo_sap?: string | null
          nome?: string
          cnpj?: string | null
          api_endpoint?: string | null
          api_key?: string | null
          tipos_servico?: any
          prazo_minimo?: number
          prazo_maximo?: number
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      notificacoes: {
        Row: {
          id: string
          usuario_id: string
          titulo: string
          mensagem: string
          tipo: 'info' | 'sucesso' | 'aviso' | 'erro'
          lida: boolean
          data_leitura: string | null
          link: string | null
          dados_extras: any
          created_at: string
        }
        Insert: {
          id?: string
          usuario_id: string
          titulo: string
          mensagem: string
          tipo?: 'info' | 'sucesso' | 'aviso' | 'erro'
          lida?: boolean
          data_leitura?: string | null
          link?: string | null
          dados_extras?: any
          created_at?: string
        }
        Update: {
          id?: string
          usuario_id?: string
          titulo?: string
          mensagem?: string
          tipo?: 'info' | 'sucesso' | 'aviso' | 'erro'
          lida?: boolean
          data_leitura?: string | null
          link?: string | null
          dados_extras?: any
          created_at?: string
        }
      }
      usuarios: {
        Row: {
          id: string
          email: string
          nome: string
          telefone: string | null
          tipo: 'admin' | 'cliente'
          ativo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          nome: string
          telefone?: string | null
          tipo?: 'admin' | 'cliente'
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          nome?: string
          telefone?: string | null
          tipo?: 'admin' | 'cliente'
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      clientes: {
        Row: {
          id: string
          usuario_id: string
          cnpj: string
          razao_social: string
          nome_fantasia: string | null
          inscricao_estadual: string | null
          endereco: string
          numero: string
          complemento: string | null
          bairro: string
          cidade: string
          uf: string
          cep: string
          pais: string
          telefone: string | null
          email_comercial: string | null
          contato_principal: string | null
          limite_credito: number
          cashback_disponivel: number
          ativo: boolean
          codigo_sap: string | null
          ultima_sincronizacao_sap: string | null
          dados_sap: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          usuario_id: string
          cnpj: string
          razao_social: string
          nome_fantasia?: string | null
          inscricao_estadual?: string | null
          endereco: string
          numero: string
          complemento?: string | null
          bairro: string
          cidade: string
          uf: string
          cep: string
          pais?: string
          telefone?: string | null
          email_comercial?: string | null
          contato_principal?: string | null
          limite_credito?: number
          cashback_disponivel?: number
          ativo?: boolean
          codigo_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          dados_sap?: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          usuario_id?: string
          cnpj?: string
          razao_social?: string
          nome_fantasia?: string | null
          inscricao_estadual?: string | null
          endereco?: string
          numero?: string
          complemento?: string | null
          bairro?: string
          cidade?: string
          uf?: string
          cep?: string
          pais?: string
          telefone?: string | null
          email_comercial?: string | null
          contato_principal?: string | null
          limite_credito?: number
          cashback_disponivel?: number
          ativo?: boolean
          codigo_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          dados_sap?: any
          created_at?: string
          updated_at?: string
        }
      }
      produtos: {
        Row: {
          id: string
          codigo: string
          nome: string
          descricao: string | null
          categoria: string
          subcategoria: string | null
          marca: string | null
          unidade_medida: string
          estoque_atual: number
          estoque_minimo: number
          preco_base: number
          imagens: string[]
          especificacoes: any | null
          peso: number | null
          dimensoes: any | null
          ativo: boolean
          codigo_sap: string | null
          ultima_sincronizacao_sap: string | null
          dados_sap: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          codigo: string
          nome: string
          descricao?: string | null
          categoria: string
          subcategoria?: string | null
          marca?: string | null
          unidade_medida: string
          estoque_atual?: number
          estoque_minimo?: number
          preco_base: number
          imagens?: string[]
          especificacoes?: any | null
          peso?: number | null
          dimensoes?: any | null
          ativo?: boolean
          codigo_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          dados_sap?: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          codigo?: string
          nome?: string
          descricao?: string | null
          categoria_id?: string
          subcategoria?: string | null
          marca?: string | null
          unidade_medida?: string
          estoque_atual?: number
          estoque_minimo?: number
          preco_base?: number
          imagens?: string[]
          especificacoes?: any | null
          peso?: number | null
          dimensoes?: any | null
          ativo?: boolean
          codigo_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          dados_sap?: any
          created_at?: string
          updated_at?: string
        }
      }
      carrinho: {
        Row: {
          id: string
          cliente_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          cliente_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          cliente_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      itens_carrinho: {
        Row: {
          id: string
          carrinho_id: string
          produto_id: string
          quantidade: number
          preco_unitario: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          carrinho_id: string
          produto_id: string
          quantidade: number
          preco_unitario: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          carrinho_id?: string
          produto_id?: string
          quantidade?: number
          preco_unitario?: number
          created_at?: string
          updated_at?: string
        }
      }
      pedidos: {
        Row: {
          id: string
          cliente_id: string
          numero_pedido: string
          data_pedido: string
          valor_produtos: number
          valor_frete: number
          valor_desconto: number
          valor_total: number
          cashback_usado: number
          status: 'rascunho' | 'pendente' | 'aprovado' | 'faturado' | 'enviado' | 'entregue' | 'cancelado'
          codigo_sap: string | null
          numero_sap: string | null
          status_sap: string | null
          ultima_sincronizacao_sap: string | null
          dados_sap: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          cliente_id: string
          numero_pedido: string
          data_pedido: string
          valor_produtos: number
          valor_frete: number
          valor_desconto: number
          valor_total: number
          cashback_usado?: number
          status?: 'rascunho' | 'pendente' | 'aprovado' | 'faturado' | 'enviado' | 'entregue' | 'cancelado'
          codigo_sap?: string | null
          numero_sap?: string | null
          status_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          dados_sap?: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          cliente_id?: string
          numero_pedido?: string
          data_pedido?: string
          valor_produtos?: number
          valor_frete?: number
          valor_desconto?: number
          valor_total?: number
          cashback_usado?: number
          status?: 'rascunho' | 'pendente' | 'aprovado' | 'faturado' | 'enviado' | 'entregue' | 'cancelado'
          codigo_sap?: string | null
          numero_sap?: string | null
          status_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          dados_sap?: any
          created_at?: string
          updated_at?: string
        }
      }
      itens_pedido: {
        Row: {
          id: string
          pedido_id: string
          produto_id: string
          quantidade: number
          preco_unitario: number
          preco_total: number
          created_at: string
        }
        Insert: {
          id?: string
          pedido_id: string
          produto_id: string
          quantidade: number
          preco_unitario: number
          preco_total: number
          created_at?: string
        }
        Update: {
          id?: string
          pedido_id?: string
          produto_id?: string
          quantidade?: number
          preco_unitario?: number
          preco_total?: number
          created_at?: string
        }
      }
      precos_produtos: {
        Row: {
          id: string
          produto_id: string
          cliente_id: string
          preco_especial: number
          preco_promocional: number | null
          data_inicio_promocao: string | null
          data_fim_promocao: string | null
          codigo_sap: string | null
          ultima_sincronizacao_sap: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          produto_id: string
          cliente_id: string
          preco_especial: number
          preco_promocional?: number | null
          data_inicio_promocao?: string | null
          data_fim_promocao?: string | null
          codigo_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          produto_id?: string
          cliente_id?: string
          preco_especial?: number
          preco_promocional?: number | null
          data_inicio_promocao?: string | null
          data_fim_promocao?: string | null
          codigo_sap?: string | null
          ultima_sincronizacao_sap?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

// Tipos auxiliares
export type EnderecoEntrega = Database['public']['Tables']['enderecos_entrega']['Row']
export type Promocao = Database['public']['Tables']['promocoes']['Row']
export type Transportadora = Database['public']['Tables']['transportadoras']['Row']
export type Notificacao = Database['public']['Tables']['notificacoes']['Row']
export type Usuario = Database['public']['Tables']['usuarios']['Row']
export type Cliente = Database['public']['Tables']['clientes']['Row']
export type Produto = Database['public']['Tables']['produtos']['Row']
export type Carrinho = Database['public']['Tables']['carrinho']['Row']
export type ItemCarrinho = Database['public']['Tables']['itens_carrinho']['Row']
export type Pedido = Database['public']['Tables']['pedidos']['Row']
export type ItemPedido = Database['public']['Tables']['itens_pedido']['Row']
export type PrecoProduto = Database['public']['Tables']['precos_produtos']['Row']

// Tipos para integração SAP
export interface SAPSyncLog {
  id: string
  tipo_operacao: string
  tabela_origem: string
  registro_id: string | null
  codigo_sap: string | null
  status: 'sucesso' | 'erro' | 'pendente'
  dados_enviados: any
  resposta_sap: any
  erro_detalhes: string | null
  tentativas: number
  proxima_tentativa: string | null
  created_at: string
  updated_at: string
}

// Tipos para carrinho e checkout
export interface CarrinhoItem {
  id: string
  produto: Produto
  quantidade: number
  preco_unitario: number
  preco_total: number
}

export interface CarrinhoResumo {
  itens: CarrinhoItem[]
  subtotal: number
  desconto: number
  frete: number
  total: number
  cashback_disponivel: number
  promocoes_aplicadas: Promocao[]
}

// Tipos para dashboard
export interface DashboardStats {
  pedidos_mes: number
  valor_total_mes: number
  cashback_disponivel: number
  limite_credito_usado: number
  pedidos_recentes: Pedido[]
}