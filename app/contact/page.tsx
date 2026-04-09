'use client'

import ScrambleText from '@/components/scramble-text'
import { RevealWaveImage } from '@/components/ui/reveal-wave-image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type FormType = 'founder' | 'investor' | 'partner'

interface FormData {
  name: string
  email: string
  company: string
  website: string
  message: string
  stage?: string
  raising?: string
  firm?: string
  checkSize?: string
  partnerType?: string
}

const formImages: Record<FormType, string> = {
  founder: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop',
  investor: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  partner: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop'
}

export default function ContactPage() {
  const [ready, setReady] = useState(false)
  const [activeForm, setActiveForm] = useState<FormType>('founder')
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    website: '',
    message: '',
    stage: '',
    raising: '',
    firm: '',
    checkSize: '',
    partnerType: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      website: '',
      message: '',
      stage: '',
      raising: '',
      firm: '',
      checkSize: '',
      partnerType: ''
    })
    setSubmitted(false)
  }

  const inputClasses = "w-full bg-transparent border-b border-gray-800 py-3 text-white placeholder-gray-600 focus:border-orange-500/50 focus:outline-none transition-colors font-space-grotesk text-sm"
  const selectClasses = "w-full bg-black border-b border-gray-800 py-3 text-white focus:border-orange-500/50 focus:outline-none transition-colors font-space-grotesk text-sm appearance-none cursor-pointer"

  return (
    <div className="bg-black min-h-screen">
      {/* Main Section - Split Screen */}
      <section className="min-h-screen grid lg:grid-cols-2">
        {/* Left - Form Content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-16 xl:px-20 py-16 order-2 lg:order-1 overflow-y-auto">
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
              Contact
            </span>
          </div>

          <h1 className="font-space-grotesk font-bold leading-[0.95] tracking-tight mb-6">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-white mb-1">
              <ScrambleText text="Let's" trigger={ready} delay={0} speed={20} hover />
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-gray-600">
              <ScrambleText text="connect." trigger={ready} delay={100} speed={20} hover />
            </span>
          </h1>

          <p 
            className={`text-gray-500 text-base mb-10 font-space-grotesk max-w-md transition-all duration-700 delay-300 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Select the option that best describes you, and we'll make sure your message reaches the right team.
          </p>

          {/* Form Type Selector */}
          <div 
            className={`flex flex-wrap gap-3 mb-10 transition-all duration-700 delay-400 ${
              ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {(['founder', 'investor', 'partner'] as FormType[]).map((type) => (
              <button
                key={type}
                onClick={() => {
                  setActiveForm(type)
                  resetForm()
                }}
                className={`px-5 py-2.5 rounded-full border font-space-grotesk text-xs transition-all duration-300 ${
                  activeForm === type
                    ? 'border-orange-500/50 bg-orange-500/10 text-white'
                    : 'border-gray-800 text-gray-500 hover:border-gray-600 hover:text-gray-300'
                }`}
              >
                {type === 'founder' && 'Founder'}
                {type === 'investor' && 'Investor'}
                {type === 'partner' && 'Partner'}
              </button>
            ))}
          </div>

          {/* Form */}
          <div 
            className={`transition-all duration-700 delay-500 ${
              ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {submitted ? (
              <div className="py-12">
                <div className="w-14 h-14 rounded-full border border-green-500/50 bg-green-500/10 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-space-grotesk font-bold text-white mb-3">
                  Message Sent
                </h2>
                <p className="text-gray-500 mb-8 font-space-grotesk text-sm">
                  Thank you for reaching out. We'll get back to you within 48 hours.
                </p>
                <button
                  onClick={resetForm}
                  className="px-5 py-2.5 border border-gray-800 hover:border-gray-600 rounded-full text-xs font-space-grotesk text-gray-400 hover:text-white transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Common Fields */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={inputClasses}
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={inputClasses}
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                {/* Founder Fields */}
                {activeForm === 'founder' && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                          Company *
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          required
                          className={inputClasses}
                          placeholder="Acme Inc."
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                          Website
                        </label>
                        <input
                          type="url"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          className={inputClasses}
                          placeholder="https://acme.com"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="relative">
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                          Stage *
                        </label>
                        <select
                          name="stage"
                          value={formData.stage}
                          onChange={handleInputChange}
                          required
                          className={selectClasses}
                        >
                          <option value="" disabled>Select stage</option>
                          <option value="pre-seed">Pre-seed</option>
                          <option value="seed">Seed</option>
                          <option value="series-a">Series A</option>
                          <option value="series-b">Series B+</option>
                        </select>
                        <div className="absolute right-0 top-1/2 translate-y-1 pointer-events-none">
                          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      <div className="relative">
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                          Raising
                        </label>
                        <select
                          name="raising"
                          value={formData.raising}
                          onChange={handleInputChange}
                          className={selectClasses}
                        >
                          <option value="" disabled>Select amount</option>
                          <option value="under-1m">Under $1M</option>
                          <option value="1-5m">$1M - $5M</option>
                          <option value="5-15m">$5M - $15M</option>
                          <option value="15m+">$15M+</option>
                        </select>
                        <div className="absolute right-0 top-1/2 translate-y-1 pointer-events-none">
                          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Investor Fields */}
                {activeForm === 'investor' && (
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                        Firm *
                      </label>
                      <input
                        type="text"
                        name="firm"
                        value={formData.firm}
                        onChange={handleInputChange}
                        required
                        className={inputClasses}
                        placeholder="Venture Partners"
                      />
                    </div>
                    <div className="relative">
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                        Check Size
                      </label>
                      <select
                        name="checkSize"
                        value={formData.checkSize}
                        onChange={handleInputChange}
                        className={selectClasses}
                      >
                        <option value="" disabled>Select size</option>
                        <option value="under-500k">Under $500K</option>
                        <option value="500k-2m">$500K - $2M</option>
                        <option value="2m-10m">$2M - $10M</option>
                        <option value="10m+">$10M+</option>
                      </select>
                      <div className="absolute right-0 top-1/2 translate-y-1 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                {/* Partner Fields */}
                {activeForm === 'partner' && (
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                        Organization *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                        className={inputClasses}
                        placeholder="Your organization"
                      />
                    </div>
                    <div className="relative">
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                        Type *
                      </label>
                      <select
                        name="partnerType"
                        value={formData.partnerType}
                        onChange={handleInputChange}
                        required
                        className={selectClasses}
                      >
                        <option value="" disabled>Select type</option>
                        <option value="strategic">Strategic</option>
                        <option value="service">Service Provider</option>
                        <option value="accelerator">Accelerator</option>
                        <option value="corporate">Corporate</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="absolute right-0 top-1/2 translate-y-1 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 font-space-grotesk mb-2">
                    {activeForm === 'founder' && 'About your company *'}
                    {activeForm === 'investor' && 'Your message *'}
                    {activeForm === 'partner' && 'Partnership details *'}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className={`${inputClasses} resize-none`}
                    placeholder={
                      activeForm === 'founder' 
                        ? "What are you building and why now?"
                        : activeForm === 'investor'
                        ? "What would you like to discuss?"
                        : "How can we work together?"
                    }
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center gap-3 px-6 py-3 bg-white text-black hover:bg-gray-100 disabled:bg-gray-800 disabled:text-gray-500 rounded-full transition-all text-sm font-space-grotesk font-medium"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div 
            className={`mt-16 pt-10 border-t border-gray-900/50 transition-all duration-700 delay-700 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="grid grid-cols-3 gap-6">
              <div>
                <h3 className="text-white font-space-grotesk font-medium text-sm mb-2">General</h3>
                <a href="mailto:hello@nvx.vc" className="text-gray-500 hover:text-orange-500 transition-colors text-xs font-space-grotesk">
                  hello@nvx.vc
                </a>
              </div>
              <div>
                <h3 className="text-white font-space-grotesk font-medium text-sm mb-2">Press</h3>
                <a href="mailto:press@nvx.vc" className="text-gray-500 hover:text-orange-500 transition-colors text-xs font-space-grotesk">
                  press@nvx.vc
                </a>
              </div>
              <div>
                <h3 className="text-white font-space-grotesk font-medium text-sm mb-2">Location</h3>
                <p className="text-gray-500 text-xs font-space-grotesk">
                  SF / NYC
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right - RevealWaveImage */}
        <div className="relative h-[40vh] lg:h-auto order-1 lg:order-2">
          <div className="absolute inset-0 transition-opacity duration-700">
            <RevealWaveImage
              src={formImages[activeForm]}
              waveSpeed={0.3}
              waveFrequency={2.0}
              waveAmplitude={0.25}
              revealRadius={0.4}
              revealSoftness={0.75}
              pixelSize={2}
              mouseRadius={0.35}
              className="w-full h-full"
            />
          </div>
          {/* Mobile gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:hidden" />
          
          {/* Form type indicator overlay */}
          <div className="absolute bottom-8 left-8 right-8 lg:bottom-12 lg:left-12">
            <div 
              className={`transition-all duration-500 ${
                ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-space-grotesk block mb-2">
                {activeForm === 'founder' && 'For Founders'}
                {activeForm === 'investor' && 'For Investors'}
                {activeForm === 'partner' && 'For Partners'}
              </span>
              <p className="text-white/80 font-space-grotesk text-sm max-w-xs">
                {activeForm === 'founder' && 'Tell us about your vision. We invest at the earliest stages.'}
                {activeForm === 'investor' && 'Explore co-investment and LP opportunities with NVX.'}
                {activeForm === 'partner' && 'Let\'s build something meaningful together.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 md:px-12 lg:px-20 border-t border-gray-900/30">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-700 text-xs font-space-grotesk">
            © {new Date().getFullYear()} NVX Capital
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="text-gray-600 hover:text-white text-xs font-space-grotesk transition-colors">
              About
            </Link>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white text-xs font-space-grotesk transition-colors">
              Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white text-xs font-space-grotesk transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
