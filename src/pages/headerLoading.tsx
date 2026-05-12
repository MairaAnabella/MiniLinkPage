import { Logo } from "@/components/miniLink/logo";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils";



export function Header() {

    const [isScrolled, setIsScrolled] = useState(false)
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

                <div className="hidden items-center gap-3 md:flex">
                    <a href="/register">
                        <Button size="sm" className="gradient-primary text-white hover:opacity-90">
                            Comenzar Gratis
                        </Button>
                    </a>
                </div>

            </div>
        </header>
    )
}