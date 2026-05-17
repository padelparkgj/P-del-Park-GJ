import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, MessageCircle, AtSign, Clock } from 'lucide-react'

export function MapSection() {
  return (
    <section className="py-24 bg-brand-navy-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold uppercase tracking-widest">
            Encuéntranos
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            ¿Dónde <span className="text-brand-green">estamos?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden border border-white/10 h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119697.43185060254!2d-101.73299!3d21.1250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842bbf4a0aa0d8cd%3A0x1234567890abcdef!2sGran+Jard%C3%ADn%2C+Le%C3%B3n%2C+Gto.!5e0!3m2!1ses!2smx!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-brand-navy border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Dirección</p>
                <p className="text-white/60 text-sm">Gran Jardín, León, Guanajuato, México</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-brand-navy border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Horarios</p>
                <p className="text-white/60 text-sm">Lun – Vie: 7:00 AM – 10:00 PM</p>
                <p className="text-white/60 text-sm">Sáb – Dom: 7:00 AM – 9:00 PM</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button asChild className="flex-1">
                <a href="https://wa.me/524773944948" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </Button>
              <Button variant="outline" asChild className="flex-1">
                <a href="tel:+524773944948">
                  <Phone className="w-4 h-4" />
                  Llamar
                </a>
              </Button>
            </div>

            <a
              href="https://instagram.com/padelparkgranjardín"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-white/10 hover:border-brand-green/30 transition-colors group"
            >
              <AtSign className="w-5 h-5 text-brand-green" />
              <span className="text-white/70 text-sm group-hover:text-white transition-colors">
                @padelparkgranjardín
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
