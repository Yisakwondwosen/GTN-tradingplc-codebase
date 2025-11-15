'use client'

import { useEffect, useRef, useState } from 'react'

export default function AnimatedSection({ 
  children, 
  animation = 'fade-up',
  delay = 0,
  className = ''
}) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Optional: unobserve after animation triggers once
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const animationClasses = {
    'fade-up': 'opacity-0 translate-y-12',
    'fade-down': 'opacity-0 -translate-y-12',
    'fade-left': 'opacity-0 translate-x-12',
    'fade-right': 'opacity-0 -translate-x-12',
    'scale': 'opacity-0 scale-95',
    'fade': 'opacity-0'
  }

  const activeClasses = 'opacity-100 translate-y-0 translate-x-0 scale-100'

  return (
    <div
      ref={sectionRef}
      className={`transition-all duration-700 ease-out ${
        isVisible ? activeClasses : animationClasses[animation]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
