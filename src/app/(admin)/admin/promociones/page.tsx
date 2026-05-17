'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, Upload, Eye, EyeOff, Pencil, Trash2, Image as ImageIcon } from 'lucide-react'

const promotions = [
  { id: '1', title: 'Curso de Verano para Niños', published: true, starts: '2025-06-01', ends: '2025-08-31' },
  { id: '2', title: '2x1 en canchas — Martes', published: true, starts: '2025-01-01', ends: '2025-12-31' },
  { id: '3', title: 'Membresía Mensual', published: false, starts: null, ends: null },
]

export default function PromocionesPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            <span className="text-brand-green">Promociones</span>
          </h1>
          <p className="text-white/50 mt-1">Gestiona flyers y promociones activas</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4" />
              Nueva promoción
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Crear promoción</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Título</Label>
                <Input placeholder="Nombre de la promoción" />
              </div>
              <div className="space-y-2">
                <Label>Descripción</Label>
                <Input placeholder="Descripción breve" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Desde</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Hasta</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-brand-green/30 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-white/30 mx-auto mb-2" />
                <p className="text-white/50 text-sm">Subir imagen/flyer</p>
                <p className="text-white/30 text-xs mt-1">PNG, JPG hasta 10MB</p>
              </div>
              <div className="flex gap-3">
                <Button className="flex-1" onClick={() => setOpen(false)}>
                  Guardar y publicar
                </Button>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Guardar borrador
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {promotions.map((promo) => (
          <Card key={promo.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-navy flex items-center justify-center shrink-0">
                  <ImageIcon className="w-6 h-6 text-white/20" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">{promo.title}</p>
                  {promo.starts && (
                    <p className="text-white/40 text-xs mt-0.5">
                      {promo.starts} → {promo.ends}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={promo.published ? 'available' : 'outline'}>
                    {promo.published ? 'Publicada' : 'Borrador'}
                  </Badge>
                  <Button variant="ghost" size="icon" className="w-8 h-8 text-white/50 hover:text-white">
                    {promo.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8 text-white/50 hover:text-white">
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8 text-white/50 hover:text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
