import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Users, QrCode, Tag, TrendingUp, Clock } from 'lucide-react'

const stats = [
  { label: 'Reservas hoy', value: '8', icon: Calendar, change: '+2 vs ayer' },
  { label: 'Usuarios activos', value: '142', icon: Users, change: '+5 esta semana' },
  { label: 'Check-ins hoy', value: '23', icon: QrCode, change: '+8 vs ayer' },
  { label: 'Puntos otorgados', value: '2,300', icon: TrendingUp, change: 'Hoy' },
]

const recentReservations = [
  { id: '1', user: 'Carlos López', court: 'Cancha 1', time: '7:00 PM', status: 'confirmed' },
  { id: '2', user: 'Ana García', court: 'Cancha 2', time: '8:00 PM', status: 'confirmed' },
  { id: '3', user: 'Luis Martínez', court: 'Cancha 1', time: '9:00 PM', status: 'confirmed' },
  { id: '4', user: 'María Torres', court: 'Cancha 3', time: '6:00 PM', status: 'cancelled' },
]

export default function AdminPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">
          Panel de <span className="text-brand-green">Administración</span>
        </h1>
        <p className="text-white/50 mt-1">Resumen del día — {new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider">{stat.label}</p>
                    <p className="text-3xl font-black text-white mt-1">{stat.value}</p>
                    <p className="text-brand-green text-xs mt-1">{stat.change}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-green" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Court status */}
      <Card>
        <CardHeader>
          <CardTitle>Estado de canchas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Cancha 1', status: 'occupied', current: 'Ana García — hasta 8 PM' },
              { name: 'Cancha 2', status: 'available', current: 'Libre' },
              { name: 'Cancha 3', status: 'maintenance', current: 'En mantenimiento' },
            ].map((court) => (
              <div
                key={court.name}
                className={`p-4 rounded-xl border ${
                  court.status === 'available'
                    ? 'border-brand-green/30 bg-brand-green/5'
                    : court.status === 'occupied'
                    ? 'border-red-500/30 bg-red-500/5'
                    : 'border-amber-500/30 bg-amber-500/5'
                }`}
              >
                <p className="text-white font-bold">{court.name}</p>
                <Badge
                  variant={court.status as 'available' | 'occupied' | 'maintenance'}
                  className="mt-2 text-xs"
                >
                  {court.status === 'available' ? 'Disponible' : court.status === 'occupied' ? 'Ocupada' : 'Mantenimiento'}
                </Badge>
                <p className="text-white/50 text-xs mt-2">{court.current}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent reservations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-brand-green" />
            Reservas recientes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReservations.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-brand-navy border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green text-xs font-bold">
                    {r.user.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{r.user}</p>
                    <p className="text-white/50 text-xs">{r.court} · {r.time}</p>
                  </div>
                </div>
                <Badge variant={r.status === 'confirmed' ? 'available' : 'occupied'} className="text-xs">
                  {r.status === 'confirmed' ? 'Confirmada' : 'Cancelada'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
