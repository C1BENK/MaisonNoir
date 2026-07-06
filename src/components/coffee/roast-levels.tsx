'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const roasts = [
  {
    id: 0,
    name: 'Ringan',
    temp: '196°C',
    time: '8:30',
    color: '#c89860',
    bgColor: '#3d2817',
    description: 'Cerah, asam, dan aromatik. Disangrai baru melewati first crack untuk menjaga terroir biji. Catatan floral dan citrus mendominasi.',
    notes: ['Floral', 'Citrus', 'Seperti Teh'],
    bestFor: 'Pour-Over',
    caffeine: 'Tinggi',
  },
  {
    id: 1,
    name: 'Ringan-Sedang',
    temp: '205°C',
    time: '9:45',
    color: '#a87038',
    bgColor: '#2a1810',
    description: 'Keseimbangan manis dengan gula yang terkaramelisasi. Body menguat, keasaman melembut. Titik manis untuk kejernihan single-origin.',
    notes: ['Karamel', 'Buah Batu', 'Madu'],
    bestFor: 'V60 · Aeropress',
    caffeine: 'Sedang-Tinggi',
  },
  {
    id: 2,
    name: 'Sedang',
    temp: '215°C',
    time: '11:00',
    color: '#8b5a2b',
    bgColor: '#1f1108',
    description: 'Keseimbangan klasik. Rasa cokelat dan kacang muncul, keasaman memudar menjadi manis yang menyenangkan. Disukai banyak orang dan serbaguna.',
    notes: ['Cokelat', 'Kacang', 'Gula Aren'],
    bestFor: 'Espresso · Drip',
    caffeine: 'Sedang',
  },
  {
    id: 3,
    name: 'Sedang-Gelap',
    temp: '224°C',
    time: '12:30',
    color: '#6b3a1a',
    bgColor: '#150a04',
    description: 'Minyak mulai muncul ke permukaan. Cokelat pahit manis, kacang panggang, dan sedikit asap. Body penuh, keasaman rendah.',
    notes: ['Cokelat Hitam', 'Molase', 'Cedar'],
    bestFor: 'Latte · Mocha',
    caffeine: 'Sedang-Rendah',
  },
  {
    id: 4,
    name: 'Gelap',
    temp: '232°C',
    time: '14:00',
    color: '#3d1f0a',
    bgColor: '#0a0402',
    description: 'Wilayah second crack. Asap, intens, dengan kepahitan yang jelas. Profil espresso tradisional Eropa.',
    notes: ['Asap', 'Hangus', 'Pahit Manis'],
    bestFor: 'Espresso',
    caffeine: 'Rendah',
  },
]

