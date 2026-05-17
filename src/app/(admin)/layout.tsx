import Link from 'next/link'
import {
  LayoutDashboard, Calendar, Users, Tag, Trophy, Wrench, Gift, QrCode, Image, LogOut
} from 'lucide-react'

const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/scanner', label: 'Escanear QR', icon: QrCode },
  { href: '/admin/reservas', label: 'Reservas', icon: Calendar },
  { href: '/admin/canchas', label: 'Canchas', icon: Wrench },
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/promociones', label: 'Promociones', icon: Tag },
  { href: '/admin/torneos', label: 'Torneos', icon: Trophy },
  { href: '/admin/recompensas', label: 'Recompensas', icon: Gift },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-navy flex">
      {/* Admin Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-brand-navy-dark border-r border-white/10 fixed h-full">
        <div className="p-6 border-b border-white/10">
          <Link href="/">
            <p className="text-xl font-black text-white">PÁDEL <span className="text-brand-green">PARK</span></p>
          </Link>
          <div className="mt-2 inline-flex items-center gap-1.5 bg-brand-green/10 border border-brand-green/20 rounded-full px-3 py-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
            <span className="text-brand-green text-xs font-semibold">Panel Admin</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {adminNav.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-medium group"
              >
                <Icon className="w-5 h-5 group-hover:text-brand-green transition-colors" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all text-sm"
          >
            <LayoutDashboard className="w-4 h-4" />
            Mi cuenta
          </Link>
        </div>
      </aside>

      <div className="flex-1 md:ml-64">
        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
