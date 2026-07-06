'use client'

import { motion } from 'framer-motion'

/**
 * Premium 3D-style coffee cup illustration with steam.
 * Pure SVG with gradients, shadows, and animated steam.
 */
export function CoffeeCup3D({ className }: { className?: string }) {
  return (
    <div className={`relative ${className ?? ''}`}>
      {/* Steam */}
      <div className="absolute inset-x-0 top-0 -translate-y-1/2 flex justify-center gap-6 pointer-events-none">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeInOut',
            }}
          >
            <svg width="32" height="80" viewBox="0 0 32 80" fill="none">
              <path
                d="M16 75 C8 60, 24 50, 16 35 C8 20, 24 10, 16 0"
                stroke="url(#steamGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
              />
              <defs>
                <linearGradient id="steamGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f5ebe0" stopOpacity="0" />
                  <stop offset="50%" stopColor="#f5ebe0" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#f5ebe0" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Main cup */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.5))' }}
      >
        <defs>
          {/* Cup body gradient */}
          <linearGradient id="cupBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3a2418" />
            <stop offset="40%" stopColor="#5c3a26" />
            <stop offset="100%" stopColor="#1a0e08" />
          </linearGradient>
          <linearGradient id="cupInner" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0a0402" />
            <stop offset="100%" stopColor="#2a1810" />
          </linearGradient>
          <radialGradient id="coffeeLiquid" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#6b3a1a" />
            <stop offset="40%" stopColor="#3d1f0a" />
            <stop offset="100%" stopColor="#1a0a04" />
          </radialGradient>
          <radialGradient id="crema" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c89860" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#8b5a2b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#5c3a1a" stopOpacity="0.4" />
          </radialGradient>
          <linearGradient id="saucer" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2a1810" />
            <stop offset="50%" stopColor="#4a2818" />
            <stop offset="100%" stopColor="#2a1810" />
          </linearGradient>
          <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b6f47" />
            <stop offset="50%" stopColor="#f4d4a3" />
            <stop offset="100%" stopColor="#8b6f47" />
          </linearGradient>
          <radialGradient id="highlight" cx="30%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#f5ebe0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f5ebe0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Saucer shadow */}
        <ellipse cx="200" cy="370" rx="160" ry="18" fill="#000" opacity="0.4" filter="blur(8px)" />

        {/* Saucer */}
        <ellipse cx="200" cy="350" rx="150" ry="22" fill="url(#saucer)" />
        <ellipse cx="200" cy="346" rx="150" ry="22" fill="none" stroke="url(#goldRim)" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="200" cy="350" rx="110" ry="14" fill="#0a0402" opacity="0.5" />

        {/* Cup body */}
        <path
          d="M 90 220 
             Q 90 200, 110 200
             L 290 200
             Q 310 200, 310 220
             L 295 340
             Q 290 350, 280 350
             L 120 350
             Q 110 350, 105 340
             Z"
          fill="url(#cupBody)"
        />

        {/* Cup body highlight */}
        <path
          d="M 90 220 
             Q 90 200, 110 200
             L 290 200
             Q 310 200, 310 220
             L 295 340
             Q 290 350, 280 350
             L 120 350
             Q 110 350, 105 340
             Z"
          fill="url(#highlight)"
        />

        {/* Cup rim (top oval) */}
        <ellipse cx="200" cy="200" rx="110" ry="22" fill="url(#cupInner)" />
        <ellipse cx="200" cy="200" rx="110" ry="22" fill="none" stroke="url(#goldRim)" strokeWidth="1.5" opacity="0.7" />

        {/* Coffee liquid surface */}
        <ellipse cx="200" cy="202" rx="100" ry="18" fill="url(#coffeeLiquid)" />
        
        {/* Crema pattern */}
        <ellipse cx="200" cy="202" rx="95" ry="16" fill="url(#crema)" opacity="0.85" />
        
        {/* Crema texture - small circles */}
        <g opacity="0.4">
          <circle cx="170" cy="198" r="3" fill="#d4a574" />
          <circle cx="220" cy="200" r="2.5" fill="#c89860" />
          <circle cx="195" cy="206" r="2" fill="#d4a574" />
          <circle cx="230" cy="205" r="3.5" fill="#b8854a" />
          <circle cx="180" cy="207" r="2" fill="#c89860" />
          <circle cx="210" cy="197" r="1.8" fill="#d4a574" />
        </g>

        {/* Handle */}
        <path
          d="M 310 230
             Q 360 235, 360 270
             Q 360 310, 305 305"
          fill="none"
          stroke="url(#cupBody)"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M 310 230
             Q 360 235, 360 270
             Q 360 310, 305 305"
          fill="none"
          stroke="url(#goldRim)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Gold accent line on cup */}
        <path
          d="M 100 280 Q 200 290, 300 280"
          fill="none"
          stroke="url(#goldRim)"
          strokeWidth="1.2"
          opacity="0.5"
        />

        {/* Brand mark on cup */}
        <g transform="translate(200, 270)" opacity="0.7">
          <text
            textAnchor="middle"
            fontFamily="Playfair Display, serif"
            fontSize="14"
            fill="#d4a574"
            letterSpacing="3"
            fontWeight="500"
          >
            MN
          </text>
          <line x1="-20" y1="10" x2="20" y2="10" stroke="#d4a574" strokeWidth="0.8" opacity="0.5" />
        </g>

        {/* Subtle reflection on cup */}
        <path
          d="M 105 220 L 110 340"
          stroke="#f5ebe0"
          strokeWidth="2"
          opacity="0.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

