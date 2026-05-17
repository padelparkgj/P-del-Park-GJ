'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'

const placeholderImages = Array.from({ length: 6 }, (_, i) => ({
  id: String(i + 1),
  src: `/images/gallery-${i + 1}.jpg`,
  alt: `Pádel Park Gran Jardín - foto ${i + 1}`,
}))

export function GallerySection() {
  return (
    <section className="py-24 bg-brand-navy">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="text-brand-green text-sm font-semibold uppercase tracking-widest">
              Galería
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Nuestras <span className="text-brand-green">instalaciones</span>
            </h2>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/galeria">
              Ver galería completa
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {placeholderImages.map((img, index) => (
            <div
              key={img.id}
              className={`relative rounded-2xl overflow-hidden bg-brand-navy-light border border-white/10 group ${
                index === 0 ? 'col-span-2 row-span-2 md:col-span-1 md:row-span-2' : ''
              }`}
              style={{ aspectRatio: index === 0 ? '1 / 1' : '4 / 3' }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
              {/* Placeholder if no image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="w-10 h-10 text-white/10" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
