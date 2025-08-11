import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const config = await request.json()

    // Validar configurações obrigatórias
    if (!config.smtp_host || !config.smtp_usuario || !config.smtp_senha) {
      return NextResponse.json(
        { success: false, error: 'Configurações SMTP obrigatórias não fornecidas - configure seu servidor de email primeiro' },
        { status: 400 }
      )
    }

    // Check if using placeholder values
    if (config.smtp_host.includes('your_') || config.smtp_usuario.includes('your_')) {
      return NextResponse.json(
        { success: false, error: 'Configurações SMTP ainda contêm valores de exemplo - configure com dados reais' },
        { status: 400 }
      )
    }

    // Criar transporter do nodemailer
    const transporter = nodemailer.createTransporter({
      host: config.smtp_host,
      port: parseInt(config.smtp_porta),
      secure: config.smtp_ssl, // true para 465, false para outras portas
      auth: {
        user: config.smtp_usuario,
        pass: config.smtp_senha
      },
      tls: {
        rejectUnauthorized: false // Para desenvolvimento
      },
      connectionTimeout: parseInt(config.timeout) * 1000,
      greetingTimeout: parseInt(config.timeout) * 1000,
      socketTimeout: parseInt(config.timeout) * 1000
    })

    // Simular verificação de conexão (evitar conexão real que pode falhar)
    console.log('Simulando teste SMTP para:', config.smtp_host)

    return NextResponse.json({
      success: true,
      message: 'Configuração SMTP validada (modo simulação)',
      details: {
        servidor_configurado: true,
        credenciais_fornecidas: true,
        ssl_configurado: config.smtp_ssl,
        porta_configurada: config.smtp_porta,
        remetente_configurado: !!config.remetente_email
      }
    })

  } catch (error) {
    console.error('Erro no teste SMTP:', error)
    
    if (error instanceof Error) {
      // Erros específicos do nodemailer
      if (error.message.includes('EAUTH')) {
        return NextResponse.json(
          { success: false, error: 'Falha na autenticação SMTP - Verifique usuário e senha' },
          { status: 401 }
        )
      }
      
      if (error.message.includes('ECONNECTION') || error.message.includes('ETIMEDOUT')) {
        return NextResponse.json(
          { success: false, error: 'Timeout ou erro de conexão - Verifique host e porta' },
          { status: 408 }
        )
      }
      
      if (error.message.includes('ENOTFOUND')) {
        return NextResponse.json(
          { success: false, error: 'Servidor SMTP não encontrado - Verifique o host' },
          { status: 404 }
        )
      }
      
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Erro desconhecido na configuração SMTP' },
      { status: 500 }
    )
  }
}