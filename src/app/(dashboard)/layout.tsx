import Link from 'next/link'
import { LayoutDashboard, Calendar, History, Gift, User, QrCode, LogOut, Trophy } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/reservar', label: 'Reservar', icon: Calendar },
  { href: '/historial', label: 'Historial', icon: History },
  { href: '/recompensas', label: 'Recompensas', icon: Gift },
  { href: '/perfil', label: 'Perfil', icon: User },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-navy flex">
      {/* Sidebar desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-brand-navy-light border-r border-white/10 fixed h-full">
        <div className="p-6 border-b border-white/10">
          <Link href="/">
            <p className="text-xl font-black text-white">PÁDEL <span className="text-brand-green">PARK</span></p>
            <p className="text-brand-green italic text-xs">Gran Jardín</p>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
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
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-64">
        {/* Mobile header */}
        <header className="md:hidden bg-brand-navy-light border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
          <Link href="/">
            <p className="text-lg font-black text-white">PÁDEL <span className="text-brand-green">PARK</span></p>
          </Link>
        </header>

        <main className="p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-navy-light border-t border-white/10 z-40">
          <div className="flex items-center justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center gap-1 px-4 py-2 text-white/50 hover:text-brand-green transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px]">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}
