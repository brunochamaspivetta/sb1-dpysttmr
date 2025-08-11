'use client'

import { supabase } from '@/lib/supabase/client'

export interface VoiceCommand {
  command: string
  parameters: Record<string, any>
  confidence: number
  action?: string
}

export interface VoiceResponse {
  success: boolean
  transcription: string
  command?: VoiceCommand
  response: string
  audioUrl?: string
}

class VoiceService {
  private recognition: any = null
  private synthesis: any = null
  private isListening = false

  constructor() {
    if (typeof window !== 'undefined') {
      // Inicializar Web Speech API
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      const SpeechSynthesis = window.speechSynthesis

      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition()
        this.recognition.continuous = false
        this.recognition.interimResults = false
        this.recognition.lang = 'pt-BR'
      }

      if (SpeechSynthesis) {
        this.synthesis = SpeechSynthesis
      }
    }
  }

  // Iniciar reconhecimento de voz
  async startListening(): Promise<VoiceResponse> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Reconhecimento de voz não suportado'))
        return
      }

      if (this.isListening) {
        reject(new Error('Já está ouvindo'))
        return
      }

      this.isListening = true

      this.recognition.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript
        const confidence = event.results[0][0].confidence

        try {
          const response = await this.processVoiceInput(transcript, confidence)
          this.isListening = false
          resolve(response)
        } catch (error) {
          this.isListening = false
          reject(error)
        }
      }

      this.recognition.onerror = (event: any) => {
        this.isListening = false
        reject(new Error(`Erro no reconhecimento: ${event.error}`))
      }

      this.recognition.onend = () => {
        this.isListening = false
      }

      this.recognition.start()
    })
  }

  // Parar reconhecimento
  stopListening(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop()
      this.isListening = false
    }
  }

  // Processar entrada de voz
  private async processVoiceInput(
    transcript: string,
    confidence: number
  ): Promise<VoiceResponse> {
    try {
      // Detectar comando
      const command = this.detectVoiceCommand(transcript)
      
      // Executar ação se comando foi detectado
      let response = 'Não entendi o comando. Pode repetir?'
      let actionResult = null

      if (command && command.confidence > 0.6) {
        actionResult = await this.executeVoiceCommand(command)
        response = this.generateVoiceResponse(command, actionResult)
      }

      // Salvar no banco de dados
      await this.saveVoiceInteraction(transcript, command, confidence, actionResult)

      return {
        success: true,
        transcription: transcript,
        command,
        response
      }
    } catch (error) {
      console.error('Erro ao processar voz:', error)
      return {
        success: false,
        transcription: transcript,
        response: 'Desculpe, ocorreu um erro ao processar seu comando.'
      }
    }
  }

  // Detectar comando de voz
  private detectVoiceCommand(transcript: string): VoiceCommand | null {
    const lowerTranscript = transcript.toLowerCase()

    // Padrões de comandos
    const commandPatterns = [
      {
        pattern: /buscar?\s+(.+)/,
        command: 'buscar_produto',
        extract: (match: RegExpMatchArray) => ({ termo: match[1] }),
        confidence: 0.9
      },
      {
        pattern: /adicionar?\s+(.+)\s+ao\s+carrinho/,
        command: 'adicionar_carrinho',
        extract: (match: RegExpMatchArray) => ({ produto: match[1] }),
        confidence: 0.85
      },
      {
        pattern: /qual\s+(?:é\s+)?o\s+preço\s+(?:do?\s+)?(.+)/,
        command: 'consultar_preco',
        extract: (match: RegExpMatchArray) => ({ produto: match[1] }),
        confidence: 0.8
      },
      {
        pattern: /(?:tem|há)\s+(.+)\s+em\s+estoque/,
        command: 'verificar_estoque',
        extract: (match: RegExpMatchArray) => ({ produto: match[1] }),
        confidence: 0.8
      },
      {
        pattern: /meus?\s+pedidos?/,
        command: 'listar_pedidos',
        extract: () => ({}),
        confidence: 0.9
      },
      {
        pattern: /finalizar?\s+(?:compra|pedido)/,
        command: 'finalizar_pedido',
        extract: () => ({}),
        confidence: 0.85
      },
      {
        pattern: /limpar?\s+carrinho/,
        command: 'limpar_carrinho',
        extract: () => ({}),
        confidence: 0.9
      },
      {
        pattern: /ajuda|help/,
        command: 'ajuda',
        extract: () => ({}),
        confidence: 0.95
      }
    ]

    for (const pattern of commandPatterns) {
      const match = lowerTranscript.match(pattern.pattern)
      if (match) {
        return {
          command: pattern.command,
          parameters: pattern.extract(match),
          confidence: pattern.confidence,
          action: pattern.command
        }
      }
    }

    return null
  }

  // Executar comando de voz
  private async executeVoiceCommand(command: VoiceCommand): Promise<any> {
    try {
      switch (command.command) {
        case 'buscar_produto':
          return await this.searchProducts(command.parameters.termo)
        
        case 'adicionar_carrinho':
          return await this.addToCart(command.parameters.produto)
        
        case 'consultar_preco':
          return await this.getProductPrice(command.parameters.produto)
        
        case 'verificar_estoque':
          return await this.checkStock(command.parameters.produto)
        
        case 'listar_pedidos':
          return await this.listOrders()
        
        case 'finalizar_pedido':
          return await this.finalizeOrder()
        
        case 'limpar_carrinho':
          return await this.clearCart()
        
        case 'ajuda':
          return this.getHelpInfo()
        
        default:
          return { error: 'Comando não reconhecido' }
      }
    } catch (error) {
      console.error('Erro ao executar comando:', error)
      return { error: error.message }
    }
  }

  // Gerar resposta de voz
  private generateVoiceResponse(command: VoiceCommand, result: any): string {
    if (result?.error) {
      return `Desculpe, ${result.error}`
    }

    switch (command.command) {
      case 'buscar_produto':
        return result?.produtos?.length > 0
          ? `Encontrei ${result.produtos.length} produtos. O primeiro é ${result.produtos[0].nome}.`
          : 'Não encontrei produtos com esse termo.'
      
      case 'adicionar_carrinho':
        return result?.success
          ? `${result.produto} foi adicionado ao carrinho.`
          : 'Não consegui adicionar o produto ao carrinho.'
      
      case 'consultar_preco':
        return result?.preco
          ? `O preço é ${result.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}.`
          : 'Não encontrei o preço deste produto.'
      
      case 'verificar_estoque':
        return result?.estoque !== undefined
          ? `Temos ${result.estoque} unidades em estoque.`
          : 'Não consegui verificar o estoque.'
      
      case 'listar_pedidos':
        return result?.pedidos?.length > 0
          ? `Você tem ${result.pedidos.length} pedidos. O mais recente é o número ${result.pedidos[0].numero}.`
          : 'Você não tem pedidos.'
      
      case 'finalizar_pedido':
        return result?.success
          ? 'Pedido finalizado com sucesso!'
          : 'Não foi possível finalizar o pedido.'
      
      case 'limpar_carrinho':
        return 'Carrinho limpo com sucesso.'
      
      case 'ajuda':
        return 'Posso ajudar você a buscar produtos, verificar preços, adicionar ao carrinho, consultar pedidos e muito mais. O que você gostaria de fazer?'
      
      default:
        return 'Comando executado.'
    }
  }

  // Falar resposta
  async speak(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synthesis) {
        reject(new Error('Síntese de voz não suportada'))
        return
      }

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'pt-BR'
      utterance.rate = 0.9
      utterance.pitch = 1

      utterance.onend = () => resolve()
      utterance.onerror = (error) => reject(error)

      this.synthesis.speak(utterance)
    })
  }

  // Implementações dos comandos (simplificadas)
  private async searchProducts(termo: string): Promise<any> {
    const { data, error } = await supabase
      .from('produtos')
      .select('id, nome, codigo, preco_base')
      .ilike('nome', `%${termo}%`)
      .eq('ativo', true)
      .limit(5)

    if (error) throw error
    return { produtos: data || [] }
  }

  private async addToCart(produtoNome: string): Promise<any> {
    // Buscar produto por nome
    const { data: produtos } = await supabase
      .from('produtos')
      .select('id, nome')
      .ilike('nome', `%${produtoNome}%`)
      .eq('ativo', true)
      .limit(1)

    if (!produtos || produtos.length === 0) {
      return { error: 'Produto não encontrado' }
    }

    // Simular adição ao carrinho
    return { success: true, produto: produtos[0].nome }
  }

  private async getProductPrice(produtoNome: string): Promise<any> {
    const { data: produtos } = await supabase
      .from('produtos')
      .select('preco_base')
      .ilike('nome', `%${produtoNome}%`)
      .eq('ativo', true)
      .limit(1)

    if (!produtos || produtos.length === 0) {
      return { error: 'Produto não encontrado' }
    }

    return { preco: produtos[0].preco_base }
  }

  private async checkStock(produtoNome: string): Promise<any> {
    const { data: produtos } = await supabase
      .from('produtos')
      .select('estoque_atual')
      .ilike('nome', `%${produtoNome}%`)
      .eq('ativo', true)
      .limit(1)

    if (!produtos || produtos.length === 0) {
      return { error: 'Produto não encontrado' }
    }

    return { estoque: produtos[0].estoque_atual }
  }

  private async listOrders(): Promise<any> {
    // Implementar busca de pedidos
    return { pedidos: [] }
  }

  private async finalizeOrder(): Promise<any> {
    // Implementar finalização de pedido
    return { success: false, error: 'Funcionalidade em desenvolvimento' }
  }

  private async clearCart(): Promise<any> {
    // Implementar limpeza do carrinho
    return { success: true }
  }

  private getHelpInfo(): any {
    return {
      comandos: [
        'Buscar [produto]',
        'Adicionar [produto] ao carrinho',
        'Qual o preço do [produto]',
        'Tem [produto] em estoque',
        'Meus pedidos',
        'Finalizar pedido',
        'Limpar carrinho'
      ]
    }
  }

  // Salvar interação de voz
  private async saveVoiceInteraction(
    transcript: string,
    command: VoiceCommand | null,
    confidence: number,
    result: any
  ): Promise<void> {
    try {
      await supabase
        .from('reconhecimento_voz')
        .insert({
          transcricao: transcript,
          comando_detectado: command?.command,
          parametros_comando: command?.parameters || {},
          confianca: confidence * 100,
          acao_executada: command?.action,
          resultado_acao: result || {},
          duracao_segundos: 3 // Placeholder
        })
    } catch (error) {
      console.error('Erro ao salvar interação de voz:', error)
    }
  }
}

export const voiceService = new VoiceService()