'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Kopi', href: '#coffees' },
  { label: 'Penyeduhan', href: '#brewing' },
  { label: 'Menu', href: '#menu' },
  { label: 'Tingkat Sangrai', href: '#roast' },
  { label: 'Kutipan', href: '#quotes' },
  { label: 'Cerita', href: '#story' },
  { label: 'Kunjungi', href: '#visit' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled
          ? 'py-3 bg-[#14090a]/80 backdrop-blur-xl border-b border-[#d4a574]/10'
          : 'py-6 bg-transparent'
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg viewBox="0 0 40 40" className="w-full h-full">
              <circle cx="20" cy="20" r="18" fill="none" stroke="url(#logoGrad)" strokeWidth="1" />
              <text
                x="20"
                y="26"
                textAnchor="middle"
                fontFamily="Playfair Display, serif"
                fontSize="16"
                fill="url(#logoGrad)"
                fontWeight="700"
              >
                M
              </text>
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f4d4a3" />
                  <stop offset="100%" stopColor="#b8854a" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="leading-none">
            <div className="font-serif text-lg font-semibold text-cream-gradient tracking-wide-2">
              MAISON NOIR
            </div>
            <div className="text-[9px] tracking-luxe text-[#d4a574]/70 mt-1 font-sans">
              ROASTER ARTISAN · SEJAK 2014
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#e8d5b7]/70 hover:text-[#f4d4a3] transition-colors duration-300 tracking-wide-2 relative group font-sans"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#d4a574] group-hover:w-full transition-all duration-500" />
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 px-5 py-2.5 text-xs tracking-wide-2 text-[#14090a] bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] hover:from-[#f4d4a3] hover:to-[#f4d4a3] rounded-full btn-premium font-sans font-medium">
            <ShoppingBag className="w-3.5 h-3.5" />
            PESAN SEKARANG
          </button>

          <button
            className="lg:hidden p-2 text-[#f5ebe0]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Buka menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass-strong mt-3 mx-6 rounded-2xl"
          >
            <nav className="flex flex-col p-6 gap-5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-[#e8d5b7]/80 hover:text-[#f4d4a3] tracking-wide-2 font-sans"
                >
                  {l.label.toUpperCase()}
                </a>
              ))}
              <button className="mt-2 px-5 py-3 text-xs tracking-wide-2 text-[#14090a] bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] rounded-full font-sans font-medium">
                PESAN SEKARANG
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
