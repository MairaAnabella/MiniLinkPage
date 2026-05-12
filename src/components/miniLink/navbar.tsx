'use client'

/* import Link from 'next/link' */
import { useState, useEffect } from 'react'
import { Logo } from './logo'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#features', label: 'Características' },
  { href: '#pricing', label: 'Precios' },
  { href: '#stats', label: 'Estadísticas' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-40 transition-all duration-300',
        isScrolled 
          ? 'glass-strong py-3 shadow-lg shadow-black/5' 
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
        <a href="/" className="relative z-50">
          <Logo size="md" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
           <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
         <a href="/login">
            <Button variant="ghost" size="sm">
              Iniciar Sesión
            </Button>
          </a>
         <a href="/register">
            <Button size="sm" className="gradient-primary text-white hover:opacity-90">
              Comenzar Gratis
            </Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="relative z-50 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>

        {/* Mobile Menu */}
        <div
          className={cn(
            'fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden',
            isMobileMenuOpen 
              ? 'visible opacity-100' 
              : 'invisible opacity-0'
          )}
        >
          <nav className="flex h-full flex-col items-center justify-center gap-8">
            {navLinks.map((link) => (
             <a
                key={link.href}
                href={link.href}
                className="text-2xl font-medium text-foreground transition-colors hover:text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-4">
             <a href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="outline" size="lg" className="w-48">
                  Iniciar Sesión
                </Button>
              </a>
             <a href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                <Button size="lg" className="w-48 gradient-primary text-white">
                  Comenzar Gratis
                </Button>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