/** Floating coffee bean SVG */
export function CoffeeBean({ 
  className, 
  style 
}: { 
  className?: string
  style?: React.CSSProperties 
}) {
  return (
    <svg
      viewBox="0 0 64 44"
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id="beanGradFloat" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#6b3a1a" />
          <stop offset="60%" stopColor="#3a1f0a" />
          <stop offset="100%" stopColor="#1a0a04" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="22" rx="30" ry="20" fill="#3a1f0a" />
      <ellipse cx="30" cy="20" rx="28" ry="18" fill="#4a2818" />
      <path
        d="M 30 4 Q 32 22, 30 38"
        stroke="#1a0a04"
        strokeWidth="1.5"
        fill="none"
        opacity="0.8"
      />
      <ellipse cx="22" cy="14" rx="6" ry="3" fill="#5c3a1a" opacity="0.4" />
    </svg>
  )
}

/** Premium coffee bag illustration */
export function CoffeeBag({
  label,
  origin,
  className,
}: {
  label: string
  origin: string
  className?: string
}) {
  const safeId = label.replace(/\s+/g, '-').toLowerCase()
  return (
    <svg viewBox="0 0 200 280" className={className}>
      <defs>
        <linearGradient id={`bag-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d2817" />
          <stop offset="50%" stopColor="#2a1810" />
          <stop offset="100%" stopColor="#1a0e08" />
        </linearGradient>
        <linearGradient id={`bagShine-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f5ebe0" stopOpacity="0" />
          <stop offset="30%" stopColor="#f5ebe0" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#f5ebe0" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Bag shadow */}
      <ellipse cx="100" cy="265" rx="70" ry="8" fill="#000" opacity="0.4" />
      
      {/* Bag body */}
      <path
        d="M 40 60 
           L 160 60
           L 165 255
           Q 165 265, 155 265
           L 45 265
           Q 35 265, 35 255
           Z"
        fill={`url(#bag-${safeId})`}
      />
      
      {/* Tin tie top */}
      <rect x="35" y="50" width="130" height="14" fill="#1a0a04" />
      <rect x="35" y="48" width="130" height="3" fill="#d4a574" opacity="0.6" />
      
      {/* Shine overlay */}
      <path
        d="M 40 60 
           L 160 60
           L 165 255
           Q 165 265, 155 265
           L 45 265
           Q 35 265, 35 255
           Z"
        fill={`url(#bagShine-${safeId})`}
      />
      
      {/* Label area */}
      <rect x="50" y="100" width="100" height="120" fill="#0a0402" opacity="0.4" />
      <rect x="50" y="100" width="100" height="120" fill="none" stroke="#d4a574" strokeWidth="0.5" opacity="0.4" />
      
      {/* Brand mark */}
      <text
        x="100"
        y="135"
        textAnchor="middle"
        fontFamily="Playfair Display, serif"
        fontSize="11"
        fill="#d4a574"
        letterSpacing="2"
        fontWeight="600"
      >
        MAISON
      </text>
      <text
        x="100"
        y="148"
        textAnchor="middle"
        fontFamily="Playfair Display, serif"
        fontSize="9"
        fill="#c89860"
        letterSpacing="3"
      >
        NOIR
      </text>
      
      {/* Divider */}
      <line x1="70" y1="158" x2="130" y2="158" stroke="#d4a574" strokeWidth="0.5" opacity="0.5" />
      
      {/* Coffee name */}
      <text
        x="100"
        y="178"
        textAnchor="middle"
        fontFamily="Playfair Display, serif"
        fontSize="14"
        fill="#f5ebe0"
        fontWeight="500"
      >
        {label}
      </text>
      
      {/* Origin */}
      <text
        x="100"
        y="195"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="7"
        fill="#c89860"
        letterSpacing="2"
      >
        {origin.toUpperCase()}
      </text>
      
      {/* Bottom info */}
      <text
        x="100"
        y="212"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="6"
        fill="#8b6f47"
        letterSpacing="1"
      >
        SINGLE ORIGIN · 250G
      </text>
      
      {/* Valve */}
      <circle cx="155" cy="80" r="6" fill="#1a0a04" stroke="#d4a574" strokeWidth="0.5" opacity="0.6" />
      <circle cx="155" cy="80" r="3" fill="#0a0402" />
    </svg>
  )
}
