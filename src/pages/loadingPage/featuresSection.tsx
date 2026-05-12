import { FeatureCard, /* StatsCard */ } from '@/components/miniLink/cards'
import { features } from '@/types/feature'

export default function FeaturesSection() {
    return (
        <>
           {/* Features Section */}
                        <section id="features" className="py-20 md:py-32">
                            <div className="mx-auto max-w-7xl px-4 md:px-6">
                                <div className="text-center">
                                    <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                                        Todo lo que necesitas para{' '}
                                        <span className="text-gradient">gestionar enlaces</span>
                                    </h2>
                                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                                        Herramientas potentes para crear, gestionar y analizar tus enlaces cortos con facilidad.
                                    </p>
                                </div>
        
                                <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {features.map((feature, index) => (
                                        <FeatureCard
                                            key={index}
                                            title={feature.title}
                                            description={feature.description}
                                            icon={feature.icon}
                                        />
                                    ))}
                                </div>
                            </div>
                        </section>
        
        </>
    )
}