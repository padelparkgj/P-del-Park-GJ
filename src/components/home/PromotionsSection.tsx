'use client'

import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Tag } from 'lucide-react'

// Mock data — se reemplaza con Supabase
const promotions = [
  {
    id: '1',
    title: 'Curso de Verano para Niños',
    description: 'De lunes a viernes, 9:00 AM – 1:00 PM. Para niños y niñas de 5 a 12 años.',
    image: '/images/flyer-verano.jpg',
    badge: 'Nuevo',
  },
  {
    id: '2',
    title: '2x1 en canchas — Martes',
    description: 'Todos los martes reserva 2 horas y paga solo 1. Aplica reservas antes de las 6 PM.',
    image: null,
    badge: 'Promoción',
  },
  {
    id: '3',
    title: 'Membresía Mensual',
    description: '10 horas de cancha al mes con 20% de descuento. Incluye acceso a torneos internos.',
    image: null,
    badge: 'Membresía',
  },
]

export function PromotionsSection() {
  return (
    <section className="py-24 bg-brand-navy">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold uppercase tracking-widest">
            Promociones
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Ofertas <span className="text-brand-green">especiales</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Aprovecha nuestras promociones y consigue el mejor precio para jugar pádel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {promotions.map((promo, i) => (
            <div
              key={promo.id}
              className="group rounded-2xl bg-brand-navy-light border border-white/10 hover:border-brand-green/30 overflow-hidden transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image or gradient placeholder */}
              <div className="relative h-48">
                {promo.image ? (
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-cover"
                    onError={() => {}}
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{
                      background: i === 1
                        ? 'linear-gradient(135deg, #0D1B4B 0%, #162058 100%)'
                        : 'linear-gradient(135deg, #162058 0%, #1a2870 100%)',
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Tag className="w-16 h-16 text-brand-green/20" />
                    </div>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <Badge className="bg-brand-green text-brand-navy text-xs font-bold">
                    {promo.badge}
                  </Badge>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-2">{promo.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{promo.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
