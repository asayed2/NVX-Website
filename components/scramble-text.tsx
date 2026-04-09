'use client'

import { useEffect, useState, useRef } from 'react'

interface ScrambleTextProps {
  text: string
  className?: string
  delay?: number
  speed?: number
  trigger?: boolean
  hover?: boolean
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export default function ScrambleText({ 
  text, 
  className = '', 
  delay = 0,
  speed = 20,
  trigger = true,
  hover = false
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isAnimating, setIsAnimating] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const runScramble = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    
    setIsAnimating(true)
    let iteration = 0
    
    intervalRef.current = setInterval(() => {
      const newText = text
        .split('')
        .map((char, index) => {
          // Keep spaces and punctuation
          if (char === ' ' || char === '.' || char === ',' || char === '-' || char === "'" || char === '!') {
            return char
          }
          
          // Reveal characters progressively
          if (index < iteration) {
            return text[index]
          }
          
          // Random character
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')
      
      setDisplayText(newText)
      iteration += 0.5

      if (iteration >= text.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        setDisplayText(text)
        setIsAnimating(false)
      }
    }, speed)
  }

  // Handle initial trigger
  useEffect(() => {
    if (trigger && !hasTriggered) {
      setHasTriggered(true)
      const timeout = setTimeout(runScramble, delay)
      return () => {
        clearTimeout(timeout)
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }
    }
  }, [trigger, hasTriggered, delay, text, speed])

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const handleMouseEnter = () => {
    if (hover && !isAnimating && hasTriggered) {
      runScramble()
    }
  }

  return (
    <span 
      className={`${className} inline-block`}
      onMouseEnter={handleMouseEnter}
    >
      {displayText.split('').map((char, i) => (
        <span 
          key={i} 
          className={`inline-block ${
            isAnimating && char !== text[i] && char !== ' ' 
              ? 'text-orange-500/70' 
              : ''
          }`}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}
