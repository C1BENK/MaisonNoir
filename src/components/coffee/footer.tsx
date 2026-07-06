'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Twitter, Facebook, Youtube, ArrowRight, Check } from 'lucide-react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.includes('@')) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3500)
    }
  }

  return (
    <footer className="relative bg-[#0a0402] noise-overlay border-t border-[#d4a574]/10">
      {/* Newsletter */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20 border-b border-[#d4a574]/10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[10px] tracking-luxe text-[#d4a574] font-sans mb-4">
              LINGKAR DALAM
            </div>
            <h3 className="font-serif text-3xl lg:text-5xl text-cream-gradient leading-tight">
              Gabung daftar.
              <br />
              <em className="text-gold-gradient not-italic font-light">Rasakan bedanya.</em>
            </h3>
            <p className="mt-4 text-[#e8d5b7]/65 font-sans leading-relaxed max-w-md">
              Microlot terbatas, panduan seduh, dan rilis khusus anggota. Dikirim ke inbox Anda sebulan sekali. Tanpa spam, selamanya.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubscribe} className="relative">
              <div className="relative flex flex-col sm:flex-row gap-3 p-2 rounded-2xl glass-strong">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@kamu.com"
                  className="flex-1 bg-transparent px-4 py-3 text-[#f5ebe0] placeholder:text-[#e8d5b7]/40 outline-none font-sans text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] text-[#14090a] text-xs tracking-wide-2 font-medium font-sans btn-premium flex items-center justify-center gap-2"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-4 h-4" /> BERLANGGANAN
                    </>
                  ) : (
                    <>
                      LANGGANAN <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-[10px] tracking-wide-2 text-[#e8d5b7]/40 font-sans">
                DENGAN BERLANGGANAN KAMU SETUJU DENGAN KEBIJAKAN PRIVASI KAMI
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <circle cx="20" cy="20" r="18" fill="none" stroke="url(#footerLogoGrad)" strokeWidth="1" />
                  <text
                    x="20"
                    y="26"
                    textAnchor="middle"
                    fontFamily="Playfair Display, serif"
                    fontSize="16"
                    fill="url(#footerLogoGrad)"
                    fontWeight="700"
                  >
                    M
                  </text>
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f4d4a3" />
                      <stop offset="100%" stopColor="#b8854a" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <div className="font-serif text-xl text-cream-gradient tracking-wide-2">
                  MAISON NOIR
                </div>
                <div className="text-[9px] tracking-luxe text-[#d4a574]/70 mt-1 font-sans">
                  ROASTER ARTISAN · SEJAK 2014
                </div>
              </div>
            </div>
            <p className="text-sm text-[#e8d5b7]/60 leading-relaxed font-sans max-w-md">
              Kopi single-origin, disangrai perlahan dalam batch kecil. Berasal langsung dari kebun keluarga. Disangrai dengan kesabaran. Disajikan dengan niat.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-8">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#d4a574]/20 flex items-center justify-center text-[#e8d5b7]/60 hover:bg-[#d4a574] hover:text-[#14090a] hover:border-[#d4a574] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-[10px] tracking-luxe text-[#d4a574] mb-4 font-sans">BELANJA</h4>
              <ul className="space-y-3">
                {['Single Origin', 'Blends', 'Langganan', 'Peralatan', 'Kartu Hadiah'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-[#e8d5b7]/65 hover:text-[#f4d4a3] transition-colors font-sans">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] tracking-luxe text-[#d4a574] mb-4 font-sans">PELAJARI</h4>
              <ul className="space-y-3">
                {['Panduan Seduh', 'Jurnal Sangrai', 'Perjalanan Asal', 'Catatan Cupping', 'Jurnal'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-[#e8d5b7]/65 hover:text-[#f4d4a3] transition-colors font-sans">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] tracking-luxe text-[#d4a574] mb-4 font-sans">PERUSAHAAN</h4>
              <ul className="space-y-3">
                {['Cerita Kami', 'Keberlanjutan', 'Grosir', 'Karier', 'Kontak'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-[#e8d5b7]/65 hover:text-[#f4d4a3] transition-colors font-sans">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#d4a574]/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] tracking-wide-2 text-[#e8d5b7]/40 font-sans">
            © 2026 MAISON NOIR COFFEE ROASTERS PTY LTD · HAK CIPTA DILINDUNGI
          </p>
          <div className="flex gap-6">
            {['Privasi', 'Syarat', 'Cookie'].map((l) => (
              <a key={l} href="#" className="text-[10px] tracking-wide-2 text-[#e8d5b7]/40 hover:text-[#d4a574] transition-colors font-sans">
                {l.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
