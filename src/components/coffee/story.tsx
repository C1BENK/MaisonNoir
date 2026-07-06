'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Mountain, Flame, Heart } from 'lucide-react'

const pillars = [
  {
    icon: Leaf,
    title: 'Ethically Sourced',
    description:
      'We pay 2.4x the commodity price directly to farming families. Long-term contracts mean stability for them, consistency for us.',
  },
  {
    icon: Mountain,
    title: 'High Altitude',
    description:
      'All our beans grow above 1,400m. Slow maturation at altitude produces denser beans with more complex flavor compounds.',
  },
  {
    icon: Flame,
    title: 'Roasted To Order',
    description:
      'We roast in 12kg batches, three times a week. Your coffee ships within 48 hours of leaving the drum—never sitting on shelves.',
  },
  {
    icon: Heart,
    title: 'Small Batches',
    description:
      'Each lot is cupped and scored by our Q-graders. Only beans scoring 86+ make it into our bags. The rest go to compost.',
  },
]

export function Story() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [120, -120])
  const y3 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.4])

  return (
    <section
      id="story"
      ref={ref}
      className="relative py-32 bg-section-dark noise-overlay overflow-hidden"
    >
      <div className="section-divider max-w-7xl mx-auto" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Intro */}
        <motion.div
          style={{ opacity }}
          className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-24"
        >
          <div className="lg:col-span-7">
            <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
              OUR PHILOSOPHY
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-cream-gradient leading-[1.05]">
              Coffee is not a
              <br />
              <em className="text-gold-gradient not-italic font-light">commodity.</em>
              <br />
              It is a relationship.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#e8d5b7]/75 leading-relaxed font-sans">
              For twelve years, we have built direct-trade partnerships with 38 family farms across nine countries. We know their harvest schedules, their children's names, and the precise week their cherries reach peak ripeness. This intimacy is the only way to source extraordinary coffee—consistently, ethically, and at a price that lets them thrive.
            </p>
          </div>
        </motion.div>

        {/* Parallax visual */}
        <div className="relative h-[400px] lg:h-[500px] mb-24 rounded-3xl overflow-hidden glass-strong">
          {/* Layer 1 - back gradient */}
          <motion.div
            style={{ y: y2 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(212,165,116,0.15) 0%, transparent 60%)',
              }}
            />
          </motion.div>

          {/* Layer 2 - mountain illustration */}
          <motion.svg
            style={{ y: y3 }}
            viewBox="0 0 1200 500"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="mountainGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3d2817" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#1a0e08" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="mountainGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2a1810" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0a0402" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="mountainGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1a0a04" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* Far mountains */}
            <path
              d="M 0 350 L 150 200 L 280 280 L 400 180 L 550 250 L 700 170 L 850 240 L 1000 190 L 1200 260 L 1200 500 L 0 500 Z"
              fill="url(#mountainGrad1)"
            />
            {/* Mid mountains */}
            <path
              d="M 0 400 L 200 280 L 350 340 L 500 260 L 650 320 L 800 270 L 950 330 L 1100 280 L 1200 320 L 1200 500 L 0 500 Z"
              fill="url(#mountainGrad2)"
            />
            {/* Near hills */}
            <path
              d="M 0 450 L 100 380 L 250 420 L 400 370 L 550 410 L 700 380 L 850 420 L 1000 390 L 1200 410 L 1200 500 L 0 500 Z"
              fill="url(#mountainGrad3)"
            />

            {/* Sun */}
            <circle cx="900" cy="150" r="40" fill="#d4a574" opacity="0.4" />
            <circle cx="900" cy="150" r="60" fill="#d4a574" opacity="0.15" />
          </motion.svg>

          {/* Layer 3 - text overlay */}
          <motion.div
            style={{ y: y1 }}
            className="relative h-full flex flex-col items-center justify-center text-center p-8"
          >
            <div className="text-[10px] tracking-luxe text-[#d4a574] font-sans mb-4">
              THE ORIGIN STORY
            </div>
            <p className="font-serif text-2xl lg:text-4xl text-cream-gradient italic max-w-2xl leading-relaxed">
              "From the volcanic slopes of Antigua to the cup in your hand—every sip carries the labor of forty hands."
            </p>
            <div className="mt-6 text-xs tracking-wide-2 text-[#e8d5b7]/60 font-sans">
              — ALESSANDRO MORETTI, FOUNDER & MASTER ROASTER
            </div>
          </motion.div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#14090a] to-transparent pointer-events-none" />
        </div>

        {/* Pillars grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group p-6 rounded-2xl glass gold-glow-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4a574]/20 to-[#8b6f47]/10 border border-[#d4a574]/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="w-5 h-5 text-[#d4a574]" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl text-cream-gradient mb-3">{p.title}</h3>
                <p className="text-sm text-[#e8d5b7]/65 leading-relaxed font-sans">
                  {p.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
