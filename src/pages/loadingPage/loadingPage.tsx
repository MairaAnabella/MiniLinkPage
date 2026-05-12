'use client'
import { useState, useEffect } from 'react'
import { Footer } from '@/components/miniLink/footer'
import { LoadingScreen } from '@/components/miniLink/loading-screen'
import StatsSection from './statsSection'
import FeaturesSection from './featuresSection'
import HeroSection from './heroSection'


export default function LandingPage() {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {

        const hasVisited = sessionStorage.getItem('velora-visited')
        if (hasVisited) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsLoading(false)
        }
    }, [])

    const handleLoadingComplete = () => {
        sessionStorage.setItem('velora-visited', 'true')
        setIsLoading(false)
    }

    return (
        <>
            {isLoading && <LoadingScreen onComplete={handleLoadingComplete} minDuration={2500} />}
            <div className="min-h-screen bg-background">
                <HeroSection />
                <StatsSection />
                <FeaturesSection />
                <Footer />
            </div>
        </>
    )
}
