import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, Lock, User, Phone, Globe } from 'lucide-react'

export default function RegistroPage() {
  return (
    <div className="min-h-screen bg-brand-navy flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/">
            <p className="text-4xl font-black text-white tracking-tight">
              PÁDEL <span className="text-brand-green">PARK</span>
            </p>
            <p className="text-brand-green italic text-sm mt-1">Gran Jardín</p>
          </Link>
        </div>

        <div className="bg-brand-navy-light border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-1">Crear cuenta</h1>
          <p className="text-white/50 text-sm mb-8">Regístrate gratis y reserva tu primera cancha</p>

          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input id="name" type="text" placeholder="Tu nombre" className="pl-9" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input id="phone" type="tel" placeholder="+52 477 000 0000" className="pl-9" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input id="email" type="email" placeholder="tu@correo.com" className="pl-9" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input id="password" type="password" placeholder="Mínimo 8 caracteres" className="pl-9" />
              </div>
            </div>

            <Button className="w-full" size="lg">
              Crear cuenta gratis
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-brand-navy-light px-3 text-white/40">o regístrate con</span>
            </div>
          </div>

          <div className="space-y-3">
            <Button variant="outline" className="w-full" size="lg">
              <Globe className="w-5 h-5" />
              Continuar con Google
            </Button>
          </div>

          <p className="text-center text-white/50 text-sm mt-6">
            ¿Ya tienes cuenta?{' '}
            <Link href="/auth/login" className="text-brand-green font-semibold hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
