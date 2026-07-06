'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Plus, MapPin, ArrowUpRight } from 'lucide-react'
import { CoffeeBag } from './illustrations'

type Coffee = {
  name: string
  origin: string
  notes: string[]
  roast: string
  altitude: string
  process: string
  price: string
  accent: string
}

const coffees: Coffee[] = [
  {
    name: 'Yirgacheffe',
    origin: 'Etiopia',
    notes: ['Melati', 'Bergamot', 'Buah Batu'],
    roast: 'Sangrai Ringan',
    altitude: '2.200m',
    process: 'Bersih',
    price: 'Rp 320rb',
    accent: '#f4d4a3',
  },
  {
    name: 'Geisha Vista',
    origin: 'Panama',
    notes: ['Madu', 'Persik', 'Leci'],
    roast: 'Ringan-Sedang',
    altitude: '1.800m',
    process: 'Alami',
    price: 'Rp 640rb',
    accent: '#e8a878',
  },
  {
    name: 'Antigua Volcán',
    origin: 'Guatemala',
    notes: ['Kakao', 'Gula Aren', 'Kulit Jeruk'],
    roast: 'Sedang',
    altitude: '1.600m',
    process: 'Bersih',
    price: 'Rp 290rb',
    accent: '#c89860',
  },
  {
    name: 'Sumatra Mandheling',
    origin: 'Indonesia',
    notes: ['Cedar', 'Cokelat Hitam', 'Tembakau'],
    roast: 'Gelap',
    altitude: '1.400m',
    process: 'Basah-Separuh',
    price: 'Rp 340rb',
    accent: '#8b6f47',
  },
]

export function FeaturedCoffees() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="coffees"
      ref={ref}
      className="relative py-32 bg-section-dark noise-overlay"
    >
      {/* Top divider */}
      <div className="section-divider max-w-7xl mx-auto" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full"
            >
              KOLEKSI · 2026
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight"
            >
              Single-Origin Pilihan,
              <br />
              <em className="text-gold-gradient not-italic font-light">Dikurasi Satu per Satu</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-[#e8d5b7]/70 max-w-sm font-sans leading-relaxed"
          >
            Setiap lot dicupping, dinilai, dan dipilih oleh Q-grader kami. Disangrai sesuai pesanan dalam 48 jam sebelum dikirim—tidak pernah mengendap di rak.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coffees.map((c, i) => (
            <TiltCard key={c.name} coffee={c} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm tracking-wide-2 text-[#d4a574] hover:text-[#f4d4a3] transition-colors font-sans group"
          >
            LIHAT MENU LENGKAP
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function TiltCard({ coffee, index }: { coffee: Coffee; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('')
  const [hovered, setHovered] = useState(false)

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTransform(
      `perspective(1200px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(0)`
    )
  }

  const handleTouch = (e: React.TouchEvent) => {
    if (!ref.current || e.touches.length === 0) return
    const rect = ref.current.getBoundingClientRect()
    const touch = e.touches[0]
    const x = (touch.clientX - rect.left) / rect.width - 0.5
    const y = (touch.clientY - rect.top) / rect.height - 0.5
    setTransform(
      `perspective(1200px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`
    )
    setHovered(true)
  }

  const reset = () => {
    setTransform('perspective(1200px) rotateY(0deg) rotateX(0deg) translateZ(0)')
    setHovered(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <div
        ref={ref}
        onMouseMove={handleMouse}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={reset}
        onTouchStart={handleTouch}
        onTouchMove={handleTouch}
        onTouchEnd={reset}
        style={{ transform, transition: hovered ? 'transform 0.1s ease-out' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
        className="preserve-3d relative rounded-3xl overflow-hidden glass-strong gold-glow-hover h-full"
      >
        {/* Accent glow */}
        <div
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-40 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${coffee.accent}40 0%, transparent 70%)`,
            filter: 'blur(30px)',
          }}
        />

        <div className="p-6 flex flex-col h-full">
          {/* Coffee bag illustration */}
          <div className="relative h-48 mb-4 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-2xl opacity-30"
              style={{
                background: `radial-gradient(circle at center, ${coffee.accent}30 0%, transparent 60%)`,
              }}
            />
            <motion.div
              animate={hovered ? { y: -8, rotate: -3 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-32 h-44"
              style={{ transformStyle: 'preserve-3d', transform: 'translateZ(40px)' }}
            >
              <CoffeeBag label={coffee.name} origin={coffee.origin} className="w-full h-full" />
            </motion.div>
          </div>

          {/* Origin badge */}
          <div className="flex items-center justify-between mb-3" style={{ transform: 'translateZ(20px)' }}>
            <div className="flex items-center gap-1.5 text-[10px] tracking-luxe text-[#d4a574] font-sans">
              <MapPin className="w-3 h-3" />
              {coffee.origin.toUpperCase()}
            </div>
            <div className="text-[10px] tracking-wide-2 text-[#e8d5b7]/50 font-sans px-2 py-0.5 border border-[#d4a574]/20 rounded-full">
              {coffee.roast.toUpperCase()}
            </div>
          </div>

          {/* Name */}
          <h3 className="font-serif text-2xl text-cream-gradient mb-3 leading-tight" style={{ transform: 'translateZ(15px)' }}>
            {coffee.name}
          </h3>

          {/* Tasting notes */}
          <div className="flex flex-wrap gap-1.5 mb-4" style={{ transform: 'translateZ(10px)' }}>
            {coffee.notes.map((n) => (
              <span
                key={n}
                className="text-[10px] tracking-wide-2 text-[#e8d5b7]/70 px-2.5 py-1 rounded-full bg-[#d4a574]/5 border border-[#d4a574]/15 font-sans"
              >
                {n}
              </span>
            ))}
          </div>

          {/* Spec */}
          <div className="grid grid-cols-2 gap-2 mb-5 text-[10px] tracking-wide-2 text-[#e8d5b7]/60 font-sans">
            <div>
              <div className="text-[#e8d5b7]/40 mb-0.5">KETINGGIAN</div>
              <div className="text-[#f5ebe0]">{coffee.altitude}</div>
            </div>
            <div>
              <div className="text-[#e8d5b7]/40 mb-0.5">PROSES</div>
              <div className="text-[#f5ebe0]">{coffee.process}</div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#d4a574]/10" style={{ transform: 'translateZ(25px)' }}>
            <div>
              <div className="text-[10px] tracking-wide-2 text-[#e8d5b7]/40 font-sans">250G · BIJI UTUH</div>
              <div className="font-serif text-xl text-gold-gradient">{coffee.price}</div>
            </div>
            <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] flex items-center justify-center text-[#14090a] hover:scale-110 transition-transform">
              <Plus className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
