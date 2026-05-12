import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {

    return (
        <>
           {/* Hero Section */}
                <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
                    {/* Background Effects */}
                    <div className="pointer-events-none absolute inset-0">
                        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
                        <div className="absolute right-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[120px]" />
                        <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
                    </div>

                    {/* Grid Pattern */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-30"
                        style={{
                            backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px), 
                               linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)`,
                            backgroundSize: '50px 50px',
                        }}
                    />

                    <div className="relative mx-auto max-w-7xl px-4 md:px-6">
                        <div className="flex flex-col items-center text-center">

                            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
                                Acorta enlaces.{' '}
                                <span className="text-gradient">Potencia</span>{' '}
                                tu marca.
                            </h1>

                            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                                La plataforma premium para crear enlaces cortos, rastrear clicks y analizar tu audiencia con estadísticas en tiempo real.
                            </p>

                            {/* CTA Buttons */}
                            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                <a href="/register">
                                    <Button size="lg" className="gap-2 gradient-primary px-8 text-white hover:opacity-90">
                                        Comenzar Gratis
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </a>
                            </div>

                        </div>
                    </div>
                </section>
        </>
    )
}