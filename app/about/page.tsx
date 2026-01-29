'use client'

import AboutParticleText from '@/components/about-particle-text'
import ThesisParticleText from '@/components/thesis-particle-text'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const firstSectionOpacity = Math.max(0, 1 - scrollY / 500)
  const secondSectionOpacity = Math.min(1, Math.max(0, (scrollY - 300) / 500))

  return (
    <div className="bg-black">
      {/* First Section - About */}
      <div 
        className="w-full h-dvh flex sticky top-0"
        style={{ opacity: firstSectionOpacity }}
      >
        <div className="w-1/2 relative">
          <AboutParticleText />
        </div>
        <div className="w-1/2 flex items-center justify-center p-8 md:p-16">
          <div className="max-w-2xl">
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-space-grotesk font-medium leading-relaxed mb-8">
              Funding the companies the future can't afford to miss
            </h1>
            <Link 
              href="/"
              className="inline-block font-mono text-gray-300 hover:text-white transition-colors text-sm md:text-base"
            >
              ← back home
            </Link>
          </div>
        </div>
      </div>

      {/* Second Section - Thesis */}
      <div 
        className="w-full h-dvh flex items-center"
        style={{ opacity: secondSectionOpacity }}
      >
        <div className="w-1/2 flex items-center justify-center p-8 md:p-16">
          <div className="max-w-xl">
            <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-6">
              Our Investment Thesis
            </h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              We invest in early-stage companies that are building foundational infrastructure for the next generation of technology. Our focus is on teams that demonstrate exceptional technical depth and a clear vision for transforming industries.
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              We look for founders who are not just building products, but creating entirely new categories. These are the companies that will define the next decade of innovation in AI, developer tools, and enterprise software.
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Our approach is hands-on and long-term. We partner with founders from day one, providing not just capital but strategic guidance, technical expertise, and access to our extensive network of operators and builders.
            </p>
          </div>
        </div>
        <div className="w-1/2 relative h-full">
          <ThesisParticleText />
        </div>
      </div>
    </div>
  )
}
