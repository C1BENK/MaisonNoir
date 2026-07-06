'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'

const locations = [
  {
    name: 'The Atelier',
    address: '412 Bourke Street, Surry Hills',
    city: 'Sydney, NSW 2010',
    hours: 'Mon–Sun · 7am — 8pm',
    phone: '+61 2 8540 1914',
    flagship: true,
  },
  {
    name: 'The Roastery',
    address: '88 Carr Street, Coogee',
    city: 'Sydney, NSW 2034',
    hours: 'Wed–Sun · 8am — 4pm',
    phone: '+61 2 9665 7782',
    flagship: false,
  },
  {
    name: 'The Counter',
    address: 'Level 3, Queen Victoria Building',
    city: 'Sydney, NSW 2000',
    hours: 'Mon–Sat · 9am — 6pm',
    phone: '+61 2 9264 3380',
    flagship: false,
  },
]

export function Visit() {
  return (
    <section id="visit" className="relative py-32 bg-section-dark noise-overlay">
      <div className="section-divider max-w-7xl mx-auto" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block text-[10px] tracking-luxe text-[#d4a574] font-sans mb-5 px-3 py-1.5 border border-[#d4a574]/30 rounded-full">
            FIND US
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-gradient leading-tight">
            Three Homes,
            <br />
            <em className="text-gold-gradient not-italic font-light">One Obsession</em>
          </h2>
          <p className="mt-6 text-[#e8d5b7]/70 font-sans leading-relaxed">
            Each location is a slightly different expression of the same philosophy. Visit the Atelier for the full experience.
          </p>
        </div>

        {/* Locations grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl glass-strong gold-glow-hover group ${
                loc.flagship ? 'lg:scale-105 lg:-my-2' : ''
              }`}
            >
              {loc.flagship && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#f4d4a3] to-[#d4a574] text-[#14090a] text-[9px] tracking-luxe font-sans rounded-full font-medium">
                  FLAGSHIP
                </div>
              )}

              <div className="mb-6">
                <div className="text-[10px] tracking-luxe text-[#d4a574] mb-2 font-sans">
                  0{i + 1} · LOCATION
                </div>
                <h3 className="font-serif text-3xl text-cream-gradient">{loc.name}</h3>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 text-[#d4a574] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#e8d5b7]/80 font-sans">
                    {loc.address}
                    <br />
                    <span className="text-[#e8d5b7]/60">{loc.city}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-4 h-4 text-[#d4a574] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#e8d5b7]/80 font-sans">{loc.hours}</div>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-4 h-4 text-[#d4a574] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#e8d5b7]/80 font-sans">{loc.phone}</div>
                </div>
              </div>

              <button className="w-full py-3 rounded-full border border-[#d4a574]/30 text-[#d4a574] text-[10px] tracking-luxe font-sans hover:bg-[#d4a574] hover:text-[#14090a] hover:border-[#d4a574] transition-all">
                GET DIRECTIONS
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
