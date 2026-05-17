import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pádel Park Gran Jardín | León, Guanajuato',
  description:
    'El club de pádel más moderno de León. Reserva tu cancha, participa en torneos y disfruta del mejor ambiente deportivo en Gran Jardín.',
  keywords: 'pádel, padel, León, Guanajuato, Gran Jardín, canchas, torneos, reservas',
  openGraph: {
    title: 'Pádel Park Gran Jardín',
    description: 'El club de pádel más moderno de León, Guanajuato.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.className} antialiased bg-brand-navy min-h-screen`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
