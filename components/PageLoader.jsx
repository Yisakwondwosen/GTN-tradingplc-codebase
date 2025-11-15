'use client'

import { useState, useEffect } from 'react'

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Minimum loading time of 800ms for smooth UX
    const minLoadTime = setTimeout(() => {
      setFadeOut(true)
      // Remove from DOM after fade animation
      setTimeout(() => setIsLoading(false), 500)
    }, 800)

    return () => clearTimeout(minLoadTime)
  }, [])

  if (!isLoading) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-gradient-to-br from-gtn-teal to-gtn-accent flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        {/* Animated Logo Circle */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 border-4 border-gtn-cream border-t-transparent rounded-full animate-spin"></div>
          
          {/* Inner pulsing circle */}
          <div className="absolute inset-4 bg-gtn-accent rounded-full animate-pulse flex items-center justify-center shadow-2xl">
            <div className="text-white font-bold text-3xl">GTN</div>
          </div>
        </div>

        {/* Loading text */}
        <h2 className="text-2xl font-bold text-white mb-2">GTN Trading PLC</h2>
        <p className="text-gtn-cream text-lg animate-pulse">Waking up...</p>
        
        {/* Dot animation */}
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-3 h-3 bg-gtn-cream rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-gtn-cream rounded-full animate-bounce delay-100"></div>
          <div className="w-3 h-3 bg-gtn-cream rounded-full animate-bounce delay-200"></div>
        </div>

        {/* Subtle message for cold starts */}
        <p className="text-gtn-cream/70 text-sm mt-6 max-w-xs mx-auto">
          Please wait while we prepare your experience
        </p>
      </div>
    </div>
  )
}
