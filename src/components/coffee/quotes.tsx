'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Coffee, Sunrise, CloudRain, Flame, Heart } from 'lucide-react'

type Quote = {
  text: string
  author: string
  context: string
  icon: typeof Coffee
  accent: string
}

const quotes: Quote[] = [
  {
    text: 'Seperti biji kopi yang baru menemukan air panas—setiap masalah yang sedang kamu hadapi hanyalah proses pembukaan rasa. Yang pahit hari ini, besok akan menjadi kekuatan.',
    author: 'Untukmu yang sedang lelah',
    context: 'Saat masalah datang bertubi-tubi',
    icon: Coffee,
    accent: '#d4a574',
  },
  {
    text: 'Kopi terbaik tidak pernah dibuat dengan terburu-buru. Begitu juga hidup. Bersabarlah dengan prosesmu—beberapa hal hanya bisa matang dalam waktu.',
    author: 'Catatan Sang Roaster',
    context: 'Saat merasa tertinggal dari orang lain',
    icon: Flame,
    accent: '#e8a878',
  },
  {
    text: 'Tidak ada kopi yang lahir tanpa pahit terlebih dahulu. Tidak ada cerita besar yang lahir tanpa air mata. Pahit hari ini adalah manis yang sedang menua.',
    author: 'Pelajaran dari Biji Hijau',
    context: 'Saat sedang berada di titik terendah',
    icon: Heart,
    accent: '#c89860',
  },
  {
    text: 'Hujan bukan musuh kopi—justru ia yang membuat buahnya matang sempurna. Begitu juga kesulitan dalam hidupmu; ia bukan kegagalan, ia adalah matang.',
    author: 'Dari Kebun di Sumatra',
    context: 'Saat badai hidup sedang datang',
    icon: CloudRain,
    accent: '#8b6f47',
  },
  {
    text: 'Setiap pagi, jutaan cangkir kopi dibuat di seluruh dunia—dan setiap cangkir dimulai dari air mendidih. Jika hidupmu sedang "mendidih", itu artinya sesuatu yang hangat sedang disiapkan untukmu.',
    author: 'Renungan Pagi',
    context: 'Saat hidup terasa terlalu panas',
    icon: Sunrise,
    accent: '#f4d4a3',
  },
]

export function CoffeeQuotes() {
  const [active, setActive] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Auto-advance quotes
  useEffect(() => {
    const startAuto = () => {
      intervalRef.current = setInterval(() => {
        setActive((prev) => (prev + 1) % quotes.length)
      }, 7000)
    }
    startAuto()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  // Pause on hover/touch
  const pause = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }
  const resume = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setActive((prev) => (prev + 1) % quotes.length)
      }, 7000)
    }
  }

  const handleSelect = (i: number) => {
    setActive(i)
    pause()
    // Resume after a delay
    setTimeout(resume, 10000)
  }

  const current = quotes[active]
  const Icon = current.icon

  return (
    <section
      id="quotes"
      className="relative py-32 bg-section-dark noise-overlay overflow-hidden"
    >
      <div className="section-divider max-w-7xl mx-auto" />

      {/* Background ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={`glow-${active}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-25"
            style={{
              background: `radial-gradient(circle, ${current.accent}50 0%, transparent 70%)`,
              filter: 'blur(80px)',
            }}
          />
        </AnimatePresence>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
            KATA PENYEMANGAT
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
            Apa yang Kopi
            <br />
            <em className="text-gold-gradient not-italic font-light">Ajarkan pada Kita</em>
          </h2>
          <p className="mt-6 text-[#e8d5b7]/70 font-sans leading-relaxed max-w-2xl mx-auto">
            Di balik setiap cangkir, ada hikmah yang menunggu untuk diseduh. Lima pelajaran dari biji kopi—untuk hari-harimu yang sulit.
          </p>
        </div>

        {/* Main quote card */}
        <div
          className="relative rounded-3xl glass-strong p-8 sm:p-12 lg:p-16 min-h-[420px] flex flex-col justify-center"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onTouchStart={pause}
          onTouchEnd={resume}
        >
          {/* Decorative quote mark */}
          <Quote className="absolute top-8 right-8 sm:top-10 sm:right-10 w-16 h-16 sm:w-20 sm:h-20 text-[#d4a574]/10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Icon */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${current.accent}40, ${current.accent}10)`,
                    border: `1px solid ${current.accent}40`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: current.accent }} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] tracking-luxe text-[#d4a574] font-sans mb-1">
                    KUTIPAN {String(active + 1).padStart(2, '0')} DARI {String(quotes.length).padStart(2, '0')}
                  </div>
                  <div className="text-xs tracking-wide-2 text-[#e8d5b7]/60 font-sans">
                    {current.context}
                  </div>
                </div>
              </div>

              {/* Quote text */}
              <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-cream-gradient leading-relaxed italic font-light">
                "{current.text}"
              </p>

              {/* Author */}
              <div className="mt-8 flex items-center gap-3">
                <div className="h-px w-12 bg-gradient-to-r from-[#d4a574] to-transparent" />
                <span className="text-sm tracking-wide-2 text-[#d4a574] font-sans">
                  — {current.author.toUpperCase()}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress indicator */}
          <div className="absolute bottom-8 left-8 right-8 sm:left-12 sm:right-12 flex items-center gap-2">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className="group flex-1 h-1 rounded-full overflow-hidden bg-[#d4a574]/15 relative"
                aria-label={`Lihat kutipan ${i + 1}`}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${quotes[i].accent}, #d4a574)`,
                  }}
                  initial={{ width: '0%' }}
                  animate={{ width: i === active ? '100%' : i < active ? '100%' : '0%' }}
                  transition={{
                    duration: i === active ? 7 : 0.3,
                    ease: i === active ? 'linear' : 'easeOut',
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Quote selector dots */}
        <div className="flex justify-center gap-3 mt-8">
          {quotes.map((q, i) => {
            const DotIcon = q.icon
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-500 ${
                  i === active
                    ? 'glass-strong gold-glow border-[#d4a574]/40'
                    : 'border-[#d4a574]/15 hover:border-[#d4a574]/40 glass'
                }`}
                aria-label={`Pilih kutipan ${i + 1}`}
              >
                <DotIcon
                  className="w-3.5 h-3.5"
                  style={{ color: i === active ? q.accent : '#8b6f47' }}
                  strokeWidth={1.8}
                />
                <span
                  className={`text-[10px] tracking-wide-2 font-sans transition-colors ${
                    i === active ? 'text-[#f4d4a3]' : 'text-[#e8d5b7]/50 group-hover:text-[#e8d5b7]/80'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
