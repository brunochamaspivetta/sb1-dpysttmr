'use client'

import { supabase } from '@/lib/supabase/client'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  metadata?: any
}

export interface ChatbotResponse {
  message: string
  intent?: string
  entities?: Record<string, any>
  actions?: string[]
  confidence?: number
}

class ChatbotService {
  private apiKey: string | null = null
  private baseUrl = 'https://api.openai.com/v1'

  constructor() {
    // Em produção, a API key seria configurada no servidor
    this.apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || null
  }

  async sendMessage(
    message: string,
    sessionId: string,
    clienteId?: string,
    context?: any
  ): Promise<ChatbotResponse> {
    try {
      // Salvar mensagem do usuário
      await this.saveMessage(sessionId, message, 'user', clienteId)

      // Buscar contexto da conversa
      const conversationContext = await this.getConversationContext(sessionId)

      // Preparar prompt com contexto do e-commerce B2B
      const systemPrompt = this.buildSystemPrompt(context)
      const userPrompt = this.buildUserPrompt(message, conversationContext)

      // Chamar API do OpenAI (simulado)
      const response = await this.callOpenAI(systemPrompt, userPrompt)

      // Processar resposta e extrair intenções
      const processedResponse = await this.processResponse(response, message)

      // Salvar resposta do bot
      await this.saveMessage(
        sessionId, 
        processedResponse.message, 
        'assistant', 
        clienteId,
        {
          intent: processedResponse.intent,
          entities: processedResponse.entities,
          confidence: processedResponse.confidence
        }
      )

      // Executar ações se necessário
      if (processedResponse.actions && processedResponse.actions.length > 0) {
        await this.executeActions(processedResponse.actions, processedResponse.entities, clienteId)
      }

      return processedResponse
    } catch (error) {
      console.error('Erro no chatbot:', error)
      
      const fallbackResponse = {
        message: 'Desculpe, estou com dificuldades técnicas no momento. Posso ajudá-lo de outra forma?',
        intent: 'error',
        confidence: 0
      }

      await this.saveMessage(sessionId, fallbackResponse.message, 'assistant', clienteId)
      return fallbackResponse
    }
  }

  private buildSystemPrompt(context?: any): string {
    return `
Você é um assistente virtual especializado em e-commerce B2B para a empresa Ferramentas Kennedy.

CONTEXTO DA EMPRESA:
- Empresa: Ferramentas Kennedy
- Segmento: Atacado de ferramentas profissionais
- Público: Empresas e profissionais
- Produtos: Ferramentas, equipamentos, materiais de construção

SUAS CAPACIDADES:
1. Consultar produtos e preços
2. Verificar estoque e disponibilidade
3. Ajudar com pedidos e carrinho
4. Fornecer informações sobre entregas
5. Esclarecer dúvidas sobre pagamentos
6. Orientar sobre promoções e cashback

DIRETRIZES:
- Seja profissional mas amigável
- Foque em soluções práticas
- Sempre confirme informações importantes
- Ofereça alternativas quando possível
- Use linguagem clara e objetiva

CONTEXTO ATUAL: ${JSON.stringify(context || {})}
`
  }

  private buildUserPrompt(message: string, context: any[]): string {
    const contextStr = context.length > 0 
      ? `\nCONTEXTO DA CONVERSA:\n${context.map(c => `${c.role}: ${c.content}`).join('\n')}`
      : ''

    return `${contextStr}\n\nUSUÁRIO: ${message}`
  }

