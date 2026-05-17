import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { QrCode, Star, Gift } from 'lucide-react'

export function LoyaltyBanner() {
  return (
    <section className="py-20 bg-brand-navy relative overflow-hidden">
      {/* Green glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-brand-green blur-xl" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto rounded-3xl border border-brand-green/25 bg-brand-navy-light p-10 text-center relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex justify-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center">
                <QrCode className="w-7 h-7 text-brand-green" />
              </div>
              <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center">
                <Star className="w-7 h-7 text-brand-green" />
              </div>
              <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center">
                <Gift className="w-7 h-7 text-brand-green" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Sistema de <span className="text-brand-green">Lealtad</span>
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
              Acumula puntos en cada visita, sube de nivel y canjea recompensas exclusivas.
              Tu QR personal te da acceso a todos los beneficios.
            </p>

            <div className="grid grid-cols-3 gap-6 max-w-sm mx-auto mb-8">
              {[
                { icon: '🥉', label: 'Bronce', points: '0 pts' },
                { icon: '🥈', label: 'Plata', points: '500 pts' },
                { icon: '🥇', label: 'Oro', points: '2000 pts' },
              ].map((level) => (
                <div key={level.label} className="text-center">
                  <div className="text-3xl mb-1">{level.icon}</div>
                  <div className="text-white text-sm font-semibold">{level.label}</div>
                  <div className="text-white/40 text-xs">{level.points}</div>
                </div>
              ))}
            </div>

            <Button size="lg" asChild>
              <Link href="/auth/registro">Crear cuenta gratis</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
