import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Trophy, Users, ArrowRight } from 'lucide-react'

const events = [
  {
    id: '1',
    title: 'Torneo Verano 2025',
    date: '14 Jun 2025',
    category: 'Mixto',
    level: 'Todos los niveles',
    spots: '16 parejas',
    status: 'Inscripciones abiertas',
  },
  {
    id: '2',
    title: 'Copa Gran Jardín',
    date: '5 Jul 2025',
    category: 'Masculino',
    level: 'Intermedio / Avanzado',
    spots: '8 parejas',
    status: 'Próximamente',
  },
  {
    id: '3',
    title: 'Torneo Infantil',
    date: '26 Jul 2025',
    category: 'Niños 5–14',
    level: 'Principiante',
    spots: '12 niños',
    status: 'Próximamente',
  },
]

export function TournamentsSection() {
  return (
    <section className="py-24 bg-brand-navy-light">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="text-brand-green text-sm font-semibold uppercase tracking-widest">
              Eventos
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Próximos <span className="text-brand-green">torneos</span>
            </h2>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/torneos">
              Ver todos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-4 max-w-3xl">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl bg-brand-navy border border-white/10 hover:border-brand-green/30 transition-all group gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                  <Trophy className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-white font-bold">{event.title}</h3>
                  <div className="flex flex-wrap gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-white/50 text-xs">
                      <Calendar className="w-3 h-3" /> {event.date}
                    </span>
                    <span className="flex items-center gap-1 text-white/50 text-xs">
                      <Users className="w-3 h-3" /> {event.spots}
                    </span>
                    <span className="text-white/50 text-xs">{event.level}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge
                  variant={event.status === 'Inscripciones abiertas' ? 'available' : 'outline'}
                >
                  {event.status}
                </Badge>
                {event.status === 'Inscripciones abiertas' && (
                  <Button size="sm" asChild>
                    <Link href="/auth/registro">Inscribirse</Link>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
