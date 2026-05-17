'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Calendar, ChevronDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
      {/* Background image overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-cancha.jpg"
          alt="Canchas de Pádel Park Gran Jardín"
          fill
          className="object-cover opacity-20"
          priority
          onError={() => {}}
        />
        <div className="absolute inset-0 hero-gradient opacity-90" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        {/* Logo grande */}
        <div className="flex justify-center mb-8">
          <div className="relative w-72 h-28 md:w-96 md:h-36">
            <Image
              src="/images/logo-blue.png"
              alt="Pádel Park Gran Jardín"
              fill
              className="object-contain"
              priority
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
              }}
            />
          </div>
        </div>

        {/* Fallback title if no image */}
        <div className="mb-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight uppercase leading-none">
            PÁDEL <span className="text-brand-green">PARK</span>
          </h1>
          <p className="text-brand-green text-xl md:text-2xl italic font-medium mt-2">
            Gran Jardín
          </p>
        </div>

        <p className="text-white/70 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          El club de pádel más moderno de León. Reserva tu cancha, compite en torneos
          y vive la experiencia del pádel.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="xl" asChild className="text-base font-bold">
            <Link href="/auth/registro">
              <Calendar className="w-5 h-5" />
              Reservar cancha
            </Link>
          </Button>
          <Button size="xl" variant="outline" asChild className="text-base">
            <Link href="#info">
              Conocer más
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16 max-w-md mx-auto">
          {[
            { value: '3', label: 'Canchas' },
            { value: '7AM', label: 'Abrimos' },
            { value: '10PM', label: 'Cerramos' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-black text-brand-green">{stat.value}</div>
              <div className="text-white/50 text-xs mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/40" />
      </div>
    </section>
  )
}
