import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ferramentas Kennedy B2B',
  description: 'Plataforma B2B para atacado de ferramentas profissionais',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="font-sans">{children}</body>
    </html>
  )
}