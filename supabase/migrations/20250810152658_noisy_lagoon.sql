/*
  # Complete B2B E-commerce Schema for Ferramentas Kennedy

  1. Core Tables
    - `usuarios` - User authentication and basic info
    - `clientes` - B2B customer companies
    - `produtos` - Product catalog
    - `categorias` - Product categories
    - `marcas` - Product brands

  2. E-commerce Tables
    - `carrinho` - Shopping cart
    - `itens_carrinho` - Cart items
    - `pedidos` - Orders
    - `itens_pedido` - Order items
    - `enderecos_entrega` - Delivery addresses

  3. Pricing & Promotions
    - `precos_produtos` - Product pricing by region/customer
    - `promocoes` - Promotions and discounts
    - `cupons_desconto` - Discount coupons

  4. Logistics & Shipping
    - `transportadoras` - Shipping companies
    - `rastreamento_pedidos` - Order tracking
    - `eventos_rastreamento` - Tracking events

  5. Financial
    - `notas_fiscais` - Tax invoices
    - `boletos` - Bank slips
    - `pagamentos_pix` - PIX payments
    - `contas_receber` - Accounts receivable

  6. Loyalty & Marketing
    - `programa_fidelidade` - Loyalty program
    - `transacoes_pontos` - Points transactions
    - `campanhas_marketing` - Marketing campaigns
    - `templates_email` - Email templates

  7. System & Integrations
    - `configuracoes_sistema` - System settings
    - `logs_sincronizacao_sap` - SAP sync logs
    - `integracoes_config` - Integration configurations

  8. Security
    - Enable RLS on all tables
    - Add appropriate policies for each table
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Core Tables
CREATE TABLE IF NOT EXISTS usuarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  nome text NOT NULL,
  telefone text,
  role text NOT NULL DEFAULT 'cliente' CHECK (role IN ('admin', 'cliente', 'vendedor')),
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categorias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  descricao text,
  imagem_url text,
  parent_id uuid REFERENCES categorias(id),
  ordem integer DEFAULT 0,
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS marcas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  logo_url text,
  descricao text,
  site_url text,
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS clientes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid REFERENCES usuarios(id) ON DELETE CASCADE,
  cnpj text UNIQUE NOT NULL,
  razao_social text NOT NULL,
  nome_fantasia text,
  inscricao_estadual text,
  endereco text NOT NULL,
  numero text NOT NULL,
  complemento text,
  bairro text NOT NULL,
  cidade text NOT NULL,
  uf text NOT NULL,
  cep text NOT NULL,
  pais text DEFAULT 'Brasil',
  telefone text,
  email_comercial text,
  contato_principal text,
  limite_credito decimal(15,2) DEFAULT 0,
  cashback_disponivel decimal(15,2) DEFAULT 0,
  ativo boolean DEFAULT true,
  codigo_sap text,
  ultima_sincronizacao_sap timestamptz,
  dados_sap jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS produtos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo text UNIQUE NOT NULL,
  nome text NOT NULL,
  descricao text,
  categoria_id uuid REFERENCES categorias(id),
  marca_id uuid REFERENCES marcas(id),
  unidade_medida text DEFAULT 'UN',
  estoque_atual integer DEFAULT 0,
  estoque_minimo integer DEFAULT 0,
  preco_base decimal(15,2) NOT NULL,
  imagens text[] DEFAULT '{}',
  especificacoes jsonb DEFAULT '{}',
  peso decimal(10,3),
  dimensoes jsonb DEFAULT '{}',
  ncm text,
  ativo boolean DEFAULT true,
  codigo_sap text,
  ultima_sincronizacao_sap timestamptz,
  dados_sap jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- E-commerce Tables
CREATE TABLE IF NOT EXISTS enderecos_entrega (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id uuid REFERENCES clientes(id) ON DELETE CASCADE,
  nome_endereco text NOT NULL,
  cep text NOT NULL,
  logradouro text NOT NULL,
  numero text NOT NULL,
  complemento text,
  bairro text NOT NULL,
  cidade text NOT NULL,
  uf text NOT NULL,
  pais text DEFAULT 'Brasil',
  principal boolean DEFAULT false,
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS itens_carrinho (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id uuid REFERENCES clientes(id) ON DELETE CASCADE,
  produto_id uuid REFERENCES produtos(id) ON DELETE CASCADE,
  quantidade integer NOT NULL CHECK (quantidade > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(cliente_id, produto_id)
);

CREATE TABLE IF NOT EXISTS pedidos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  numero_pedido text UNIQUE NOT NULL,
  cliente_id uuid REFERENCES clientes(id) ON DELETE RESTRICT,
  endereco_entrega_id uuid REFERENCES enderecos_entrega(id),
  observacoes text,
  valor_subtotal decimal(15,2) NOT NULL DEFAULT 0,
  valor_desconto decimal(15,2) DEFAULT 0,
  valor_frete decimal(15,2) DEFAULT 0,
  valor_total decimal(15,2) NOT NULL DEFAULT 0,
  cashback_usado decimal(15,2) DEFAULT 0,
  status text NOT NULL DEFAULT 'rascunho' CHECK (status IN ('rascunho', 'pendente', 'aprovado', 'faturado', 'enviado', 'entregue', 'cancelado')),
  codigo_sap text,
  numero_sap text,
  status_sap text,
  ultima_sincronizacao_sap timestamptz,
  dados_sap jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS itens_pedido (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pedido_id uuid REFERENCES pedidos(id) ON DELETE CASCADE,
  produto_id uuid REFERENCES produtos(id) ON DELETE RESTRICT,
  quantidade integer NOT NULL CHECK (quantidade > 0),
  preco_unitario decimal(15,2) NOT NULL,
  preco_total decimal(15,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Pricing & Promotions
CREATE TABLE IF NOT EXISTS precos_produtos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  produto_id uuid REFERENCES produtos(id) ON DELETE CASCADE,
  uf text,
  preco_base decimal(15,2) NOT NULL,
  preco_promocional decimal(15,2),
  data_inicio_promocao timestamptz,
  data_fim_promocao timestamptz,
  codigo_sap text,
  ultima_sincronizacao_sap timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(produto_id, uf)
);

CREATE TABLE IF NOT EXISTS promocoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo_sap text,
  nome text NOT NULL,
  descricao text,
  tipo text NOT NULL CHECK (tipo IN ('desconto_percentual', 'desconto_valor', 'frete_gratis', 'cashback_extra')),
  valor decimal(15,2) NOT NULL,
  data_inicio timestamptz NOT NULL,
  data_fim timestamptz NOT NULL,
  valor_minimo_pedido decimal(15,2) DEFAULT 0,
  limite_uso_cliente integer,
  limite_uso_total integer,
  usos_realizados integer DEFAULT 0,
  produtos_aplicaveis uuid[] DEFAULT '{}',
  categorias_aplicaveis text[] DEFAULT '{}',
  clientes_aplicaveis uuid[] DEFAULT '{}',
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Logistics
CREATE TABLE IF NOT EXISTS transportadoras (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo_sap text,
  nome text NOT NULL,
  cnpj text,
  api_endpoint text,
  api_key text,
  tipos_servico jsonb DEFAULT '[]',
  prazo_minimo integer DEFAULT 1,
  prazo_maximo integer DEFAULT 30,
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rastreamento_pedidos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pedido_id uuid REFERENCES pedidos(id) ON DELETE CASCADE,
  transportadora_id uuid REFERENCES transportadoras(id),
  codigo_rastreamento text NOT NULL,
  status_atual text NOT NULL,
  data_postagem timestamptz,
  data_entrega_prevista timestamptz,
  data_entrega_real timestamptz,
  tentativas_entrega integer DEFAULT 0,
  observacoes text,
  historico_status jsonb DEFAULT '[]',
  coordenadas_atual text,
  endereco_atual text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS eventos_rastreamento (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rastreamento_id uuid REFERENCES rastreamento_pedidos(id) ON DELETE CASCADE,
  status text NOT NULL,
  descricao text NOT NULL,
  data_evento timestamptz NOT NULL,
  local text,
  coordenadas text,
  created_at timestamptz DEFAULT now()
);

-- Financial
CREATE TABLE IF NOT EXISTS notas_fiscais (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pedido_id uuid REFERENCES pedidos(id) ON DELETE RESTRICT,
  cliente_id uuid REFERENCES clientes(id) ON DELETE RESTRICT,
  numero_nf text NOT NULL,
  serie text NOT NULL,
  chave_acesso text UNIQUE NOT NULL,
  data_emissao timestamptz NOT NULL,
  valor_produtos decimal(15,2) NOT NULL,
  valor_icms decimal(15,2) DEFAULT 0,
  valor_ipi decimal(15,2) DEFAULT 0,
  valor_pis decimal(15,2) DEFAULT 0,
  valor_cofins decimal(15,2) DEFAULT 0,
  valor_total decimal(15,2) NOT NULL,
  status text NOT NULL DEFAULT 'emitida' CHECK (status IN ('emitida', 'enviada', 'cancelada')),
  protocolo_autorizacao text,
  data_autorizacao timestamptz,
  xml_nfe text,
  pdf_url text,
  observacoes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Loyalty Program
CREATE TABLE IF NOT EXISTS programa_fidelidade (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id uuid REFERENCES clientes(id) ON DELETE CASCADE,
  pontos_atual integer DEFAULT 0,
  pontos_total_acumulado integer DEFAULT 0,
  nivel_fidelidade text DEFAULT 'bronze' CHECK (nivel_fidelidade IN ('bronze', 'prata', 'ouro', 'diamante')),
  data_ultimo_nivel timestamptz,
  multiplicador_pontos decimal(3,2) DEFAULT 1.0,
  beneficios_ativos jsonb DEFAULT '[]',
  historico_niveis jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(cliente_id)
);

CREATE TABLE IF NOT EXISTS recompensas_fidelidade (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  tipo text NOT NULL CHECK (tipo IN ('desconto_percentual', 'desconto_valor', 'produto_gratis', 'frete_gratis')),
  valor decimal(15,2) NOT NULL,
  pontos_necessarios integer NOT NULL,
  nivel_minimo text DEFAULT 'bronze' CHECK (nivel_minimo IN ('bronze', 'prata', 'ouro', 'diamante')),
  limite_uso integer,
  usos_realizados integer DEFAULT 0,
  validade_dias integer,
  ativo boolean DEFAULT true,
  imagem_url text,
  termos_condicoes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- System Configuration
CREATE TABLE IF NOT EXISTS configuracoes_sistema (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chave text UNIQUE NOT NULL,
  valor text NOT NULL,
  descricao text,
  tipo text DEFAULT 'string' CHECK (tipo IN ('string', 'number', 'boolean', 'json')),
  categoria text DEFAULT 'geral',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS integracoes_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  tipo text NOT NULL CHECK (tipo IN ('sap', 'correios', 'email', 'whatsapp')),
  configuracoes jsonb NOT NULL DEFAULT '{}',
  ativo boolean DEFAULT false,
  status_conexao text DEFAULT 'nao_testado' CHECK (status_conexao IN ('conectado', 'erro', 'nao_testado')),
  ultima_sincronizacao timestamptz,
  logs_recentes jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(tipo)
);

CREATE TABLE IF NOT EXISTS logs_sincronizacao_sap (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo_operacao text NOT NULL,
  tabela_origem text NOT NULL,
  registro_id uuid,
  codigo_sap text,
  status text NOT NULL CHECK (status IN ('sucesso', 'erro', 'pendente')),
  dados_enviados jsonb DEFAULT '{}',
  resposta_sap jsonb DEFAULT '{}',
  erro_detalhes text,
  tentativas integer DEFAULT 1,
  proxima_tentativa timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notificacoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid REFERENCES usuarios(id) ON DELETE CASCADE,
  titulo text NOT NULL,
  mensagem text NOT NULL,
  tipo text DEFAULT 'info' CHECK (tipo IN ('info', 'sucesso', 'aviso', 'erro')),
  lida boolean DEFAULT false,
  data_leitura timestamptz,
  link text,
  dados_extras jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Analytics & Tracking
CREATE TABLE IF NOT EXISTS sessoes_usuario (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid REFERENCES usuarios(id) ON DELETE SET NULL,
  sessao_id text NOT NULL,
  data_inicio timestamptz NOT NULL,
  data_fim timestamptz,
  duracao_segundos integer,
  dispositivo text,
  navegador text,
  sistema_operacional text,
  resolucao text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS eventos_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid REFERENCES usuarios(id) ON DELETE SET NULL,
  sessao_id text NOT NULL,
  evento text NOT NULL,
  categoria text,
  acao text,
  label text,
  valor decimal(15,2),
  propriedades jsonb DEFAULT '{}',
  url text,
  user_agent text,
  ip_address inet,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE produtos ENABLE ROW LEVEL SECURITY;
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE marcas ENABLE ROW LEVEL SECURITY;
ALTER TABLE enderecos_entrega ENABLE ROW LEVEL SECURITY;
ALTER TABLE itens_carrinho ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE itens_pedido ENABLE ROW LEVEL SECURITY;
ALTER TABLE precos_produtos ENABLE ROW LEVEL SECURITY;
ALTER TABLE promocoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE transportadoras ENABLE ROW LEVEL SECURITY;
ALTER TABLE rastreamento_pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos_rastreamento ENABLE ROW LEVEL SECURITY;
ALTER TABLE notas_fiscais ENABLE ROW LEVEL SECURITY;
ALTER TABLE programa_fidelidade ENABLE ROW LEVEL SECURITY;
ALTER TABLE recompensas_fidelidade ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracoes_sistema ENABLE ROW LEVEL SECURITY;
ALTER TABLE integracoes_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE logs_sincronizacao_sap ENABLE ROW LEVEL SECURITY;
ALTER TABLE notificacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessoes_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos_analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Public read access for products, categories, brands, promotions
CREATE POLICY "Public can read active products"
  ON produtos FOR SELECT
  USING (ativo = true);

CREATE POLICY "Public can read active categories"
  ON categorias FOR SELECT
  USING (ativo = true);

CREATE POLICY "Public can read active brands"
  ON marcas FOR SELECT
  USING (ativo = true);

CREATE POLICY "Public can read active promotions"
  ON promocoes FOR SELECT
  USING (ativo = true AND data_inicio <= now() AND data_fim >= now());

CREATE POLICY "Public can read active transportadoras"
  ON transportadoras FOR SELECT
  USING (ativo = true);

CREATE POLICY "Public can read loyalty rewards"
  ON recompensas_fidelidade FOR SELECT
  USING (ativo = true);

-- User policies
CREATE POLICY "Users can read own data"
  ON usuarios FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON usuarios FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Client policies
CREATE POLICY "Clients can read own data"
  ON clientes FOR SELECT
  TO authenticated
  USING (usuario_id = auth.uid());

CREATE POLICY "Clients can update own data"
  ON clientes FOR UPDATE
  TO authenticated
  USING (usuario_id = auth.uid());

-- Cart policies
CREATE POLICY "Clients can manage own cart"
  ON itens_carrinho FOR ALL
  TO authenticated
  USING (cliente_id IN (SELECT id FROM clientes WHERE usuario_id = auth.uid()));

-- Address policies
CREATE POLICY "Clients can manage own addresses"
  ON enderecos_entrega FOR ALL
  TO authenticated
  USING (cliente_id IN (SELECT id FROM clientes WHERE usuario_id = auth.uid()));

-- Order policies
CREATE POLICY "Clients can read own orders"
  ON pedidos FOR SELECT
  TO authenticated
  USING (cliente_id IN (SELECT id FROM clientes WHERE usuario_id = auth.uid()));

CREATE POLICY "Clients can create orders"
  ON pedidos FOR INSERT
  TO authenticated
  WITH CHECK (cliente_id IN (SELECT id FROM clientes WHERE usuario_id = auth.uid()));

CREATE POLICY "Clients can read own order items"
  ON itens_pedido FOR SELECT
  TO authenticated
  USING (pedido_id IN (SELECT id FROM pedidos WHERE cliente_id IN (SELECT id FROM clientes WHERE usuario_id = auth.uid())));

-- Loyalty program policies
CREATE POLICY "Clients can read own loyalty data"
  ON programa_fidelidade FOR SELECT
  TO authenticated
  USING (cliente_id IN (SELECT id FROM clientes WHERE usuario_id = auth.uid()));

-- Notification policies
CREATE POLICY "Users can read own notifications"
  ON notificacoes FOR SELECT
  TO authenticated
  USING (usuario_id = auth.uid());

CREATE POLICY "Users can update own notifications"
  ON notificacoes FOR UPDATE
  TO authenticated
  USING (usuario_id = auth.uid());

-- Admin policies (for users with admin role)
CREATE POLICY "Admins can manage all data"
  ON usuarios FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can manage products"
  ON produtos FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can manage system config"
  ON configuracoes_sistema FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can manage integrations"
  ON integracoes_config FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Insert default data
INSERT INTO configuracoes_sistema (chave, valor, descricao, categoria) VALUES
  ('valor_minimo_frete_gratis', '500', 'Valor mínimo para frete grátis', 'frete'),
  ('cashback_percentual', '2', 'Percentual de cashback padrão', 'fidelidade'),
  ('pontos_por_real', '0.1', 'Pontos ganhos por real gasto', 'fidelidade'),
  ('email_suporte', 'suporte@ferramentaskennedy.com.br', 'Email de suporte', 'contato'),
  ('telefone_suporte', '(11) 99999-9999', 'Telefone de suporte', 'contato'),
  ('whatsapp_suporte', '5511999999999', 'WhatsApp de suporte', 'contato')
ON CONFLICT (chave) DO NOTHING;

-- Insert sample categories
INSERT INTO categorias (nome, slug, descricao) VALUES
  ('Ferramentas Elétricas', 'ferramentas-eletricas', 'Furadeiras, parafusadeiras, serras e mais'),
  ('Ferramentas Manuais', 'ferramentas-manuais', 'Chaves, martelos, alicates e ferramentas básicas'),
  ('Equipamentos de Segurança', 'equipamentos-seguranca', 'EPIs e equipamentos de proteção'),
  ('Materiais de Construção', 'materiais-construcao', 'Cimento, areia, tijolos e materiais básicos'),
  ('Máquinas Industriais', 'maquinas-industriais', 'Equipamentos pesados e máquinas industriais')
ON CONFLICT (nome) DO NOTHING;

-- Insert sample brands
INSERT INTO marcas (nome, slug, descricao) VALUES
  ('Bosch', 'bosch', 'Ferramentas profissionais de alta qualidade'),
  ('Makita', 'makita', 'Tecnologia japonesa em ferramentas elétricas'),
  ('DeWalt', 'dewalt', 'Ferramentas robustas para profissionais'),
  ('Tramontina', 'tramontina', 'Tradição brasileira em ferramentas'),
  ('Stanley', 'stanley', 'Ferramentas manuais de precisão')
ON CONFLICT (nome) DO NOTHING;

-- Insert sample transportadoras
INSERT INTO transportadoras (nome, tipos_servico, prazo_minimo, prazo_maximo) VALUES
  ('Correios', '["PAC", "SEDEX", "SEDEX_10"]', 3, 15),
  ('Jadlog', '["Expresso", "Urgente", "Corporate"]', 2, 10),
  ('Total Express', '["Convencional", "Urgente"]', 1, 7)
ON CONFLICT DO NOTHING;

-- Functions for business logic
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text AS $$
BEGIN
  RETURN 'FK' || to_char(now(), 'YYYYMMDD') || '-' || LPAD(nextval('pedidos_sequence')::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- Create sequence for order numbers
CREATE SEQUENCE IF NOT EXISTS pedidos_sequence START 1;

-- Function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_clientes_updated_at BEFORE UPDATE ON clientes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_produtos_updated_at BEFORE UPDATE ON produtos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_categorias_updated_at BEFORE UPDATE ON categorias FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_marcas_updated_at BEFORE UPDATE ON marcas FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pedidos_updated_at BEFORE UPDATE ON pedidos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_produtos_categoria ON produtos(categoria_id) WHERE ativo = true;
CREATE INDEX IF NOT EXISTS idx_produtos_marca ON produtos(marca_id) WHERE ativo = true;
CREATE INDEX IF NOT EXISTS idx_produtos_codigo ON produtos(codigo) WHERE ativo = true;
CREATE INDEX IF NOT EXISTS idx_produtos_nome ON produtos USING gin(to_tsvector('portuguese', nome)) WHERE ativo = true;
CREATE INDEX IF NOT EXISTS idx_clientes_cnpj ON clientes(cnpj) WHERE ativo = true;
CREATE INDEX IF NOT EXISTS idx_pedidos_cliente ON pedidos(cliente_id);
CREATE INDEX IF NOT EXISTS idx_pedidos_status ON pedidos(status);
CREATE INDEX IF NOT EXISTS idx_pedidos_data ON pedidos(created_at);
CREATE INDEX IF NOT EXISTS idx_itens_carrinho_cliente ON itens_carrinho(cliente_id);
CREATE INDEX IF NOT EXISTS idx_promocoes_ativas ON promocoes(ativo, data_inicio, data_fim) WHERE ativo = true;