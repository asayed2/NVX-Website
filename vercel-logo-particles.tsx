'use client'

import { RevealWaveImage } from '@/components/ui/reveal-wave-image'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Component() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative w-full h-dvh bg-black overflow-hidden">
      {/* RevealWaveImage Background */}
      <div className="absolute inset-0">
        <RevealWaveImage
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
          waveSpeed={0.3}
          waveFrequency={2.0}
          waveAmplitude={0.3}
          revealRadius={0.35}
          revealSoftness={0.8}
          pixelSize={2}
          mouseRadius={0.3}
          className="w-full h-full"
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      {/* Content overlay */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Logo */}
        <h1 
          className={`font-space-grotesk font-bold text-white text-7xl sm:text-8xl md:text-9xl lg:text-[180px] tracking-tighter leading-none transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          nvx.
        </h1>

        {/* Tagline */}
        <p 
          className={`mt-6 text-gray-400 text-xs sm:text-sm tracking-[0.3em] uppercase font-space-grotesk transition-all duration-1000 delay-300 ${
            mounted ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-3">
            <span className="w-6 h-px bg-gray-600" />
            Venture Capital
            <span className="w-6 h-px bg-gray-600" />
          </span>
        </p>
      </div>

      {/* Navigation */}
      <nav 
        className={`absolute bottom-12 sm:bottom-16 w-full flex justify-center gap-16 sm:gap-24 px-8 z-20 transition-all duration-700 delay-500 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <Link 
          href="/about"
          className="group relative font-space-grotesk text-sm tracking-wide text-gray-400 hover:text-white transition-colors duration-300"
        >
          about
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
        </Link>
        <Link 
          href="/contact"
          className="group relative font-space-grotesk text-sm tracking-wide text-gray-400 hover:text-white transition-colors duration-300"
        >
          contact
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
        </Link>
      </nav>

      {/* Corner decorations */}
      <div 
        className={`absolute top-6 left-6 w-10 h-10 border-l border-t border-white/20 transition-all duration-1000 delay-700 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div 
        className={`absolute top-6 right-6 w-10 h-10 border-r border-t border-white/20 transition-all duration-1000 delay-700 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div 
        className={`absolute bottom-6 left-6 w-10 h-10 border-l border-b border-white/20 transition-all duration-1000 delay-700 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div 
        className={`absolute bottom-6 right-6 w-10 h-10 border-r border-b border-white/20 transition-all duration-1000 delay-700 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
