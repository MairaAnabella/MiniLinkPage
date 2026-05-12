'use client'


import { Logo } from './logo'
import { 
 
  Mail
} from 'lucide-react'


export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
       
          <div className="lg:col-span-2">
            <Logo size="md" />
       
            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Suscríbete al boletín</p>
              <div className="mt-2 flex gap-2">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary"
                />
                <button className="rounded-lg gradient-primary px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                  Suscribir
                </button>
              </div>
            </div>
          </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} miniLink. Todos los derechos reservados.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
     
            <a
              href="mailto:hola@velora.app"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
