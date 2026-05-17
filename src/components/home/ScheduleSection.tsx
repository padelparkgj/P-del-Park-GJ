import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Clock, DollarSign } from 'lucide-react'

const schedule = [
  { day: 'Lunes – Viernes', hours: '7:00 AM – 10:00 PM', price: '$200 / hora' },
  { day: 'Sábado', hours: '7:00 AM – 9:00 PM', price: '$250 / hora' },
  { day: 'Domingo', hours: '8:00 AM – 8:00 PM', price: '$250 / hora' },
]

const courts = [
  { name: 'Cancha 1', type: 'Césped sintético', features: ['Iluminación LED', 'Vidrios panorámicos'] },
  { name: 'Cancha 2', type: 'Césped sintético', features: ['Iluminación LED', 'Vidrios panorámicos'] },
  { name: 'Cancha 3', type: 'Césped sintético', features: ['Iluminación LED', 'Vista jardín'] },
]

export function ScheduleSection() {
  return (
    <section className="py-24 bg-brand-navy-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold uppercase tracking-widest">
            Horarios y precios
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            ¿Cuándo <span className="text-brand-green">jugamos?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Schedule */}
          <div>
            <h3 className="text-white font-bold text-xl mb-5 flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-green" />
              Horarios de apertura
            </h3>
            <div className="space-y-3">
              {schedule.map((s) => (
                <div
                  key={s.day}
                  className="flex items-center justify-between p-4 rounded-xl bg-brand-navy border border-white/10"
                >
                  <div>
                    <p className="text-white font-semibold text-sm">{s.day}</p>
                    <p className="text-white/50 text-xs mt-0.5">{s.hours}</p>
                  </div>
                  <span className="text-brand-green font-bold text-sm">{s.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Courts */}
          <div>
            <h3 className="text-white font-bold text-xl mb-5 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-brand-green" />
              Nuestras canchas
            </h3>
            <div className="space-y-3">
              {courts.map((court) => (
                <div
                  key={court.name}
                  className="p-4 rounded-xl bg-brand-navy border border-white/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white font-semibold">{court.name}</p>
                    <span className="text-xs text-brand-green border border-brand-green/30 rounded-full px-2 py-0.5">
                      {court.type}
                    </span>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    {court.features.map((f) => (
                      <span key={f} className="text-xs text-white/50">• {f}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <Button size="lg" asChild>
            <Link href="/auth/registro">Reservar ahora</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