export function RoastLevels() {
  const [active, setActive] = useState(2)

  return (
    <section
      id="roast"
      className="relative py-32 bg-section-dark noise-overlay overflow-hidden"
    >
      <div className="section-divider max-w-7xl mx-auto" />

      {/* Background ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 transition-all duration-1000"
          style={{
            background: `radial-gradient(circle, ${roasts[active].color}40 0%, transparent 70%)`,
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
            SPEKTRUM
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
            Dari First Crack
            <br />
            <em className="text-gold-gradient not-italic font-light">Hingga Second</em>
          </h2>
          <p className="mt-6 text-[#e8d5b7]/70 font-sans leading-relaxed">
            Tingkat sangrai mengubah biji. Geser melalui spektrum untuk menemukan bagaimana panas membuka kepribadian berbeda.
          </p>
        </div>

        {/* Slider control */}
        <div className="mb-12">
          <div className="relative h-2 rounded-full overflow-hidden">
            {/* Gradient track */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, #c89860 0%, #a87038 25%, #8b5a2b 50%, #6b3a1a 75%, #3d1f0a 100%)',
              }}
            />
            {/* Active indicator */}
            <motion.div
              className="absolute top-0 bottom-0 w-8 -ml-4"
              animate={{ left: `${(active / (roasts.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="h-full w-full bg-white/30 backdrop-blur-sm" />
            </motion.div>
          </div>

          {/* Click targets */}
          <div className="grid grid-cols-5 mt-4 gap-2">
            {roasts.map((r, i) => (
              <button
                key={r.id}
                onClick={() => setActive(i)}
                className="group flex flex-col items-center gap-2"
              >
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === active ? 'scale-150' : 'group-hover:scale-125'
                  }`}
                  style={{
                    background: i === active ? r.color : '#3d2817',
                    boxShadow: i === active ? `0 0 12px ${r.color}80` : 'none',
                  }}
                />
                <span
                  className={`text-[10px] tracking-wide-2 font-sans transition-colors text-center ${
                    i === active ? 'text-[#f4d4a3]' : 'text-[#e8d5b7]/50 group-hover:text-[#e8d5b7]/80'
                  }`}
                >
                  {r.name.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Active roast display */}
        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Visual: roasted bean */}
          <div className="lg:col-span-2 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`bean-${active}`}
                initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Glow */}
                <div
                  className="absolute inset-0 rounded-full opacity-50"
                  style={{
                    background: `radial-gradient(circle, ${roasts[active].color}40 0%, transparent 70%)`,
                    filter: 'blur(40px)',
                    transform: 'scale(1.5)',
                  }}
                />
                {/* Bean SVG */}
                <svg viewBox="0 0 200 200" className="relative w-64 h-64">
                  <defs>
                    <radialGradient id="beanGradRoast" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor={roasts[active].color} />
                      <stop offset="60%" stopColor={roasts[active].bgColor} />
                      <stop offset="100%" stopColor="#0a0402" />
                    </radialGradient>
                    <radialGradient id="beanHighlight" cx="30%" cy="25%" r="40%">
                      <stop offset="0%" stopColor="#f5ebe0" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#f5ebe0" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="100" cy="100" rx="80" ry="60" fill="url(#beanGradRoast)" transform="rotate(-25 100 100)" />
                  <ellipse cx="100" cy="100" rx="80" ry="60" fill="url(#beanHighlight)" transform="rotate(-25 100 100)" />
                  <path
                    d="M 50 80 Q 100 100, 150 120"
                    stroke="#0a0402"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.7"
                    transform="rotate(-25 100 100)"
                  />
                  <ellipse cx="70" cy="70" rx="15" ry="8" fill="#f5ebe0" opacity="0.15" transform="rotate(-25 100 100)" />
                </svg>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Details */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`detail-${active}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline gap-4 mb-6">
                  <h3 className="font-serif text-5xl lg:text-6xl text-cream-gradient">
                    {roasts[active].name}
                  </h3>
                  <span className="text-[10px] tracking-luxe text-[#d4a574] font-sans">
                    SANGRAI LEVEL 0{active + 1}
                  </span>
                </div>

                <p className="text-[#e8d5b7]/75 leading-relaxed font-sans mb-8 max-w-xl">
                  {roasts[active].description}
                </p>

                {/* Specs grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {[
                    { label: 'Suhu', value: roasts[active].temp },
                    { label: 'Waktu', value: roasts[active].time },
                    { label: 'Cocok Untuk', value: roasts[active].bestFor },
                    { label: 'Kafein', value: roasts[active].caffeine },
                  ].map((spec) => (
                    <div key={spec.label} className="p-4 rounded-xl glass">
                      <div className="text-[9px] tracking-luxe text-[#e8d5b7]/40 mb-1.5 font-sans">
                        {spec.label.toUpperCase()}
                      </div>
                      <div className="font-serif text-base text-[#f5ebe0]">{spec.value}</div>
                    </div>
                  ))}
                </div>

                {/* Notes */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] tracking-luxe text-[#e8d5b7]/40 font-sans mr-2">
                    CATATAN:
                  </span>
                  {roasts[active].notes.map((n) => (
                    <span
                      key={n}
                      className="text-xs tracking-wide-2 text-[#e8d5b7]/80 px-3 py-1.5 rounded-full border font-sans"
                      style={{
                        borderColor: `${roasts[active].color}50`,
                        background: `${roasts[active].color}15`,
                      }}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
