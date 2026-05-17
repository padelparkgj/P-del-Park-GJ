import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Gift, Star, Lock } from 'lucide-react'

const userPoints = 750

const rewards = [
  { id: '1', title: '1 hora gratis en cancha', points: 500, image: '🎾', available: true },
  { id: '2', title: '20% descuento en membresía', points: 800, image: '🏷️', available: false },
  { id: '3', title: 'Kit de pádel básico', points: 1500, image: '🎁', available: false },
  { id: '4', title: 'Inscripción a torneo gratis', points: 2000, image: '🏆', available: false },
  { id: '5', title: '5 horas de cancha', points: 2500, image: '⭐', available: false },
  { id: '6', title: 'Membresía mensual completa', points: 5000, image: '💎', available: false },
]

export default function RecompensasPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">
          Mis <span className="text-brand-green">recompensas</span>
        </h1>
        <p className="text-white/50 mt-1">Canjea tus puntos por beneficios exclusivos</p>
      </div>

      {/* Points summary */}
      <div className="bg-brand-navy-light border border-brand-green/20 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-white/60 text-sm">Puntos disponibles</p>
            <p className="text-4xl font-black text-brand-green">{userPoints.toLocaleString()}</p>
          </div>
          <Star className="w-10 h-10 text-brand-green/30" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-white/50 mb-2">
            <span>Progreso a Oro (2000 pts)</span>
            <span>{userPoints} / 2000</span>
          </div>
          <Progress value={Math.round((userPoints / 2000) * 100)} />
        </div>
      </div>

      {/* Rewards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rewards.map((reward) => {
          const canRedeem = userPoints >= reward.points
          return (
            <Card
              key={reward.id}
              className={`transition-all ${
                canRedeem
                  ? 'border-brand-green/30 hover:border-brand-green/50'
                  : 'border-white/10 opacity-75'
              }`}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{reward.image}</div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-sm">{reward.title}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant={canRedeem ? 'available' : 'outline'} className="text-xs">
                        {reward.points.toLocaleString()} pts
                      </Badge>
                      {!canRedeem && (
                        <span className="text-white/30 text-xs flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          {(reward.points - userPoints).toLocaleString()} pts más
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="mt-3 w-full"
                      disabled={!canRedeem}
                      variant={canRedeem ? 'default' : 'secondary'}
                    >
                      {canRedeem ? (
                        <>
                          <Gift className="w-3 h-3" />
                          Canjear
                        </>
                      ) : (
                        'Puntos insuficientes'
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
