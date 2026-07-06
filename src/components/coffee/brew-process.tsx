'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Thermometer, Droplets, Clock, Flame } from 'lucide-react'

const steps = [
  {
    id: 0,
    name: 'The Grind',
    duration: '30 sec',
    icon: Flame,
    title: 'Burr-ground to precision',
    description:
      'We use flat-burr grinders calibrated to each brewing method. A consistent particle size means even extraction—no bitter fines, no under-extracted boulders. The aroma released in the first 30 seconds contains 60% of the coffee\'s volatile aromatics.',
    specs: [
      { label: 'Grind Size', value: 'Medium-Fine' },
      { label: 'Dose', value: '18g / 250ml' },
      { label: ' Burr Temp', value: '22°C' },
    ],
    color: '#d4a574',
  },
  {
    id: 1,
    name: 'The Bloom',
    duration: '45 sec',
    icon: Droplets,
    title: 'Awakening the grounds',
    description:
      'Pour just enough 94°C water to saturate the bed—twice the weight of the grounds. CO₂ escapes, the bed rises, and the cellular structure opens. Skipping the bloom chokes extraction and produces sour, hollow cups.',
    specs: [
      { label: 'Water Temp', value: '94°C' },
      { label: 'Bloom Ratio', value: '2:1' },
      { label: 'Duration', value: '45 sec' },
    ],
    color: '#e8a878',
  },
  {
    id: 2,
    name: 'The Pour',
    duration: '2:30',
    icon: Clock,
    title: 'Slow, concentric, intentional',
    description:
      'Three pulse pours in concentric circles, maintaining a steady water level. Total contact time controls extraction—too fast and you get acidity, too slow and bitterness dominates. We aim for 1:17 brew ratio, finishing at 22% extraction yield.',
    specs: [
      { label: 'Total Ratio', value: '1:17' },
      { label: 'Pour Count', value: '3 pulses' },
      { label: 'Extraction', value: '22%' },
    ],
    color: '#c89860',
  },
  {
    id: 3,
    name: 'The Serve',
    duration: '—',
    icon: Thermometer,
    title: 'Cup warmed, palate primed',
    description:
      'Coffee loses 8°C in the first 30 seconds after brewing. Pre-warmed ceramic cups maintain the optimal 70°C serving temperature—hot enough to volatilize aromatics, cool enough to taste. Let it rest 60 seconds before the first sip.',
    specs: [
      { label: 'Serve Temp', value: '70°C' },
      { label: 'Cup', value: 'Pre-warmed' },
      { label: 'Rest', value: '60 sec' },
    ],
    color: '#8b6f47',
  },
]

export function BrewProcess() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="brewing"
      className="relative py-32 bg-section-dark noise-overlay overflow-hidden"
    >
      <div className="section-divider max-w-7xl mx-auto" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
            THE METHOD
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
            Four Steps to
            <br />
            <em className="text-gold-gradient not-italic font-light">Transcendence</em>
          </h2>
          <p className="mt-6 text-[#e8d5b7]/70 font-sans leading-relaxed">
            The difference between good coffee and extraordinary coffee is measured in seconds and degrees. Master our method.
          </p>
        </div>

        {/* Steps indicator */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
          {steps.map((s, i) => {
            const Icon = s.icon
            const isActive = i === active
            return (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={`group relative p-5 lg:p-6 rounded-2xl border transition-all duration-500 text-left ${
                  isActive
                    ? 'glass-strong gold-glow border-[#d4a574]/30'
                    : 'border-[#d4a574]/10 hover:border-[#d4a574]/30 glass'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: isActive ? `linear-gradient(135deg, ${s.color}, #8b6f47)` : 'rgba(212,165,116,0.1)',
                    }}
                  >
                    <Icon className="w-4 h-4 text-[#14090a]" strokeWidth={2} />
                  </div>
                  <span className="font-serif text-2xl text-[#e8d5b7]/30">
                    0{i + 1}
                  </span>
                </div>
                <div className={`text-sm font-sans tracking-wide-2 mb-1 ${isActive ? 'text-[#f4d4a3]' : 'text-[#e8d5b7]/70'}`}>
                  {s.name.toUpperCase()}
                </div>
                <div className="text-[10px] tracking-wide-2 text-[#e8d5b7]/40 font-sans">
                  {s.duration}
                </div>

                {/* Active indicator line */}
                {isActive && (
                  <motion.div
                    layoutId="active-line"
                    className="absolute -bottom-px left-0 right-0 h-0.5"
                    style={{ background: `linear-gradient(90deg, transparent, ${s.color}, transparent)` }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Active step detail */}
        <div className="relative rounded-3xl overflow-hidden glass-strong min-h-[360px]">
          {/* Background glow */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${steps[active].color}30 0%, transparent 70%)`,
                filter: 'blur(60px)',
              }}
            />
          </AnimatePresence>

          <div className="relative p-8 lg:p-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Step info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${active}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-serif text-5xl text-gold-gradient font-light">
                    0{active + 1}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#d4a574]/40 to-transparent" />
                  <span className="text-[10px] tracking-luxe text-[#d4a574] font-sans">
                    {steps[active].duration.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-serif text-3xl lg:text-4xl text-cream-gradient mb-5 leading-tight">
                  {steps[active].title}
                </h3>

                <p className="text-[#e8d5b7]/75 leading-relaxed font-sans">
                  {steps[active].description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Right: Specs visualization */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`specs-${active}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-3 gap-3"
              >
                {steps[active].specs.map((spec, i) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl glass text-center"
                  >
                    <div className="text-[9px] tracking-luxe text-[#e8d5b7]/50 mb-2 font-sans">
                      {spec.label.toUpperCase()}
                    </div>
                    <div className="font-serif text-xl lg:text-2xl text-[#f5ebe0]">
                      {spec.value}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4a574]/10">
            <motion.div
              className="h-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((active + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: `linear-gradient(90deg, ${steps[0].color}, ${steps[active].color})`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
