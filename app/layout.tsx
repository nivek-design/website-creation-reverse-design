import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Design Reverse | Marketing Digital que Transforma Resultados',
  description:
    'Agencia de Marketing Digital em Londrina. Sites, Google Ads, Drone Marketing, Redes Sociais e IA. Desconstruindo o comum, projetando o extraordinario.',
}

export const viewport: Viewport = {
  themeColor: '#0c1222',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
