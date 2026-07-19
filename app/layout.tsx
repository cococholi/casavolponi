import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://casavolponi.com'),
  title: {
    default: 'Casa Volponi | Relojes de Lujo — Buenos Aires, Argentina',
    template: '%s | Casa Volponi',
  },
  description:
    'Casa Volponi selecciona relojes originales en Estados Unidos y los trae a la Argentina. Piezas auténticas de Seiko, Citizen, Tissot y Orient. Consultá por WhatsApp.',
  keywords: [
    'relojes de lujo',
    'relojes originales',
    'Seiko',
    'Citizen',
    'Tissot',
    'Orient',
    'Buenos Aires',
    'Argentina',
    'Casa Volponi',
  ],
  openGraph: {
    title: 'Casa Volponi | Relojes de Lujo',
    description:
      'Relojes originales cuidadosamente seleccionados en Estados Unidos, traídos a la Argentina.',
    locale: 'es_AR',
    type: 'website',
    siteName: 'Casa Volponi',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1f3a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  )
}
