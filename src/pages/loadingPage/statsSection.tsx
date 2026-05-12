"use client"

import { Link2, MousePointer, Users, TrendingUp } from "lucide-react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { useEffect } from "react"

const stats = [
    {
        value: 2500000,
        suffix: "M+",
        divisor: 1000000,
        label: "Enlaces creados",
        icon: Link2,
    },
    {
        value: 150000000,
        suffix: "M+",
        divisor: 1000000,
        label: "Clicks rastreados",
        icon: MousePointer,
    },
    {
        value: 50000,
        suffix: "K+",
        divisor: 1000,
        label: "Usuarios activos",
        icon: Users,
    },
    {
        value: 99.9,
        suffix: "%",
        divisor: 1,
        label: "Uptime garantizado",
        icon: TrendingUp,
    },
]

function AnimatedCounter({
    value,
    suffix,
    divisor = 1,
}: {
    value: number
    suffix: string
    divisor?: number
}) {
    const count = useMotionValue(0)

    const rounded = useTransform(() => {
        const current = count.get() / divisor

        // Para porcentajes
        if (suffix === "%") {
            return current.toFixed(1) + suffix
        }

        return current.toFixed(1) + suffix
    })

    useEffect(() => {
        const controls = animate(count, value, {
            duration: 2,
        })

        return () => controls.stop()
    }, [count, value])

    return <motion.span>{rounded}</motion.span>
}

export default function StatsSection() {
    return (
        <section
            id="stats"
            className="border-y border-border bg-card/30 py-16"
        >
            <div className="mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="group flex flex-col items-center text-center"
                        >
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <stat.icon className="h-6 w-6" />
                            </div>

                            <span className="text-3xl font-bold text-foreground md:text-4xl">
                                <AnimatedCounter
                                    value={stat.value}
                                    suffix={stat.suffix}
                                    divisor={stat.divisor}
                                />
                            </span>

                            <span className="mt-1 text-sm text-muted-foreground">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}