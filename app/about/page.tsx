'use client'

import ScrambleText from '@/components/scramble-text'
import { RevealWaveImage } from '@/components/ui/reveal-wave-image'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'

export default function AboutPage() {
  const [ready, setReady] = useState(false)
  const [section2Visible, setSection2Visible] = useState(false)
  const [section3Visible, setSection3Visible] = useState(false)
  const [section5Visible, setSection5Visible] = useState(false)
  const section2Ref = useRef<HTMLElement>(null)
  const section3Ref = useRef<HTMLElement>(null)
  const section5Ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 300)
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === section2Ref.current) setSection2Visible(true)
            if (entry.target === section3Ref.current) setSection3Visible(true)
            if (entry.target === section5Ref.current) setSection5Visible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (section2Ref.current) observer.observe(section2Ref.current)
    if (section3Ref.current) observer.observe(section3Ref.current)
    if (section5Ref.current) observer.observe(section5Ref.current)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section - Rocket Launch */}
      <section className="min-h-screen grid lg:grid-cols-2">
        {/* Left - Content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-16 xl:px-20 py-16 order-2 lg:order-1">
          <Link 
            href="/"
            className={`inline-flex items-center gap-3 text-gray-500 hover:text-white transition-all duration-500 mb-12 w-fit ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center hover:border-gray-600 transition-colors">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <span className="text-xs font-space-grotesk tracking-widest uppercase">Home</span>
          </Link>

          <div 
            className={`flex items-center gap-3 mb-8 transition-all duration-500 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-orange-500/50" />
            <div className="w-8 h-px bg-gray-800" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk">
              About NVX
            </span>
          </div>
          
          <h1 className="font-space-grotesk font-bold leading-[0.95] tracking-tight mb-8">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-white mb-1">
              <ScrambleText text="Funding the" trigger={ready} delay={0} speed={20} hover />
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-white mb-1">
              <ScrambleText text="companies" trigger={ready} delay={80} speed={20} hover />
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-gray-600 mb-1">
              <ScrambleText text="the future" trigger={ready} delay={160} speed={20} hover />
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-gray-600">
              <ScrambleText text="can't miss." trigger={ready} delay={240} speed={20} hover />
            </span>
          </h1>

          <p 
            className={`text-gray-500 text-lg leading-relaxed max-w-md font-space-grotesk transition-all duration-700 delay-500 ${
              ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            We partner with visionary founders at the earliest stages, 
            providing the capital and expertise to transform bold ideas into world-changing companies.
          </p>

          <div 
            className={`mt-12 flex items-center gap-3 transition-all duration-700 delay-700 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-8 h-px bg-gray-800" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600 font-space-grotesk">
              Scroll to explore
            </span>
          </div>
        </div>

        {/* Right - RevealWaveImage (Rocket Launch) */}
        <div className="relative h-[50vh] lg:h-auto order-1 lg:order-2">
          <div className="absolute inset-0">
            <RevealWaveImage
              src="https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=2070&auto=format&fit=crop"
              waveSpeed={0.4}
              waveFrequency={2.5}
              waveAmplitude={0.25}
              revealRadius={0.4}
              revealSoftness={0.7}
              pixelSize={2}
              mouseRadius={0.35}
              className="w-full h-full"
            />
          </div>
          {/* Gradient overlay for text readability on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:hidden" />
        </div>
      </section>

      {/* Section 2 - Our Story (Image Left, Text Right) */}
      <section ref={section2Ref} className="min-h-screen grid lg:grid-cols-2 border-t border-gray-900/50">
        {/* Left - RevealWaveImage (Circuit/Tech) */}
        <div className="relative h-[50vh] lg:h-auto">
          <div className="absolute inset-0">
            <RevealWaveImage
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
              waveSpeed={0.3}
              waveFrequency={3.0}
              waveAmplitude={0.2}
              revealRadius={0.35}
              revealSoftness={0.8}
              pixelSize={2}
              mouseRadius={0.3}
              className="w-full h-full"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent lg:hidden" />
        </div>

        {/* Right - Content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-16 xl:px-20 py-20">
          <div 
            className={`flex items-center gap-3 mb-8 transition-all duration-500 ${
              section2Visible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-orange-500/50" />
            <div className="w-8 h-px bg-gray-800" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk">
              Our Story
            </span>
          </div>

          <h2 className="font-space-grotesk font-bold leading-[0.95] tracking-tight mb-8">
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-white mb-1">
              <ScrambleText text="Built by" trigger={section2Visible} delay={0} speed={25} hover />
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-gray-600">
              <ScrambleText text="operators." trigger={section2Visible} delay={100} speed={25} hover />
            </span>
          </h2>

          <div 
            className={`space-y-6 transition-all duration-700 delay-300 ${
              section2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-gray-400 text-lg leading-relaxed font-space-grotesk">
              NVX was founded with a singular belief: the best investors are those who have built. 
              We're a team of former founders, engineers, and operators who understand the journey 
              from zero to one.
            </p>
            <p className="text-gray-500 text-base leading-relaxed">
              Our partners have collectively built companies valued at over $10B, led engineering 
              teams at the world's most influential technology companies, and invested in 
              category-defining startups before they became household names.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 - Thesis (Text Left, Image Right) */}
      <section ref={section3Ref} className="min-h-screen grid lg:grid-cols-2 border-t border-gray-900/50">
        {/* Left - Content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-16 xl:px-20 py-20 order-2 lg:order-1">
          <div 
            className={`flex items-center gap-3 mb-8 transition-all duration-500 ${
              section3Visible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-orange-500/50" />
            <div className="w-8 h-px bg-gray-800" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk">
              Thesis
            </span>
          </div>

          <h2 className="font-space-grotesk font-bold leading-[0.95] tracking-tight mb-10">
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-white mb-1">
              <ScrambleText text="What we" trigger={section3Visible} delay={0} speed={25} hover />
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-gray-600">
              <ScrambleText text="look for." trigger={section3Visible} delay={100} speed={25} hover />
            </span>
          </h2>

          <div className="space-y-8">
            <article 
              className={`transition-all duration-700 delay-300 ${
                section3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-orange-500/60 font-mono text-sm mt-1">01</span>
                <div>
                  <h3 className="text-white font-space-grotesk font-medium text-lg mb-2">
                    Infrastructure First
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    We back teams building foundational infrastructure—the picks and shovels of the next technological era.
                  </p>
                </div>
              </div>
            </article>
            
            <article 
              className={`transition-all duration-700 delay-500 ${
                section3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-orange-500/60 font-mono text-sm mt-1">02</span>
                <div>
                  <h3 className="text-white font-space-grotesk font-medium text-lg mb-2">
                    Category Creators
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Founders defining entirely new markets in AI, developer tools, and enterprise software.
                  </p>
                </div>
              </div>
            </article>
            
            <article 
              className={`transition-all duration-700 delay-700 ${
                section3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-orange-500/60 font-mono text-sm mt-1">03</span>
                <div>
                  <h3 className="text-white font-space-grotesk font-medium text-lg mb-2">
                    Long-term Partners
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Capital is just the start. We bring strategic guidance, technical depth, and decades of network.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Right - RevealWaveImage (AI/Neural) */}
        <div className="relative h-[50vh] lg:h-auto order-1 lg:order-2">
          <div className="absolute inset-0">
            <RevealWaveImage
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop"
              waveSpeed={0.35}
              waveFrequency={2.0}
              waveAmplitude={0.3}
              revealRadius={0.4}
              revealSoftness={0.75}
              pixelSize={2}
              mouseRadius={0.35}
              className="w-full h-full"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:hidden" />
        </div>
      </section>

      {/* Footer CTA Section - Full Width Image */}
      <section ref={section5Ref} className="relative h-screen overflow-hidden border-t border-gray-900/50">
        {/* Full-width RevealWaveImage background */}
        <div className="absolute inset-0 w-full h-full">
          <RevealWaveImage
            src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop"
            waveSpeed={0.2}
            waveFrequency={1.5}
            waveAmplitude={0.35}
            revealRadius={0.45}
            revealSoftness={0.8}
            pixelSize={2}
            mouseRadius={0.4}
            className="w-full h-full"
          />
        </div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <h2 className="font-space-grotesk font-bold leading-[0.95] tracking-tight mb-6">
            <span className="block text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-white mb-1">
              <ScrambleText text="Let's build" trigger={section5Visible} delay={0} speed={25} hover />
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-gray-400">
              <ScrambleText text="the future." trigger={section5Visible} delay={100} speed={25} hover />
            </span>
          </h2>

          <p 
            className={`text-gray-400 text-lg mb-10 font-space-grotesk max-w-md transition-all duration-700 delay-300 ${
              section5Visible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Whether you're a founder with a bold vision or a potential partner—we'd love to hear from you.
          </p>

          <div 
            className={`transition-all duration-700 delay-500 ${
              section5Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-gray-100 rounded-full transition-all text-sm font-space-grotesk font-medium group"
            >
              Contact Us
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Footer bar at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 z-10 py-6 px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs font-space-grotesk">
              © {new Date().getFullYear()} NVX Capital. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <Link href="/contact" className="text-gray-400 hover:text-white text-xs font-space-grotesk transition-colors">
                Contact
              </Link>
              <span className="text-gray-700 text-xs">|</span>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xs font-space-grotesk transition-colors">
                Twitter
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xs font-space-grotesk transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
