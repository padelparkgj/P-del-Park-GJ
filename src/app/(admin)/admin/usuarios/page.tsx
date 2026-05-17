import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Search, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'

const users = [
  { id: '1', name: 'Carlos López', email: 'carlos@mail.com', points: 750, level: 'Plata', checkins: 12, joined: '2025-01-10' },
  { id: '2', name: 'Ana García', email: 'ana@mail.com', points: 2100, level: 'Oro', checkins: 28, joined: '2024-11-05' },
  { id: '3', name: 'Luis Martínez', email: 'luis@mail.com', points: 320, level: 'Bronce', checkins: 5, joined: '2025-03-22' },
  { id: '4', name: 'María Torres', email: 'maria@mail.com', points: 5200, level: 'Platino', checkins: 64, joined: '2024-06-15' },
  { id: '5', name: 'Javier Ruiz', email: 'javier@mail.com', points: 900, level: 'Plata', checkins: 14, joined: '2025-02-08' },
]

const levelColor: Record<string, string> = {
  Bronce: 'text-amber-600',
  Plata: 'text-slate-300',
  Oro: 'text-yellow-400',
  Platino: 'text-cyan-300',
}

export default function UsuariosPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            <span className="text-brand-green">Usuarios</span>
          </h1>
          <p className="text-white/50 mt-1">{users.length} usuarios registrados</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <Input placeholder="Buscar usuario..." className="pl-9" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 rounded-xl bg-brand-navy border border-white/5 hover:border-brand-green/20 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green font-bold text-sm">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{user.name}</p>
                    <p className="text-white/40 text-xs">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center hidden sm:block">
                    <p className="text-brand-green font-bold text-lg">{user.points.toLocaleString()}</p>
                    <p className="text-white/40 text-xs">puntos</p>
                  </div>
                  <div className="text-center hidden md:block">
                    <p className="text-white font-semibold">{user.checkins}</p>
                    <p className="text-white/40 text-xs">check-ins</p>
                  </div>
                  <Badge variant="outline" className={`${levelColor[user.level]} border-current/30 text-xs`}>
                    {user.level}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
