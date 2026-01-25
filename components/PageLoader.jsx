'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Reduced minimum loading time for better LCP score
    const minLoadTime = setTimeout(() => {
      setFadeOut(true)
      // Remove from DOM after fade animation
      setTimeout(() => setIsLoading(false), 500)
    }, 1500) // Increased slightly to show off logo

    return () => clearTimeout(minLoadTime)
  }, [])

  if (!isLoading) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-gtn-teal flex flex-col items-center justify-center transition-opacity duration-500 overflow-hidden ${fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gtn-accent/5 rounded-full blur-[120px] animate-float opacity-70"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] animate-float opacity-50 animation-delay-2000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Logo Container */}
        <div className="relative w-80 h-32 mb-10 animate-pulse transition-transform duration-1000">
          <Image
            src="/assets/gtn-logo-header.png"
            alt="GTN Trading PLC"
            fill
            className="object-contain relative z-10"
            priority
          />
        </div>

        {/* Loading Indicators */}
        <div className="flex items-center justify-center gap-3">
          <span className="w-3 h-3 rounded-full bg-gtn-accent animate-bounce"></span>
          <span className="w-3 h-3 rounded-full bg-gtn-accent animate-bounce delay-100"></span>
          <span className="w-3 h-3 rounded-full bg-gtn-accent animate-bounce delay-200"></span>
        </div>

        <p className="text-white/40 text-sm font-body tracking-[0.3em] uppercase mt-8 fade-in-up">
          Solutions <span className="text-gtn-accent">Beyond</span> Boundaries
        </p>
      </div>
    </div>
  )
}
