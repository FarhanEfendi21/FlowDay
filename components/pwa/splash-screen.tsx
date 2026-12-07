"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

const SPLASH_SHOWN_KEY = "flowday-splash-shown-session"
const HOLD_MS = 1150
const EXIT_MS = 320
const REDUCED_HOLD_MS = 450
const REDUCED_EXIT_MS = 160

function isSplashPreviewForced(): boolean {
  if (typeof window === "undefined") return false
  return new URLSearchParams(window.location.search).get("splash") === "1"
}

function resolveLastThemeIsDark(resolvedTheme?: string): boolean {
  if (resolvedTheme === "dark") return true
  if (resolvedTheme === "light") return false
  if (typeof window === "undefined") return true

  try {
    const stored = window.localStorage.getItem("theme")
    if (stored === "dark") return true
    if (stored === "light") return false
  } catch {
    // Ignore storage restrictions
  }

  if (document.documentElement.classList.contains("dark")) return true
  if (document.documentElement.classList.contains("light")) return false

  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

export function SplashScreen() {
  const { resolvedTheme } = useTheme()
  const [isVisible, setIsVisible] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isExiting, setIsExiting] = useState(false)

  const startedRef = useRef(false)
  const dismissingRef = useRef(false)
  const timersRef = useRef<{ hold?: number; remove?: number }>({})
  const reducedMotionRef = useRef(false)

  const clearTimers = useCallback(() => {
    if (timersRef.current.hold) window.clearTimeout(timersRef.current.hold)
    if (timersRef.current.remove) window.clearTimeout(timersRef.current.remove)
    timersRef.current = {}
  }, [])

  const dismiss = useCallback(() => {
    if (dismissingRef.current) return
    dismissingRef.current = true
    clearTimers()
    setIsExiting(true)

    const exitDuration = reducedMotionRef.current ? REDUCED_EXIT_MS : EXIT_MS
    timersRef.current.remove = window.setTimeout(() => {
      setIsVisible(false)
    }, exitDuration)
  }, [clearTimers])

  useEffect(() => {
    if (startedRef.current) return

    const forced = isSplashPreviewForced()
    let alreadyShown = false
    try {
      alreadyShown = Boolean(sessionStorage.getItem(SPLASH_SHOWN_KEY))
      if (!forced && alreadyShown) return
      if (!forced) sessionStorage.setItem(SPLASH_SHOWN_KEY, "true")
    } catch {
      if (!forced) return
    }

    startedRef.current = true
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    dismissingRef.current = false
    setIsDarkTheme(resolveLastThemeIsDark(resolvedTheme))
    setIsExiting(false)
    setIsVisible(true)

    const holdDuration = reducedMotionRef.current ? REDUCED_HOLD_MS : HOLD_MS
    timersRef.current.hold = window.setTimeout(dismiss, holdDuration)

    return clearTimers
  }, [clearTimers, dismiss, resolvedTheme])

  // Keep splash surface synced if theme hydrates right after mount
  useEffect(() => {
    if (!isVisible) return
    if (resolvedTheme === "dark" || resolvedTheme === "light") {
      setIsDarkTheme(resolvedTheme === "dark")
    }
  }, [isVisible, resolvedTheme])

  useEffect(() => {
    if (!isVisible || isExiting) return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"

    return () => {
      document.documentElement.style.overflow = prevOverflow
    }
  }, [isVisible, isExiting])

  if (!isVisible) return null

  return (
    <div
      data-testid="flowday-splash"
      role="status"
      aria-label="Memuat Flowday"
      aria-live="polite"
      aria-hidden={isExiting || undefined}
      className={cn(
        // Flat, 100% opaque surface matching user's last selected theme
        "fixed inset-0 z-[9999] flex h-dvh w-full flex-col items-center justify-center overscroll-none px-6",
        "pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]",
        isDarkTheme
          ? "bg-[#18181C] text-[#F5F5F7]"
          : "bg-[#F6F6F9] text-[#18181C]",
        isExiting && "splash-stage-exit pointer-events-none"
      )}
    >
      <div className="splash-mark flex flex-col items-center">
        {/* Balanced logo with no background circle */}
        <Logo
          size={38}
          className={isDarkTheme ? "text-[#F5F5F7]" : "text-[#18181C]"}
        />

        {/* Smooth, neat progress bar */}
        <div
          aria-hidden="true"
          className={cn(
            "mt-5 h-[3px] w-40 overflow-hidden rounded-full",
            isDarkTheme ? "bg-[#292933]" : "bg-[#E2E2EC]"
          )}
        >
          <div
            className={cn(
              "splash-progress h-full w-full origin-left rounded-full will-change-transform",
              isDarkTheme ? "bg-[#B9F500]" : "bg-[#723BFA]"
            )}
          />
        </div>
      </div>
    </div>
  )
}
