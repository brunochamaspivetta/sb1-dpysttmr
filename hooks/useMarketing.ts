'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

interface CampanhaMarketing {
  id: string
  nome: string
  descricao: string | null
  tipo: 'email' | 'sms' | 'whatsapp' | 'push'
  status: 'rascunho' | 'ativa' | 'pausada' | 'finalizada'
  template_id: string | null
  segmento_alvo: any
  configuracoes: any
  metricas: any
  data_inicio: string | null
  data_fim: string | null
  created_at: string
}

interface TemplateEmail {
  id: string
  nome: string
  assunto: string
  conteudo_html: string
  conteudo_texto: string | null
  variaveis: string[]
  categoria: string | null
  ativo: boolean
}

interface AutomacaoMarketing {
  id: string
  nome: string
  descricao: string | null
  trigger_evento: string
  trigger_condicoes: any
  acoes: any[]
  ativo: boolean
  estatisticas: any
}

export function useMarketing() {
  const { usuario } = useAuth()
  const [campanhas, setCampanhas] = useState<CampanhaMarketing[]>([])
  const [templates, setTemplates] = useState<TemplateEmail[]>([])
  const [automacoes, setAutomacoes] = useState<AutomacaoMarketing[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Buscar campanhas
  const fetchCampanhas = async () => {
    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('campanhas_marketing')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setCampanhas(data || [])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar campanhas'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Buscar templates
  const fetchTemplates = async () => {
    try {
      const { data, error } = await supabase
        .from('templates_email')
        .select('*')
        .eq('ativo', true)
        .order('nome')

      if (error) throw error

      setTemplates(data || [])
    } catch (err) {
      console.error('Erro ao buscar templates:', err)
    }
  }

  // Buscar automações
  const fetchAutomacoes = async () => {
    try {
      const { data, error } = await supabase
        .from('automacoes_marketing')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setAutomacoes(data || [])
    } catch (err) {
      console.error('Erro ao buscar automações:', err)
    }
  }

  // Criar campanha
  const criarCampanha = async (campanhaData: {
    nome: string
    descricao?: string
    tipo: 'email' | 'sms' | 'whatsapp' | 'push'
    template_id?: string
    segmento_alvo: any
    configuracoes?: any
    data_inicio?: string
    data_fim?: string
  }) => {
    if (!usuario) return

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('campanhas_marketing')
        .insert({
          ...campanhaData,
          criado_por: usuario.id,
          status: 'rascunho'
        })
        .select()
        .single()

      if (error) throw error

      toast.success('Campanha criada com sucesso')
      await fetchCampanhas()

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar campanha'
      setError(errorMessage)
      toast.error(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Ativar campanha
  const ativarCampanha = async (campanhaId: string) => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('campanhas_marketing')
        .update({ 
          status: 'ativa',
          data_inicio: new Date().toISOString()
        })
        .eq('id', campanhaId)

      if (error) throw error

      // Processar envios da campanha
      await processarEnviosCampanha(campanhaId)

      toast.success('Campanha ativada com sucesso')
      await fetchCampanhas()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao ativar campanha'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Processar envios da campanha
  const processarEnviosCampanha = async (campanhaId: string) => {
    try {
      // Buscar dados da campanha
      const { data: campanha, error: campanhaError } = await supabase
        .from('campanhas_marketing')
        .select('*')
        .eq('id', campanhaId)
        .single()

      if (campanhaError) throw campanhaError

      // Buscar clientes do segmento alvo
      const clientes = await buscarClientesSegmento(campanha.segmento_alvo)

      // Buscar template se especificado
      let template = null
      if (campanha.template_id) {
        const { data: templateData } = await supabase
          .from('templates_email')
          .select('*')
          .eq('id', campanha.template_id)
          .single()
        
        template = templateData
      }

      // Criar envios para cada cliente
      const envios = clientes.map(cliente => ({
        campanha_id: campanhaId,
        cliente_id: cliente.id,
        usuario_id: cliente.usuario_id,
        tipo_envio: campanha.tipo,
        destinatario: campanha.tipo === 'email' ? cliente.email_comercial || cliente.usuarios.email : cliente.telefone,
        assunto: template?.assunto || campanha.nome,
        conteudo: personalizarConteudo(template?.conteudo_html || '', cliente),
        status: 'pendente'
      }))

      const { error: enviosError } = await supabase
        .from('envios_campanha')
        .insert(envios)

      if (enviosError) throw enviosError

      // Processar envios (simulado)
      await processarFilaEnvios(campanhaId)

    } catch (err) {
      console.error('Erro ao processar envios:', err)
      throw err
    }
  }

  // Buscar clientes por segmento
  const buscarClientesSegmento = async (segmento: any): Promise<any[]> => {
    let query = supabase
      .from('clientes')
      .select(`
        *,
        usuarios (email)
      `)
      .eq('ativo', true)

    // Aplicar filtros do segmento
    if (segmento.uf && segmento.uf.length > 0) {
      query = query.in('uf', segmento.uf)
    }

    if (segmento.limite_credito_min) {
      query = query.gte('limite_credito', segmento.limite_credito_min)
    }

    if (segmento.ultima_compra_dias) {
      const dataLimite = new Date()
      dataLimite.setDate(dataLimite.getDate() - segmento.ultima_compra_dias)
      
      // Buscar clientes que compraram nos últimos X dias
      const { data: clientesComCompras } = await supabase
        .from('pedidos')
        .select('cliente_id')
        .gte('created_at', dataLimite.toISOString())
        .eq('status', 'entregue')

      if (clientesComCompras) {
        const clienteIds = clientesComCompras.map(p => p.cliente_id)
        query = query.in('id', clienteIds)
      }
    }

    const { data, error } = await query

    if (error) {
      console.error('Erro ao buscar clientes:', error)
      return []
    }

    return data || []
  }

  // Personalizar conteúdo do template
  const personalizarConteudo = (conteudo: string, cliente: any): string => {
    return conteudo
      .replace(/\{\{nome\}\}/g, cliente.razao_social)
      .replace(/\{\{email\}\}/g, cliente.usuarios?.email || '')
      .replace(/\{\{cnpj\}\}/g, cliente.cnpj)
      .replace(/\{\{cidade\}\}/g, cliente.cidade)
      .replace(/\{\{uf\}\}/g, cliente.uf)
  }

  // Processar fila de envios (simulado)
  const processarFilaEnvios = async (campanhaId: string) => {
    // Simular processamento de envios
    // Em produção, isso seria feito por um worker/queue
    
    const { data: envios } = await supabase
      .from('envios_campanha')
      .select('*')
      .eq('campanha_id', campanhaId)
      .eq('status', 'pendente')
      .limit(10) // Processar em lotes

    if (envios) {
      for (const envio of envios) {
        try {
          // Simular envio
          await simularEnvio(envio)
          
          // Atualizar status
          await supabase
            .from('envios_campanha')
            .update({
              status: 'enviado',
              data_envio: new Date().toISOString()
            })
            .eq('id', envio.id)

        } catch (err) {
          // Marcar como erro
          await supabase
            .from('envios_campanha')
            .update({
              status: 'erro',
              erro_detalhes: err instanceof Error ? err.message : 'Erro desconhecido'
            })
            .eq('id', envio.id)
        }
      }
    }
  }

  // Simular envio (placeholder para integração real)
  const simularEnvio = async (envio: any) => {
    // Simular delay de envio
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Em produção, aqui seria a integração com:
    // - SendGrid/Mailgun para email
    // - Twilio para SMS
    // - WhatsApp Business API
    // - Firebase/OneSignal para push notifications
    
    console.log(`Enviando ${envio.tipo_envio} para ${envio.destinatario}`)
  }

  // Criar template de email
  const criarTemplate = async (templateData: {
    nome: string
    assunto: string
    conteudo_html: string
    conteudo_texto?: string
    categoria?: string
    variaveis?: string[]
  }) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('templates_email')
        .insert(templateData)
        .select()
        .single()

      if (error) throw error

      toast.success('Template criado com sucesso')
      await fetchTemplates()

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar template'
      setError(errorMessage)
      toast.error(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Criar automação
  const criarAutomacao = async (automacaoData: {
    nome: string
    descricao?: string
    trigger_evento: string
    trigger_condicoes: any
    acoes: any[]
  }) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('automacoes_marketing')
        .insert({
          ...automacaoData,
          ativo: true
        })
        .select()
        .single()

      if (error) throw error

      toast.success('Automação criada com sucesso')
      await fetchAutomacoes()

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar automação'
      setError(errorMessage)
      toast.error(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Obter métricas da campanha
  const obterMetricasCampanha = async (campanhaId: string) => {
    try {
      const { data, error } = await supabase
        .from('envios_campanha')
        .select('status, data_envio, data_entrega, data_abertura, data_clique')
        .eq('campanha_id', campanhaId)

      if (error) throw error

      const metricas = {
        total_envios: data.length,
        enviados: data.filter(e => e.status === 'enviado').length,
        entregues: data.filter(e => e.status === 'entregue').length,
        abertos: data.filter(e => e.data_abertura).length,
        cliques: data.filter(e => e.data_clique).length,
        erros: data.filter(e => e.status === 'erro').length
      }

      metricas.taxa_entrega = metricas.enviados > 0 ? (metricas.entregues / metricas.enviados) * 100 : 0
      metricas.taxa_abertura = metricas.entregues > 0 ? (metricas.abertos / metricas.entregues) * 100 : 0
      metricas.taxa_clique = metricas.abertos > 0 ? (metricas.cliques / metricas.abertos) * 100 : 0

      return metricas
    } catch (err) {
      console.error('Erro ao obter métricas:', err)
      return null
    }
  }

  useEffect(() => {
    fetchCampanhas()
    fetchTemplates()
    fetchAutomacoes()
  }, [])

  return {
    campanhas,
    templates,
    automacoes,
    loading,
    error,
    criarCampanha,
    ativarCampanha,
    criarTemplate,
    criarAutomacao,
    obterMetricasCampanha,
    refetch: () => {
      fetchCampanhas()
      fetchTemplates()
      fetchAutomacoes()
    }
  }
}