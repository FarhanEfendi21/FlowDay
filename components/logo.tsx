"use client"

import { cn } from "@/lib/utils"

interface LogoProps {
  size?: number
  className?: string
  showText?: boolean
  textClassName?: string
}

export function Logo({
  size = 32,
  className = "",
}: LogoProps) {
  const fontSize = Math.round(size * 0.8)

  return (
    <span
      className={cn(
        "inline-flex items-baseline font-sans leading-none text-foreground select-none",
        className
      )}
      style={{ fontSize }}
      aria-label="Flowday"
    >
      <span
        className="inline-block"
        style={{
          fontWeight: 450,
          transform: "skewX(-11deg)",
          letterSpacing: "-0.045em",
          marginRight: "-0.042em",
        }}
      >
        <span style={{ letterSpacing: "-0.055em" }}>F</span>low
      </span>
      <span
        style={{
          fontWeight: 800,
          letterSpacing: "-0.055em",
        }}
      >
        day
      </span>
    </span>
  )
}
