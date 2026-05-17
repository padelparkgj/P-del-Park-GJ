import Link from 'next/link'
import { MapPin, Phone, AtSign, MessageCircle, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-brand-navy-dark border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="text-white font-black text-2xl tracking-tight mb-1">
              PÁDEL <span className="text-brand-green">PARK</span>
            </p>
            <p className="text-brand-green text-sm italic mb-4">Gran Jardín</p>
            <p className="text-white/60 text-sm leading-relaxed">
              El mejor club de pádel en León, Guanajuato. Canchas de primer nivel,
              torneos y cursos para todos los niveles.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://instagram.com/padelparkgranjardín"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-brand-green transition-colors"
              >
                <AtSign className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/524773944948"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-brand-green transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-brand-green font-semibold text-sm uppercase tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '/' },
                { label: 'Horarios y precios', href: '/horarios' },
                { label: 'Torneos y eventos', href: '/torneos' },
                { label: 'Galería', href: '/galeria' },
                { label: 'Contacto', href: '/contacto' },
                { label: 'Reservar cancha', href: '/auth/registro' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-brand-green text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-brand-green font-semibold text-sm uppercase tracking-wider mb-4">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-green mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">
                  Gran Jardín, León, Guanajuato, México
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-green shrink-0" />
                <a href="tel:+524773944948" className="text-white/60 text-sm hover:text-brand-green transition-colors">
                  +52 477 394 4948
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-green mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">
                  Lun – Vie: 7:00 AM – 10:00 PM<br />
                  Sáb – Dom: 7:00 AM – 9:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Pádel Park Gran Jardín. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
