'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Star } from 'lucide-react'
import { CoffeeCup3D, CoffeeBean } from './illustrations'

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const cupY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const cupRotate = useTransform(scrollYProgress, [0, 1], [0, 15])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    // Detect touch device
    const isTouchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0)

    // Mouse move handler (desktop)
    const onMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const x = (e.clientX - w / 2) / (w / 2)
      const y = (e.clientY - h / 2) / (h / 2)
      setMouse({ x, y })
    }

    // Touch move handler (mobile / Android)
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return
      const touch = e.touches[0]
      const w = window.innerWidth
      const h = window.innerHeight
      const x = (touch.clientX - w / 2) / (w / 2)
      const y = (touch.clientY - h / 2) / (h / 2)
      // Clamp values
      setMouse({
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      })
    }

    // Touch end → smooth return to center
    const onTouchEnd = () => {
      setMouse({ x: 0, y: 0 })
    }

    // Device orientation handler (gyroscope on mobile)
    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      // gamma: left-right tilt (-90 to 90)
      // beta: front-back tilt (-180 to 180)
      if (e.gamma == null || e.beta == null) return
      const x = Math.max(-1, Math.min(1, e.gamma / 45))
      const y = Math.max(-1, Math.min(1, (e.beta - 30) / 45))
      setMouse({ x, y })
    }

    if (isTouchDevice) {
      window.addEventListener('touchmove', onTouchMove, { passive: true })
      window.addEventListener('touchend', onTouchEnd, { passive: true })
      // Try to enable gyroscope (iOS 13+ requires permission; Android Chrome usually doesn't)
      const tryGyro = async () => {
        try {
          const DONT = e as unknown as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } }
          const DOE = DONT.DeviceOrientationEvent
          if (DOE && typeof DOE.requestPermission === 'function') {
            // iOS path - requires user gesture; will request on first touch
          } else {
            window.addEventListener('deviceorientation', onDeviceOrientation, true)
          }
        } catch {
          /* ignore */
        }
      }
      tryGyro()
    } else {
      window.addEventListener('mousemove', onMouseMove)
    }

    // Always listen for orientation as a fallback (Android Chrome fires without permission)
    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', onDeviceOrientation, true)
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('deviceorientation', onDeviceOrientation, true)
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-hero-radial overflow-hidden noise-overlay"
    >
      {/* Background ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(212,165,116,0.4) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(139,90,43,0.5) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      {/* Floating beans (parallax background) */}
      <FloatingBean className="absolute top-[18%] left-[8%] w-12 opacity-60" delay={0} duration={9} mouseFactor={20} mouse={mouse} />
      <FloatingBean className="absolute top-[30%] right-[10%] w-10 opacity-50" delay={1.5} duration={7} mouseFactor={-30} mouse={mouse} />
      <FloatingBean className="absolute bottom-[25%] left-[15%] w-8 opacity-40" delay={0.8} duration={8} mouseFactor={15} mouse={mouse} />
      <FloatingBean className="absolute top-[60%] right-[20%] w-14 opacity-30" delay={2} duration={10} mouseFactor={-20} mouse={mouse} />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-32 pb-20 lg:pt-40 min-h-screen flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text content */}
          <motion.div style={{ y: textY, opacity }} className="text-center lg:text-left order-2 lg:order-1">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 mb-8 rounded-full glass"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#d4a574] text-[#d4a574]" />
                ))}
              </div>
              <span className="text-[10px] tracking-luxe text-[#e8d5b7]/80 font-sans">
                RATING 5.0 · 2.847 ULASAN
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] font-medium text-cream-gradient"
            >
              Ritual Kopi
              <br />
              yang <em className="text-gold-gradient not-italic font-light">Sempurna</em>.
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-8 text-base sm:text-lg text-[#e8d5b7]/70 max-w-md mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              Biji single-origin, disangrai perlahan dalam batch kecil di bawah pengawasan master roaster. Berasal langsung dari kebun keluarga di sabuk khatulistiwa.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#coffees"
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] text-[#14090a] text-sm tracking-wide-2 font-medium font-sans btn-premium overflow-hidden"
              >
                <span className="relative z-10">JELAJAHI KOPI</span>
              </a>
              <a
                href="#story"
                className="px-8 py-4 rounded-full border border-[#d4a574]/30 text-[#f5ebe0] text-sm tracking-wide-2 hover:border-[#d4a574]/70 hover:bg-[#d4a574]/5 transition-all font-sans"
              >
                CERITA KAMI
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="mt-14 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
            >
              {[
                { value: '12', label: 'Asal' },
                { value: '48j', label: 'Sangrai Segar' },
                { value: '∞', label: 'Dicinta Tiap Hari' },
              ].map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="font-serif text-3xl text-gold-gradient font-medium">{s.value}</div>
                  <div className="text-[10px] tracking-luxe text-[#e8d5b7]/50 mt-1 font-sans uppercase">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Coffee Cup */}
          <motion.div
            style={{ y: cupY, rotate: cupRotate }}
            className="relative order-1 lg:order-2 flex justify-center items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative perspective-2000"
            >
              <div
                className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] preserve-3d transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateY(${mouse.x * 12}deg) rotateX(${-mouse.y * 8}deg)`,
                }}
              >
                <CoffeeCup3D className="w-full h-full" />
              </div>

              {/* Glow behind cup */}
              <div
                className="absolute inset-0 -z-10 rounded-full opacity-60"
                style={{
                  background: 'radial-gradient(circle at center, rgba(212,165,116,0.3) 0%, transparent 60%)',
                  filter: 'blur(40px)',
                }}
              />
            </motion.div>

            {/* Floating ring accent */}
            <motion.div
              className="absolute -inset-8 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            >
              <svg viewBox="0 0 600 600" className="w-full h-full">
                <circle
                  cx="300"
                  cy="300"
                  r="270"
                  fill="none"
                  stroke="#d4a574"
                  strokeWidth="0.5"
                  strokeDasharray="2 8"
                  opacity="0.4"
                />
                <circle
                  cx="300"
                  cy="300"
                  r="240"
                  fill="none"
                  stroke="#d4a574"
                  strokeWidth="0.3"
                  strokeDasharray="1 4"
                  opacity="0.3"
                />
              </svg>
            </motion.div>

            {/* Mobile hint */}
            <div className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] tracking-luxe text-[#d4a574]/60 font-sans whitespace-nowrap">
              GERAKKAN JARI ATAU MIRINGKAN HP
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-luxe text-[#e8d5b7]/50 font-sans">GULIR</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ArrowDown className="w-4 h-4 text-[#d4a574]/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function FloatingBean({
  className,
  delay,
  duration,
  mouseFactor,
  mouse,
}: {
  className: string
  delay: number
  duration: number
  mouseFactor: number
  mouse: { x: number; y: number }
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -25, 0],
        rotate: [0, 15, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
      style={{
        x: mouse.x * mouseFactor,
        y: mouse.y * mouseFactor * 0.5,
      }}
    >
      <CoffeeBean className="w-full h-auto" />
    </motion.div>
  )
}
