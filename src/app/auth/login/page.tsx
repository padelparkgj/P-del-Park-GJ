import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, Lock, Globe } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-brand-navy flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/">
            <p className="text-4xl font-black text-white tracking-tight">
              PÁDEL <span className="text-brand-green">PARK</span>
            </p>
            <p className="text-brand-green italic text-sm mt-1">Gran Jardín</p>
          </Link>
        </div>

        <div className="bg-brand-navy-light border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-1">Iniciar sesión</h1>
          <p className="text-white/50 text-sm mb-8">Accede a tu cuenta para reservar y más</p>

          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="text-right">
              <Link href="/auth/recuperar" className="text-brand-green text-xs hover:underline">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <Button className="w-full" size="lg">
              Entrar
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-brand-navy-light px-3 text-white/40">o continúa con</span>
            </div>
          </div>

          <div className="space-y-3">
            <Button variant="outline" className="w-full" size="lg">
              <Globe className="w-5 h-5" />
              Continuar con Google
            </Button>
            <Button variant="outline" className="w-full" size="lg">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Continuar con Apple
            </Button>
          </div>

          <p className="text-center text-white/50 text-sm mt-6">
            ¿No tienes cuenta?{' '}
            <Link href="/auth/registro" className="text-brand-green font-semibold hover:underline">
              Regístrate gratis
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
