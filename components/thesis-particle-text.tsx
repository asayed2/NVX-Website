'use client'

import React, { useRef, useEffect, useState } from 'react'

interface Particle {
  x: number
  y: number
  baseX: number
  baseY: number
  size: number
}

export default function ThesisParticleText() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mousePositionRef = useRef({ x: 0, y: 0 })
  const isTouchingRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let textImageData: ImageData | null = null
    let animationFrameId: number

    const updateCanvasSize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth / 2
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      setIsMobile(window.innerWidth < 768)
    }

    updateCanvasSize()

    function createTextImage() {
      if (!ctx) return

      ctx.fillStyle = '#ffffff'
      ctx.save()
      
      const fontSize = isMobile ? 44 : 72
      
      ctx.font = `700 ${fontSize}px "Space Grotesk", -apple-system, BlinkMacSystemFont, sans-serif`
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'
      
      ctx.fillText('thesis', width / 2, height / 2)
      
      ctx.restore()

      textImageData = ctx.getImageData(0, 0, width, height)
      ctx.clearRect(0, 0, width, height)
    }

    function createParticles() {
      if (!textImageData) return

      particles = []
      const data = textImageData.data
      const gap = isMobile ? 3 : 2

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4
          const alpha = data[index + 3]
          
          if (alpha > 128) {
            particles.push({
              x: x,
              y: y,
              baseX: x,
              baseY: y,
              size: Math.random() * 1.2 + 0.8
            })
          }
        }
      }
    }

    function animate() {
      if (!ctx) return
      
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, width, height)

      const { x: mouseX, y: mouseY } = mousePositionRef.current
      const maxDistance = isMobile ? 80 : 120
      const isMouseActive = mouseX !== 0 || mouseY !== 0

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        
        if (isMouseActive && (isTouchingRef.current || !('ontouchstart' in window))) {
          const dx = mouseX - p.x
          const dy = mouseY - p.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance
            const angle = Math.atan2(dy, dx)
            const pushX = Math.cos(angle) * force * 40
            const pushY = Math.sin(angle) * force * 40
            
            p.x = p.baseX - pushX
            p.y = p.baseY - pushY
            
            const intensity = force
            ctx.fillStyle = `rgba(255, ${Math.floor(165 - intensity * 50)}, ${Math.floor(intensity * 30)}, ${0.7 + intensity * 0.3})`
          } else {
            p.x += (p.baseX - p.x) * 0.1
            p.y += (p.baseY - p.y) * 0.1
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
          }
        } else {
          p.x += (p.baseX - p.x) * 0.1
          p.y += (p.baseY - p.y) * 0.1
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
        }

        ctx.fillRect(p.x, p.y, p.size, p.size)
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    createTextImage()
    createParticles()
    animate()

    const handleResize = () => {
      updateCanvasSize()
      createTextImage()
      createParticles()
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mousePositionRef.current = { 
        x: e.clientX - rect.left, 
        y: e.clientY - rect.top 
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        e.preventDefault()
        const rect = canvas.getBoundingClientRect()
        mousePositionRef.current = { 
          x: e.touches[0].clientX - rect.left, 
          y: e.touches[0].clientY - rect.top 
        }
      }
    }

    const handleTouchStart = () => {
      isTouchingRef.current = true
    }

    const handleTouchEnd = () => {
      isTouchingRef.current = false
      mousePositionRef.current = { x: 0, y: 0 }
    }

    const handleMouseLeave = () => {
      if (!('ontouchstart' in window)) {
        mousePositionRef.current = { x: 0, y: 0 }
      }
    }

    window.addEventListener('resize', handleResize)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
    canvas.addEventListener('mouseleave', handleMouseLeave)
    canvas.addEventListener('touchstart', handleTouchStart)
    canvas.addEventListener('touchend', handleTouchEnd)

    return () => {
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      canvas.removeEventListener('touchstart', handleTouchStart)
      canvas.removeEventListener('touchend', handleTouchEnd)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobile])

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full touch-none"
      aria-label="Interactive particle effect with thesis text"
    />
  )
}