  private async callOpenAI(systemPrompt: string, userPrompt: string): Promise<string> {
    try {
      // Verificar se API key está configurada
      if (!this.apiKey) {
        console.log('OpenAI API key não configurada, usando respostas simuladas')
        return this.getSimulatedResponse()
      }

      // Fazer chamada real para OpenAI com timeout
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: 150,
          temperature: 0.7
        }),
        signal: AbortSignal.timeout(10000) // 10 second timeout
      })

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`)
      }

      const data = await response.json()
      return data.choices[0]?.message?.content || this.getSimulatedResponse()
    } catch (error) {
      console.error('Erro na chamada OpenAI:', error)
      return this.getSimulatedResponse()
    }
  }

  private getSimulatedResponse(): string {
    
    const responses = [
      'Olá! Como posso ajudá-lo hoje? Posso consultar produtos, verificar preços ou ajudar com seu pedido.',
      'Claro! Vou verificar isso para você. Um momento...',
      'Encontrei algumas opções que podem interessar. Gostaria que eu mostre os detalhes?',
      'Perfeito! Vou adicionar isso ao seu carrinho. Precisa de mais alguma coisa?',
      'Entendi sua necessidade. Deixe-me buscar as melhores opções disponíveis.',
      'Essa é uma ótima escolha! Este produto tem excelente qualidade e está com um preço especial.',
      'Posso ajudar com informações sobre entrega, formas de pagamento ou qualquer dúvida sobre produtos.'
    ]

    return responses[Math.floor(Math.random() * responses.length)]
  }

  private async processResponse(response: string, originalMessage: string): Promise<ChatbotResponse> {
    // Análise simples de intenções (em produção seria NLP avançado)
    const intents = this.detectIntent(originalMessage)
    const entities = this.extractEntities(originalMessage)
    const actions = this.determineActions(intents, entities)

    return {
      message: response,
      intent: intents[0]?.name || 'general',
      entities,
      actions,
      confidence: intents[0]?.confidence || 0.8
    }
  }

  private detectIntent(message: string): Array<{name: string, confidence: number}> {
    const lowerMessage = message.toLowerCase()
    
    const intentPatterns = [
      { name: 'buscar_produto', patterns: ['buscar', 'procurar', 'produto', 'ferramenta'], confidence: 0.9 },
      { name: 'consultar_preco', patterns: ['preço', 'valor', 'custa', 'quanto'], confidence: 0.85 },
      { name: 'verificar_estoque', patterns: ['estoque', 'disponível', 'tem'], confidence: 0.8 },
      { name: 'adicionar_carrinho', patterns: ['carrinho', 'adicionar', 'comprar'], confidence: 0.9 },
      { name: 'consultar_pedido', patterns: ['pedido', 'status', 'acompanhar'], confidence: 0.85 },
      { name: 'informacao_entrega', patterns: ['entrega', 'frete', 'prazo'], confidence: 0.8 },
      { name: 'ajuda_pagamento', patterns: ['pagamento', 'pagar', 'forma'], confidence: 0.8 },
      { name: 'promocoes', patterns: ['promoção', 'desconto', 'oferta'], confidence: 0.75 }
    ]

    const detectedIntents = intentPatterns
      .filter(intent => 
        intent.patterns.some(pattern => lowerMessage.includes(pattern))
      )
      .sort((a, b) => b.confidence - a.confidence)

    return detectedIntents.length > 0 ? detectedIntents : [{ name: 'general', confidence: 0.5 }]
  }

  private extractEntities(message: string): Record<string, any> {
    const entities: Record<string, any> = {}
    
    // Extrair números (possíveis quantidades ou códigos)
    const numbers = message.match(/\d+/g)
    if (numbers) {
      entities.numbers = numbers.map(n => parseInt(n))
    }

    // Extrair possíveis códigos de produto (padrão simples)
    const productCodes = message.match(/[A-Z]{2,}\d{3,}/g)
    if (productCodes) {
      entities.product_codes = productCodes
    }

    // Extrair valores monetários
    const money = message.match(/R\$\s*\d+(?:,\d{2})?/g)
    if (money) {
      entities.money = money
    }

    return entities
  }

  private determineActions(
    intents: Array<{name: string, confidence: number}>, 
    entities: Record<string, any>
  ): string[] {
    const actions: string[] = []
    const primaryIntent = intents[0]?.name

    switch (primaryIntent) {
      case 'buscar_produto':
        actions.push('search_products')
        break
      case 'consultar_preco':
        actions.push('get_price')
        break
      case 'verificar_estoque':
        actions.push('check_stock')
        break
      case 'adicionar_carrinho':
        actions.push('add_to_cart')
        break
      case 'consultar_pedido':
        actions.push('get_order_status')
        break
    }

    return actions
  }

  private async executeActions(
    actions: string[], 
    entities: Record<string, any>, 
    clienteId?: string
  ): Promise<void> {
    for (const action of actions) {
      try {
        switch (action) {
          case 'search_products':
            await this.searchProducts(entities, clienteId)
            break
          case 'get_price':
            await this.getProductPrice(entities, clienteId)
            break
          case 'check_stock':
            await this.checkStock(entities, clienteId)
            break
          case 'add_to_cart':
            await this.addToCart(entities, clienteId)
            break
          case 'get_order_status':
            await this.getOrderStatus(entities, clienteId)
            break
        }
      } catch (error) {
        console.error(`Erro ao executar ação ${action}:`, error)
      }
    }
  }

  private async searchProducts(entities: Record<string, any>, clienteId?: string) {
    // Implementar busca de produtos
    console.log('Buscando produtos:', entities)
  }

  private async getProductPrice(entities: Record<string, any>, clienteId?: string) {
    // Implementar consulta de preços
    console.log('Consultando preços:', entities)
  }

  private async checkStock(entities: Record<string, any>, clienteId?: string) {
    // Implementar verificação de estoque
    console.log('Verificando estoque:', entities)
  }

  private async addToCart(entities: Record<string, any>, clienteId?: string) {
    // Implementar adição ao carrinho
    console.log('Adicionando ao carrinho:', entities)
  }

  private async getOrderStatus(entities: Record<string, any>, clienteId?: string) {
    // Implementar consulta de pedidos
    console.log('Consultando pedidos:', entities)
  }

  private async saveMessage(
    sessionId: string,
    content: string,
    role: 'user' | 'assistant',
    clienteId?: string,
    metadata?: any
  ): Promise<void> {
    try {
      await supabase
        .from('chatbot_conversas')
        .insert({
          sessao_id: sessionId,
          cliente_id: clienteId,
          mensagem_usuario: role === 'user' ? content : '',
          resposta_bot: role === 'assistant' ? content : '',
          intencao_detectada: metadata?.intent,
          entidades_extraidas: metadata?.entities || {},
          confianca_intencao: metadata?.confidence,
          contexto_conversa: metadata || {},
          tempo_resposta_ms: 1500 // Placeholder
        })
    } catch (error) {
      console.error('Erro ao salvar mensagem:', error)
    }
  }

  private async getConversationContext(sessionId: string): Promise<any[]> {
    try {
      const { data, error } = await supabase
        .from('chatbot_conversas')
        .select('mensagem_usuario, resposta_bot, created_at')
        .eq('sessao_id', sessionId)
        .order('created_at', { ascending: true })
        .limit(10) // Últimas 10 mensagens

      if (error) throw error

      const context: any[] = []
      data?.forEach(conv => {
        if (conv.mensagem_usuario) {
          context.push({ role: 'user', content: conv.mensagem_usuario })
        }
        if (conv.resposta_bot) {
          context.push({ role: 'assistant', content: conv.resposta_bot })
        }
      })

      return context
    } catch (error) {
      console.error('Erro ao buscar contexto:', error)
      return []
    }
  }
}

// Instância singleton
export const chatbotService = new ChatbotService()