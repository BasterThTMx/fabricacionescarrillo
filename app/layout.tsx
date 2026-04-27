import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  title: 'Proyectos y Fabricaciones Carrillo | Pailería Industrial en Saltillo',
  description: 'Pailería industrial y servicios industriales en Saltillo, México. Fabricación, soldadura, maquinado e instalaciones industriales.',
  keywords: ['pailería industrial', 'soldadura', 'fabricación', 'maquinado', 'Saltillo', 'México', 'servicios industriales'],
  authors: [{ name: 'Proyectos y Fabricaciones Carrillo' }],
  openGraph: {
    title: 'Proyectos y Fabricaciones Carrillo',
    description: 'Pailería Industrial en Saltillo',
    locale: 'es_MX',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1C1C1C',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
