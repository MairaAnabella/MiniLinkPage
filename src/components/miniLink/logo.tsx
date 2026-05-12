'use client'

import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  animated?: boolean
  showText?: boolean
}

const sizeMap = {
  sm: { icon: 24, text: 'text-lg' },
  md: { icon: 32, text: 'text-xl' },
  lg: { icon: 40, text: 'text-2xl' },
  xl: { icon: 56, text: 'text-4xl' },
}

export function Logo({ className, size = 'md', animated = false, showText = true }: LogoProps) {
  const { icon, text } = sizeMap[size]
  
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn(
        'relative flex items-center justify-center',
        animated && 'animate-pulse-glow'
      )}>
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(animated && 'animate-spin-slow')}
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="18" stroke="url(#logoGradient)" strokeWidth="2.5" fill="none" />
          <path
            d="M12 20L18 26L28 14"
            stroke="url(#logoGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="20" cy="20" r="4" fill="url(#logoGradient)" opacity="0.8" />
        </svg>
        {animated && (
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl" />
        )}
      </div>
      {showText && (
        <span className={cn(
          'font-bold tracking-tight text-gradient',
          text
        )}>
          MiniLink
        </span>
      )}
    </div>
  )
}
