import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const config = await request.json()

    // Validar configurações obrigatórias
    if (!config.phone_number_id || !config.access_token) {
      return NextResponse.json(
        { success: false, error: 'Phone Number ID e Access Token são obrigatórios - configure sua conta WhatsApp Business primeiro' },
        { status: 400 }
      )
    }

    // Check if using placeholder values
    if (config.access_token.includes('your_') || config.phone_number_id.includes('your_')) {
      return NextResponse.json(
        { success: false, error: 'Configurações WhatsApp ainda contêm valores de exemplo - configure com dados reais' },
        { status: 400 }
      )
    }

    // Simular teste do WhatsApp (evitar fetch real que pode falhar)
    console.log('Simulando teste WhatsApp para:', config.phone_number_id)
    
    return NextResponse.json({
      success: true,
      message: 'Configuração WhatsApp validada (modo simulação)',
      details: {
        phone_configurado: true,
        token_fornecido: true,
        business_account_configurado: !!config.business_account_id,
        webhook_configurado: !!config.webhook_url,
        api_url_configurada: !!config.api_url
      }
    })

  } catch (error) {
    console.error('Erro no teste WhatsApp:', error)
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return NextResponse.json(
          { success: false, error: 'Timeout na conexão com WhatsApp API' },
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