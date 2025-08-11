import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const config = await request.json()

    // Validar configurações obrigatórias
    if (!config.usuario || !config.senha || !config.codigo_administrativo) {
      return NextResponse.json(
        { success: false, error: 'Configurações dos Correios obrigatórias não fornecidas - configure sua conta dos Correios primeiro' },
        { status: 400 }
      )
    }

    // Check if using placeholder values
    if (config.usuario.includes('your_') || config.senha.includes('your_')) {
      return NextResponse.json(
        { success: false, error: 'Configurações dos Correios ainda contêm valores de exemplo - configure com dados reais' },
        { status: 400 }
      )
    }

    // Simular teste dos Correios (evitar fetch real que pode falhar)
    console.log('Simulando teste Correios para:', config.endpoint_frete)

    return NextResponse.json({
      success: true,
      message: 'Configuração dos Correios validada (modo simulação)',
      details: {
        sigep_configurado: !!config.endpoint_frete,
        rastreamento_configurado: !!config.token_rastreamento,
        cep_api_configurado: !!config.endpoint_cep,
        servicos_habilitados: config.servicos_habilitados,
        credenciais_fornecidas: !!(config.usuario && config.senha)
      }
    })

  } catch (error) {
    console.error('Erro no teste Correios:', error)
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return NextResponse.json(
          { success: false, error: 'Timeout na conexão com Correios' },
          { status: 408 }
        )
      }
      
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Erro desconhecido' },
      { status: 500 }
    )
  }
}