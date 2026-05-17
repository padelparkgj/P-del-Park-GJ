'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Wrench, CheckCircle, Ban, Plus, Calendar } from 'lucide-react'

const courts = [
  { id: '1', name: 'Cancha 1', status: 'available' as const, bookings_today: 5 },
  { id: '2', name: 'Cancha 2', status: 'occupied' as const, bookings_today: 6 },
  { id: '3', name: 'Cancha 3', status: 'maintenance' as const, bookings_today: 0 },
]

const statusLabel = { available: 'Disponible', occupied: 'Ocupada', maintenance: 'Mantenimiento' }

export default function CanchasPage() {
  const [blockOpen, setBlockOpen] = useState(false)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            Gestión de <span className="text-brand-green">canchas</span>
          </h1>
          <p className="text-white/50 mt-1">Controla el estado y bloquea horarios</p>
        </div>
        <Dialog open={blockOpen} onOpenChange={setBlockOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Ban className="w-4 h-4" />
              Bloquear horario
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Bloquear horario</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Cancha</Label>
                <select className="w-full bg-brand-navy border border-white/15 text-white rounded-lg px-3 py-2 text-sm">
                  <option value="">Todas las canchas</option>
                  {courts.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Fecha</Label>
                <Input type="date" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Desde</Label>
                  <Input type="time" defaultValue="07:00" />
                </div>
                <div className="space-y-2">
                  <Label>Hasta</Label>
                  <Input type="time" defaultValue="10:00" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Motivo</Label>
                <Input placeholder="Mantenimiento, evento especial..." />
              </div>
              <Button className="w-full" onClick={() => setBlockOpen(false)}>
                Confirmar bloqueo
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {courts.map((court) => (
          <Card key={court.id}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    court.status === 'available'
                      ? 'bg-brand-green/10'
                      : court.status === 'occupied'
                      ? 'bg-red-500/10'
                      : 'bg-amber-500/10'
                  }`}>
                    {court.status === 'available'
                      ? <CheckCircle className="w-6 h-6 text-brand-green" />
                      : court.status === 'occupied'
                      ? <Calendar className="w-6 h-6 text-red-400" />
                      : <Wrench className="w-6 h-6 text-amber-400" />
                    }
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">{court.name}</p>
                    <p className="text-white/50 text-xs">{court.bookings_today} reservas hoy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={court.status}>{statusLabel[court.status]}</Badge>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={court.status === 'available' ? 'secondary' : 'default'}
                    >
                      {court.status === 'maintenance' ? 'Activar' : 'Mantenimiento'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
