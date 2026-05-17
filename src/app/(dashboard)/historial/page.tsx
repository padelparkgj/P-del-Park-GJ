import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, Clock, QrCode, CheckCircle, XCircle } from 'lucide-react'

const reservations = [
  { id: '1', court: 'Cancha 1', date: '2025-05-20', time: '7:00 PM', status: 'completed', points: 50 },
  { id: '2', court: 'Cancha 2', date: '2025-05-15', time: '10:00 AM', status: 'completed', points: 50 },
  { id: '3', court: 'Cancha 1', date: '2025-05-10', time: '6:00 PM', status: 'cancelled', points: 0 },
  { id: '4', court: 'Cancha 3', date: '2025-05-05', time: '8:00 AM', status: 'completed', points: 50 },
]

const checkins = [
  { id: '1', date: '2025-05-20', points: 100, court: 'Cancha 1' },
  { id: '2', date: '2025-05-15', points: 100, court: 'Cancha 2' },
  { id: '3', date: '2025-05-05', points: 100, court: 'Cancha 3' },
]

export default function HistorialPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">
          Mi <span className="text-brand-green">historial</span>
        </h1>
        <p className="text-white/50 mt-1">Reservas y check-ins pasados</p>
      </div>

      <Tabs defaultValue="reservas">
        <TabsList className="w-full">
          <TabsTrigger value="reservas" className="flex-1">Reservas</TabsTrigger>
          <TabsTrigger value="checkins" className="flex-1">Check-ins</TabsTrigger>
        </TabsList>

        <TabsContent value="reservas">
          <div className="space-y-3 mt-4">
            {reservations.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between p-4 rounded-xl bg-brand-navy-light border border-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    r.status === 'completed' ? 'bg-brand-green/10' : 'bg-red-500/10'
                  }`}>
                    {r.status === 'completed'
                      ? <CheckCircle className="w-5 h-5 text-brand-green" />
                      : <XCircle className="w-5 h-5 text-red-400" />
                    }
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{r.court}</p>
                    <p className="text-white/50 text-xs flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      {r.date} · {r.time}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={r.status === 'completed' ? 'available' : 'destructive'} className="text-xs">
                    {r.status === 'completed' ? 'Completada' : 'Cancelada'}
                  </Badge>
                  {r.points > 0 && (
                    <p className="text-brand-green text-xs mt-1">+{r.points} pts</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="checkins">
          <div className="space-y-3 mt-4">
            {checkins.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between p-4 rounded-xl bg-brand-navy-light border border-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center shrink-0">
                    <QrCode className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Check-in — {c.court}</p>
                    <p className="text-white/50 text-xs flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {c.date}
                    </p>
                  </div>
                </div>
                <Badge variant="available" className="text-xs">+{c.points} pts</Badge>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
