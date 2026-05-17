import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { QrCode, Star, Calendar, Clock, ChevronRight, Trophy, Gift } from 'lucide-react'

// Mock data — se conecta con Supabase
const mockUser = {
  name: 'Carlos López',
  points: 750,
  level: 'Plata',
  nextLevel: 'Oro',
  nextLevelPoints: 2000,
  checkins: 12,
}

const mockReservations = [
  { id: '1', court: 'Cancha 1', date: '2025-06-05', time: '7:00 PM – 8:00 PM', status: 'confirmed' },
  { id: '2', court: 'Cancha 2', date: '2025-06-08', time: '10:00 AM – 11:00 AM', status: 'confirmed' },
]

export default function DashboardPage() {
  const progress = Math.round(((mockUser.points - 500) / (mockUser.nextLevelPoints - 500)) * 100)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">
          ¡Hola, <span className="text-brand-green">{mockUser.name.split(' ')[0]}</span>! 👋
        </h1>
        <p className="text-white/50 mt-1">Bienvenido a tu panel de Pádel Park</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* QR Card */}
        <Card className="md:col-span-1 flex flex-col items-center justify-center p-6 bg-brand-navy-light border-brand-green/20">
          <div className="text-center">
            <p className="text-white/60 text-sm mb-4">Tu código QR personal</p>
            <div className="w-40 h-40 bg-white rounded-xl p-3 mx-auto flex items-center justify-center animate-pulse-green">
              <QrCode className="w-full h-full text-brand-navy" />
            </div>
            <p className="text-white/40 text-xs mt-3">Muéstralo al check-in</p>
            <Button variant="outline" size="sm" className="mt-3">
              <QrCode className="w-4 h-4" />
              Ver QR completo
            </Button>
          </div>
        </Card>

        {/* Points & Level */}
        <div className="md:col-span-2 space-y-4">
          <Card className="bg-brand-navy-light border-white/10">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-white/60 text-sm">Puntos acumulados</p>
                  <p className="text-4xl font-black text-brand-green mt-1">{mockUser.points.toLocaleString()}</p>
                </div>
                <Badge variant="outline" className="border-brand-green/50 text-brand-green text-sm px-3 py-1">
                  🥈 {mockUser.level}
                </Badge>
              </div>
              <div>
                <div className="flex justify-between text-xs text-white/50 mb-2">
                  <span>Progreso a {mockUser.nextLevel}</span>
                  <span>{mockUser.points} / {mockUser.nextLevelPoints} pts</span>
                </div>
                <Progress value={progress} />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-brand-navy-light border-white/10">
              <CardContent className="p-4 text-center">
                <Trophy className="w-6 h-6 text-brand-green mx-auto mb-2" />
                <p className="text-2xl font-black text-white">{mockUser.checkins}</p>
                <p className="text-white/50 text-xs">Check-ins</p>
              </CardContent>
            </Card>
            <Card className="bg-brand-navy-light border-white/10">
              <CardContent className="p-4 text-center">
                <Gift className="w-6 h-6 text-brand-green mx-auto mb-2" />
                <p className="text-2xl font-black text-white">3</p>
                <p className="text-white/50 text-xs">Recompensas</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Upcoming reservations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-lg">Próximas reservas</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/historial">
              Ver todas
              <ChevronRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {mockReservations.length > 0 ? (
          <div className="space-y-3">
            {mockReservations.map((res) => (
              <div
                key={res.id}
                className="flex items-center justify-between p-4 rounded-xl bg-brand-navy-light border border-white/10 hover:border-brand-green/20 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{res.court}</p>
                    <p className="text-white/50 text-xs flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {res.date} · {res.time}
                    </p>
                  </div>
                </div>
                <Badge variant="available">Confirmada</Badge>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-white/40">
            <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No tienes reservas próximas</p>
            <Button size="sm" className="mt-4" asChild>
              <Link href="/reservar">Reservar cancha</Link>
            </Button>
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Reservar', href: '/reservar', icon: Calendar },
          { label: 'Mi QR', href: '/dashboard', icon: QrCode },
          { label: 'Recompensas', href: '/recompensas', icon: Gift },
          { label: 'Historial', href: '/historial', icon: Clock },
        ].map((action) => {
          const Icon = action.icon
          return (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-brand-navy-light border border-white/10 hover:border-brand-green/30 hover:bg-brand-navy-light/80 transition-all text-center group"
            >
              <Icon className="w-6 h-6 text-brand-green" />
              <span className="text-white text-sm font-medium">{action.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
