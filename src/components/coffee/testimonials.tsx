'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Elena Vasquez',
    role: 'Kritikus Kuliner, The Plate',
    quote:
      'Yirgacheffe dari Maison Noir adalah ekspresi terroir Etiopia yang paling jelas pernah saya coba di luar Addis. Roaster mereka punya insting luar biasa untuk momen tepat menjatuhkan biji dari drum.',
    rating: 5,
    initials: 'EV',
  },
  {
    name: 'Marcus Chen',
    role: 'Juara Barista, 2024',
    quote:
      'Saya menyajikan Antigua Volcán di kafe saya. Pelanggan bertanya tentangnya setiap hari. Konsistensi antar lot tak tertandingi—setiap kantong menghasilkan shot yang sama indahnya.',
    rating: 5,
    initials: 'MC',
  },
  {
    name: 'Sophia Laurent',
    role: 'Pelanggan sejak 2019',
    quote:
      'Lima tahun pengiriman, tak pernah kecewa. Kemasannya saja sudah sebuah ritual—membukanya terasa seperti membuka surat cinta untuk kopi. Isinya tak pernah mengecewakan.',
    rating: 5,
    initials: 'SL',
  },
]

export function Testimonials() {
  return (
    <section className="relative py-32 bg-section-dark noise-overlay">
      <div className="section-divider max-w-7xl mx-auto" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
            SUARA MEREKA
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
            Apa Kata
            <br />
            <em className="text-gold-gradient not-italic font-light">Para Konaisur</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-8 rounded-3xl glass-strong gold-glow-hover group"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#d4a574]/15 group-hover:text-[#d4a574]/30 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#d4a574] text-[#d4a574]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#e8d5b7]/85 leading-relaxed font-sans mb-8 text-sm">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-6 border-t border-[#d4a574]/15">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#d4a574] to-[#8b6f47] flex items-center justify-center font-serif text-sm text-[#14090a] font-medium">
                  {t.initials}
                </div>
                <div>
                  <div className="font-serif text-base text-[#f5ebe0]">{t.name}</div>
                  <div className="text-[10px] tracking-wide-2 text-[#d4a574]/70 font-sans">
                    {t.role.toUpperCase()}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logo strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60"
        >
          {['FOOD & WINE', 'SPRUDGE', 'BON APPÉTIT', 'THE NEW YORKER', 'GOOD FOOD AWARDS'].map((b) => (
            <div
              key={b}
              className="font-serif text-sm tracking-wide-2 text-[#e8d5b7]/60 hover:text-[#d4a574] transition-colors"
            >
              {b}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
