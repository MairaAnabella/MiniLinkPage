'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link2, ArrowRight, Sparkles, Check, Copy } from 'lucide-react'

export function UrlShortenerInput() {
  const [url, setUrl] = useState('')
  const [shortenedUrl, setShortenedUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const handleShorten = async () => {
    if (!url) return
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Generate fake shortened URL
    const randomId = Math.random().toString(36).substring(2, 8)
    setShortenedUrl(`velora.link/${randomId}`)
    setIsLoading(false)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`https://${shortenedUrl}`)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleReset = () => {
    setUrl('')
    setShortenedUrl('')
  }

  return (
    <div className="w-full max-w-2xl">
      {!shortenedUrl ? (
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/50 to-accent/50 blur-lg opacity-75" />
          
          <div className="glass-strong relative flex flex-col gap-3 rounded-2xl p-2 sm:flex-row sm:gap-2">
            <div className="relative flex-1">
              <Link2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Pega tu enlace largo aquí..."
                className="h-12 w-full rounded-xl bg-background/50 pl-12 pr-4 text-foreground outline-none transition-all placeholder:text-muted-foreground focus:bg-background/80 sm:h-14"
                onKeyDown={(e) => e.key === 'Enter' && handleShorten()}
              />
            </div>
            <Button
              onClick={handleShorten}
              disabled={!url || isLoading}
              className="h-12 gap-2 gradient-primary px-6 text-white hover:opacity-90 sm:h-14 sm:px-8"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Acortando...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Acortar
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-green-500/50 to-emerald-500/50 blur-lg opacity-75" />
          
          <div className="glass-strong relative rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 text-green-500">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20">
                <Check className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">Enlace acortado exitosamente</span>
            </div>
            
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1 rounded-xl bg-background/50 p-4">
                <p className="text-xs text-muted-foreground">Tu nuevo enlace:</p>
                <p className="mt-1 text-lg font-semibold text-primary">
                  {shortenedUrl}
                </p>
              </div>
              
              <div className="flex gap-2">
                <Button
                  onClick={handleCopy}
                  className={cn(
                    'gap-2 transition-all',
                    isCopied 
                      ? 'bg-green-500 text-white hover:bg-green-600' 
                      : 'gradient-primary text-white hover:opacity-90'
                  )}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReset}
                >
                  Nuevo
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
