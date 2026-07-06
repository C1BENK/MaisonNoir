'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'

type Drink = {
  name: string
  category: string
  description: string
  price: string
  intensity: number
  accent: string
}

const drinks: Drink[] = [
  {
    name: 'Espresso',
    category: 'Murni',
    description: 'Ekstraksi 30ml kopi pekat, kental, dimahkotai crema keemasan.',
    price: '28rb',
    intensity: 5,
    accent: '#3d1f0a',
  },
  {
    name: 'Macchiato',
    category: 'Murni',
    description: 'Espresso "ditandai" dengan sendok busa susu. Tegas namun seimbang.',
    price: '32rb',
    intensity: 4,
    accent: '#5c3a1a',
  },
  {
    name: 'Cortado',
    category: 'Susu',
    description: 'Espresso dengan susu hangat perbandingan sama. Ritual sore ala Spanyol.',
    price: '35rb',
    intensity: 3,
    accent: '#8b5a2b',
  },
  {
    name: 'Flat White',
    category: 'Susu',
    description: 'Double ristretto di bawah micro-foam beludru. Kesempurnaan antipodean.',
    price: '38rb',
    intensity: 3,
    accent: '#b8854a',
  },
  {
    name: 'Cappuccino',
    category: 'Susu',
    description: '1:1:1 espresso, susu kukas, dan busa padat. Klasikisme Italia.',
    price: '38rb',
    intensity: 2,
    accent: '#c89860',
  },
  {
    name: 'Pour-Over V60',
    category: 'Hitam',
    description: 'Tuang tangan, kejernihan single-origin. Dicupping di bar sesuai pesanan.',
    price: '48rb',
    intensity: 3,
    accent: '#d4a574',
  },
  {
    name: 'Cold Brew',
    category: 'Dingin',
    description: 'Rendaman lambat 18 jam. Halus, asam rendah, cokelat. Disajikan polos.',
    price: '42rb',
    intensity: 3,
    accent: '#6b3a1a',
  },
  {
    name: 'Affogato',
    category: 'Dessert',
    description: 'Gelato vanilla ditenggelamkan shot segar. Kesederhanaan mewah.',
    price: '52rb',
    intensity: 2,
    accent: '#e8a878',
  },
]

const categories = ['Semua', 'Murni', 'Susu', 'Hitam', 'Dingin', 'Dessert']

export function Menu() {
  const [filter, setFilter] = useState('Semua')
  const filtered = filter === 'Semua' ? drinks : drinks.filter((d) => d.category === filter)

  return (
    <section id="menu" className="relative py-32 bg-section-dark noise-overlay">
      <div className="section-divider max-w-7xl mx-auto" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
              MENU
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
              Dibuat Sesuai Pesanan,
              <br />
              <em className="text-gold-gradient not-italic font-light">Disajikan dengan Niat</em>
            </h2>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 text-[10px] tracking-wide-2 rounded-full transition-all font-sans ${
                  filter === c
                    ? 'bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] text-[#14090a] font-medium'
                    : 'border border-[#d4a574]/20 text-[#e8d5b7]/70 hover:border-[#d4a574]/50 hover:text-[#f5ebe0]'
                }`}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Menu grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((d, i) => (
            <motion.div
              key={d.name}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group relative rounded-2xl glass overflow-hidden card-lift"
            >
              {/* Accent glow */}
              <div
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${d.accent}40 0%, transparent 70%)`,
                  filter: 'blur(20px)',
                }}
              />

              <div className="p-6 relative">
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="text-[9px] tracking-luxe text-[#d4a574] mb-1.5 font-sans">
                      {d.category.toUpperCase()}
                    </div>
                    <h3 className="font-serif text-2xl text-cream-gradient leading-tight">{d.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] tracking-wide-2 text-[#e8d5b7]/40 font-sans">HARGA</div>
                    <div className="font-serif text-lg text-gold-gradient">Rp{d.price}</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[#e8d5b7]/65 leading-relaxed font-sans mb-5 min-h-[48px]">
                  {d.description}
                </p>

                {/* Intensity meter */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] tracking-luxe text-[#e8d5b7]/40 font-sans">INTENSITAS</span>
                    <span className="text-[9px] tracking-wide-2 text-[#d4a574]/70 font-sans">{d.intensity}/5</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className="flex-1 h-1 rounded-full"
                        style={{
                          background: n <= d.intensity ? `linear-gradient(90deg, ${d.accent}, #d4a574)` : 'rgba(212,165,116,0.1)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Add button */}
                <button className="w-full py-2.5 rounded-full border border-[#d4a574]/20 text-[#e8d5b7]/70 hover:bg-[#d4a574] hover:text-[#14090a] hover:border-[#d4a574] transition-all text-[10px] tracking-luxe font-sans flex items-center justify-center gap-2">
                  <Plus className="w-3 h-3" /> TAMBAH KE PESANAN
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
