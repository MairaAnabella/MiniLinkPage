'use client'

import { useEffect, useState } from 'react'
import { Logo } from './logo'
import { cn } from '@/lib/utils'

interface LoadingScreenProps {
  onComplete?: () => void
  minDuration?: number
}

export function LoadingScreen({ onComplete, minDuration = 2000 }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const newProgress = Math.min((elapsed / minDuration) * 100, 100)
      setProgress(newProgress)
      
      if (newProgress >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          setIsComplete(true)
          onComplete?.()
        }, 300)
      }
    }, 16)

    return () => clearInterval(interval)
  }, [minDuration, onComplete])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-500',
        isComplete && 'pointer-events-none opacity-0'
      )}
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-2xl" />
      </div>

      {/* Logo */}
      <div className="relative mb-12">
        <Logo size="xl" animated showText={false} />
        <div className="absolute -inset-8 rounded-full bg-primary/20 blur-2xl animate-pulse" />
      </div>

      {/* Brand Text */}
      <h1 className="mb-8 text-4xl font-bold tracking-tight text-gradient md:text-5xl">
        Velora
      </h1>
      
      <p className="mb-8 text-muted-foreground">
        Cargando tu experiencia premium...
      </p>

      {/* Progress Bar */}
      <div className="w-64 md:w-80">
        <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full gradient-primary transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          {Math.round(progress)}%
        </p>
      </div>

      {/* Loading Dots */}
      <div className="mt-8 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
