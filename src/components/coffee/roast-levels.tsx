'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const roasts = [
  {
    id: 0,
    name: 'Light',
    temp: '196°C',
    time: '8:30',
    color: '#c89860',
    bgColor: '#3d2817',
    description: 'Bright, acidic, and aromatic. Roasted just past the first crack to preserve the bean\'s terroir. Floral and citrus notes dominate.',
    notes: ['Floral', 'Citrus', 'Tea-like'],
    bestFor: 'Pour-Over',
    caffeine: 'High',
  },
  {
    id: 1,
    name: 'Medium-Light',
    temp: '205°C',
    time: '9:45',
    color: '#a87038',
    bgColor: '#2a1810',
    description: 'Balanced sweetness with caramelized sugars. Body deepens, acidity softens. The sweet spot for single-origin clarity.',
    notes: ['Caramel', 'Stone Fruit', 'Honey'],
    bestFor: 'V60 · Aeropress',
    caffeine: 'Medium-High',
  },
  {
    id: 2,
    name: 'Medium',
    temp: '215°C',
    time: '11:00',
    color: '#8b5a2b',
    bgColor: '#1f1108',
    description: 'Classic balance. Chocolate and nutty flavors emerge, acidity fades into pleasant sweetness. Crowd-pleasing and versatile.',
    notes: ['Chocolate', 'Nuts', 'Brown Sugar'],
    bestFor: 'Espresso · Drip',
    caffeine: 'Medium',
  },
  {
    id: 3,
    name: 'Medium-Dark',
    temp: '224°C',
    time: '12:30',
    color: '#6b3a1a',
    bgColor: '#150a04',
    description: 'Oils begin to surface. Bittersweet chocolate, roasted nuts, and a hint of smoke. Full body, low acidity.',
    notes: ['Dark Chocolate', 'Molasses', 'Cedar'],
    bestFor: 'Latte · Mocha',
    caffeine: 'Medium-Low',
  },
  {
    id: 4,
    name: 'Dark',
    temp: '232°C',
    time: '14:00',
    color: '#3d1f0a',
    bgColor: '#0a0402',
    description: 'Second crack territory. Smoky, intense, with pronounced bitterness. The traditional European espresso profile.',
    notes: ['Smoke', 'Charred', 'Bittersweet'],
    bestFor: 'Espresso',
    caffeine: 'Low',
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
            THE SPECTRUM
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
            From First Crack
            <br />
            <em className="text-gold-gradient not-italic font-light">to Second</em>
          </h2>
          <p className="mt-6 text-[#e8d5b7]/70 font-sans leading-relaxed">
            Roast level transforms the bean. Slide through the spectrum to discover how heat unlocks different personalities.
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
                  className={`text-[10px] tracking-wide-2 font-sans transition-colors ${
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
                    ROAST LEVEL 0{active + 1}
                  </span>
                </div>

                <p className="text-[#e8d5b7]/75 leading-relaxed font-sans mb-8 max-w-xl">
                  {roasts[active].description}
                </p>

                {/* Specs grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {[
                    { label: 'Temp', value: roasts[active].temp },
                    { label: 'Time', value: roasts[active].time },
                    { label: 'Best For', value: roasts[active].bestFor },
                    { label: 'Caffeine', value: roasts[active].caffeine },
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
                    NOTES:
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
