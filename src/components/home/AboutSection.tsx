import { Shield, Trophy, Users, Zap } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Canchas Premium',
    desc: '3 canchas profesionales con piso de césped artificial de alta calidad y vidrios panorámicos.',
  },
  {
    icon: Trophy,
    title: 'Torneos y Competencias',
    desc: 'Participa en torneos mensuales de todos los niveles. ¡Desde principiantes hasta avanzados!',
  },
  {
    icon: Users,
    title: 'Clases y Cursos',
    desc: 'Cursos para niños y adultos con instructores certificados. Incluye curso de verano.',
  },
  {
    icon: Zap,
    title: 'Reserva Fácil',
    desc: 'Reserva tu cancha en segundos desde la app. Ve disponibilidad en tiempo real.',
  },
]

export function AboutSection() {
  return (
    <section id="info" className="py-24 bg-brand-navy">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold uppercase tracking-widest">
            El club
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Vive el <span className="text-brand-green">pádel</span> al máximo
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Pádel Park Gran Jardín es el destino #1 para los amantes del pádel en León.
            Instalaciones de primera, ambiente increíble.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon
            return (
              <div
                key={feat.title}
                className="group p-6 rounded-2xl bg-brand-navy-light border border-white/10 hover:border-brand-green/30 hover:bg-brand-navy-light/80 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center mb-4 group-hover:bg-brand-green/20 transition-colors">
                  <Icon className="w-6 h-6 text-brand-green" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feat.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
