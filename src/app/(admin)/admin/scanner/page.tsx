'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { QrCode, CheckCircle, XCircle, Camera, RefreshCw } from 'lucide-react'

type ScanState = 'idle' | 'scanning' | 'success' | 'error'

const mockScanResult = {
  user: 'Carlos López',
  points_awarded: 100,
  total_points: 850,
  level: 'Plata',
}

export default function ScannerPage() {
  const [state, setState] = useState<ScanState>('idle')
  const [result, setResult] = useState<typeof mockScanResult | null>(null)

  const simulateScan = () => {
    setState('scanning')
    setTimeout(() => {
      setResult(mockScanResult)
      setState('success')
    }, 2000)
  }

  const reset = () => {
    setState('idle')
    setResult(null)
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">
          Escanear <span className="text-brand-green">QR</span>
        </h1>
        <p className="text-white/50 mt-1">Registra el check-in de un jugador</p>
      </div>

      <Card>
        <CardContent className="p-6">
          {state === 'idle' && (
            <div className="text-center">
              <div className="w-48 h-48 mx-auto rounded-2xl bg-brand-navy border-2 border-dashed border-white/20 flex items-center justify-center mb-6">
                <Camera className="w-16 h-16 text-white/20" />
              </div>
              <p className="text-white/60 text-sm mb-6">
                Apunta la cámara al código QR del jugador
              </p>
              <Button size="lg" className="w-full" onClick={simulateScan}>
                <Camera className="w-5 h-5" />
                Abrir cámara
              </Button>
            </div>
          )}

          {state === 'scanning' && (
            <div className="text-center">
              <div className="w-48 h-48 mx-auto rounded-2xl bg-brand-navy border-2 border-brand-green/50 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 border-2 border-brand-green rounded-2xl animate-pulse" />
                <QrCode className="w-16 h-16 text-brand-green animate-pulse" />
              </div>
              <p className="text-white/60 text-sm">Escaneando...</p>
            </div>
          )}

          {state === 'success' && result && (
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-brand-green mx-auto mb-4" />
              <h3 className="text-2xl font-black text-white mb-1">¡Check-in exitoso!</h3>
              <p className="text-brand-green text-3xl font-black mt-4 mb-1">+{result.points_awarded} pts</p>
              <div className="mt-4 p-4 rounded-xl bg-brand-navy">
                <p className="text-white font-bold">{result.user}</p>
                <div className="flex items-center justify-center gap-3 mt-2">
                  <span className="text-white/60 text-sm">Total: <strong className="text-brand-green">{result.total_points} pts</strong></span>
                  <Badge variant="available">{result.level}</Badge>
                </div>
              </div>
              <Button className="w-full mt-6" onClick={reset}>
                <RefreshCw className="w-4 h-4" />
                Escanear otro
              </Button>
            </div>
          )}

          {state === 'error' && (
            <div className="text-center">
              <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">QR inválido</h3>
              <p className="text-white/60 text-sm mb-6">El código QR no es válido o ya fue usado.</p>
              <Button variant="outline" className="w-full" onClick={reset}>
                Intentar de nuevo
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent check-ins */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Check-ins de hoy</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { user: 'Ana García', time: '9:15 AM', points: 100 },
              { user: 'Luis Torres', time: '10:30 AM', points: 100 },
              { user: 'María López', time: '2:00 PM', points: 100 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-brand-navy">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green text-xs font-bold">
                    {item.user[0]}
                  </div>
                  <div>
                    <p className="text-white text-sm">{item.user}</p>
                    <p className="text-white/40 text-xs">{item.time}</p>
                  </div>
                </div>
                <span className="text-brand-green text-xs font-semibold">+{item.points} pts</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
