'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, Calendar, Clock, CheckCircle } from 'lucide-react'

const courts = [
  { id: '1', name: 'Cancha 1', status: 'available' as const },
  { id: '2', name: 'Cancha 2', status: 'available' as const },
  { id: '3', name: 'Cancha 3', status: 'maintenance' as const },
]

const hours = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00']

// Mock occupied slots
const occupied: Record<string, string[]> = {
  '1': ['10:00', '11:00', '15:00'],
  '2': ['08:00', '14:00'],
  '3': hours, // maintenance = all blocked
}

const statusLabel: Record<string, string> = {
  available: 'Disponible',
  occupied: 'Ocupada',
  maintenance: 'Mantenimiento',
}

export default function ReservarPage() {
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [step, setStep] = useState(1)

  const today = new Date()
  const [selectedDate, setSelectedDate] = useState(today.toISOString().split('T')[0])

  const handleBooking = () => {
    setStep(3)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Reservar <span className="text-brand-green">cancha</span></h1>
        <p className="text-white/50 mt-1">Selecciona cancha, fecha y horario</p>
      </div>

      {step === 3 ? (
        <Card className="text-center py-12">
          <CardContent>
            <CheckCircle className="w-16 h-16 text-brand-green mx-auto mb-4" />
            <h2 className="text-2xl font-black text-white mb-2">¡Reserva confirmada!</h2>
            <p className="text-white/60 mb-2">
              {courts.find(c => c.id === selectedCourt)?.name} · {selectedDate} · {selectedSlot}:00 – {String(parseInt(selectedSlot!) + 1).padStart(2, '0')}:00
            </p>
            <p className="text-brand-green text-sm mb-6">+50 puntos de lealtad</p>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => { setStep(1); setSelectedCourt(null); setSelectedSlot(null) }}>
                Nueva reserva
              </Button>
              <Button variant="outline" asChild>
                <a href="/dashboard">Ver dashboard</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Date picker */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="w-5 h-5 text-brand-green" />
                Fecha
              </CardTitle>
            </CardHeader>
            <CardContent>
              <input
                type="date"
                value={selectedDate}
                min={today.toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-brand-navy border border-white/15 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
            </CardContent>
          </Card>

          {/* Court selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Cancha</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {courts.map((court) => (
                  <button
                    key={court.id}
                    disabled={court.status === 'maintenance'}
                    onClick={() => { setSelectedCourt(court.id); setSelectedSlot(null) }}
                    className={`p-4 rounded-xl border text-sm font-medium transition-all text-left ${
                      court.status === 'maintenance'
                        ? 'border-amber-500/20 bg-amber-500/5 text-amber-400/50 cursor-not-allowed'
                        : selectedCourt === court.id
                        ? 'border-brand-green bg-brand-green/10 text-brand-green'
                        : 'border-white/10 bg-brand-navy text-white hover:border-brand-green/30'
                    }`}
                  >
                    <p className="font-bold">{court.name}</p>
                    <Badge
                      variant={court.status === 'available' ? 'available' : 'maintenance'}
                      className="mt-2 text-[10px]"
                    >
                      {statusLabel[court.status]}
                    </Badge>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Time slots */}
          {selectedCourt && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Clock className="w-5 h-5 text-brand-green" />
                  Horario
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {hours.map((hour) => {
                    const isOccupied = occupied[selectedCourt]?.includes(hour)
                    return (
                      <button
                        key={hour}
                        disabled={isOccupied}
                        onClick={() => setSelectedSlot(hour)}
                        className={`py-2.5 rounded-lg text-sm font-medium transition-all border ${
                          isOccupied
                            ? 'border-red-500/20 bg-red-500/5 text-red-400/40 cursor-not-allowed line-through'
                            : selectedSlot === hour
                            ? 'border-brand-green bg-brand-green text-brand-navy font-bold green-glow-sm'
                            : 'border-white/10 bg-brand-navy text-white hover:border-brand-green/40'
                        }`}
                      >
                        {hour}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Summary & confirm */}
          {selectedCourt && selectedSlot && (
            <Card className="border-brand-green/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white font-bold">
                      {courts.find(c => c.id === selectedCourt)?.name}
                    </p>
                    <p className="text-white/60 text-sm">
                      {selectedDate} · {selectedSlot}:00 – {String(parseInt(selectedSlot) + 1).padStart(2, '0')}:00
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-brand-green font-black text-2xl">$200</p>
                    <p className="text-white/40 text-xs">por hora</p>
                  </div>
                </div>
                <Button className="w-full" size="lg" onClick={handleBooking}>
                  Confirmar reserva
                </Button>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
