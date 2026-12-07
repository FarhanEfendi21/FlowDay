"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { MotionConfig } from "framer-motion"
import { useTheme } from "next-themes"
import Heatwave from "@/components/ui/heatwave"
import { LandingHeader, OrbitHero } from "@/components/landing/orbit-hero"
import { useAuth } from "@/features/auth"

const HEATWAVE_COLORS = ["#4a3a9c", "#8eb2ea", "#6e8c3c", "#d6f2ef", "#f2d48c"]

export default function LandingPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Client-side fallback for PWA offline or client nav when session is already active
  useEffect(() => {
    if (user) {
      router.replace("/dashboard")
    }
  }, [user, router])

  if (user) {
    return <div className="min-h-dvh bg-background" aria-busy="true" />
  }

  const isDark = mounted ? resolvedTheme === "dark" : true

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
        {/* Full-intensity React Bits Heatwave background matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <Heatwave
            colors={HEATWAVE_COLORS}
            backgroundColor={isDark ? "#18181C" : "#F6F6F9"}
            source="bottom"
            tilt={0}
            spacing={1}
            spread={1}
            stretch={1}
            sharpness={1}
            heat={1}
            fill={0.3}
            haze={0.25}
            shimmer={0}
            speed={1}
            grain={0.25}
            fade={0}
            opacity={1}
            intro
            mouseInteraction
            mouseStrength={1}
            clickWave
          />
        </div>

        <LandingHeader />

        <main className="relative flex flex-1 flex-col overflow-x-clip">
          <OrbitHero />
        </main>
      </div>
    </MotionConfig>
  )
}
