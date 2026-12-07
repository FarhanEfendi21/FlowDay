"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Moon,
  Sun,
  X,
} from "lucide-react"
import { useTheme } from "next-themes"
import {
  SiFirebase,
  SiFramer,
  SiNextdotjs,
  SiPwa,
  SiRadixui,
  SiReact,
  SiReactquery,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si"
import { Logo } from "@/components/logo"
import SplitText from "@/components/SplitText"
import CircularGallery, { type GalleryItem } from "@/components/ui/circular-gallery"
import LogoLoop, { type LogoItem } from "@/components/ui/logo-loop"
import { OrbitCardVisual, renderOrbitCardImage } from "@/components/landing/orbit-card"
import {
  FLOWDAY_CARDS,
  ORBIT_CATEGORIES,
  type FlowdayCategory,
  type FlowdayModuleCard,
} from "@/components/landing/orbit-data"
import { useAuth } from "@/features/auth"
import { toggleThemeWithTransition } from "@/lib/theme-transition"
import { cn } from "@/lib/utils"

type LayoutMode = "orbit" | "grid"

interface BodyState {
  x: number
  y: number
  z: number
  rx: number
  ry: number
  rz: number
  s: number
  o: number
}

export function LandingHeader() {
  const { resolvedTheme, setTheme } = useTheme()
  const { user } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-4 pt-3 sm:px-6 sm:pt-4">
      {/* Tier-3 Frosted Material #1 (R-10 dose cap: max 1-2 frosted layers per viewport) */}
      <div className="surface-frost flex min-h-14 items-center justify-between gap-3 rounded-[var(--radius-sheet)] px-3.5 py-2 sm:min-h-16 sm:px-5">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          aria-label="Flowday beranda"
        >
          <Logo size={30} showText={false} />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-2"
        >
          {mounted && (
            <button
              type="button"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-surface-2 text-foreground transition-transform duration-150 hover:bg-surface-3 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={(e) =>
                toggleThemeWithTransition(
                  resolvedTheme === "dark" ? "light" : "dark",
                  setTheme,
                  e
                )
              }
              aria-label="Ubah tema terang atau gelap"
            >
              <Sun
                strokeWidth={1.75}
                className="h-5 w-5 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0"
                aria-hidden="true"
              />
              <Moon
                strokeWidth={1.75}
                className="absolute h-5 w-5 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100"
                aria-hidden="true"
              />
            </button>
          )}

          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5"
            >
              Buka Workspace
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden min-h-11 items-center justify-center rounded-[var(--radius-control)] px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-2 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5"
              >
                Buat Akun
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export function OrbitHero() {
  const { resolvedTheme } = useTheme()
  const { user } = useAuth()
  const prefersReducedMotion = useReducedMotion()

  const [mounted, setMounted] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [mode, setMode] = useState<LayoutMode>("orbit")
  const [activeCategory, setActiveCategory] = useState<FlowdayCategory | null>(null)
  const [focusedCard, setFocusedCard] = useState<FlowdayModuleCard | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const stageRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const phaseRef = useRef(-0.2)
  const phaseVelRef = useRef(0)
  const pointerRef = useRef({ mx: 0.5, my: 0.5, px: -999, py: -999 })
  const dragRef = useRef<{ lastX: number; moved: boolean } | null>(null)
  const activeGalleryIdxRef = useRef(0)

  const physicsRef = useRef<
    Record<string, { p: BodyState; v: BodyState }>
  >({})

  const effectivePaused = Boolean(prefersReducedMotion)

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia("(min-width: 1024px)")
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  const visibleCards = useMemo(
    () =>
      isDesktop && activeCategory
        ? FLOWDAY_CARDS.filter((c) => c.category === activeCategory)
        : FLOWDAY_CARDS,
    [isDesktop, activeCategory]
  )

  const isDark = mounted ? resolvedTheme === "dark" : true

  const galleryItems = useMemo<GalleryItem[]>(() => {
    if (!mounted || isDesktop) return []
    return visibleCards.map((card) => ({
      image: renderOrbitCardImage(card, isDark),
      text: card.title,
      description: card.subtitle,
      alt: `${card.title}: ${card.subtitle}`,
    }))
  }, [mounted, isDesktop, visibleCards, isDark])

  const techLogos = useMemo<LogoItem[]>(() => {
    const monoHover = isDark ? "#F5F5F7" : "#18181C"
    return [
      { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org", hoverColor: monoHover },
      { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61DAFB" },
      { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178C6" },
      { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#06B6D4" },
      { node: <SiSupabase />, title: "Supabase", href: "https://supabase.com", hoverColor: "#3ECF8E" },
      { node: <SiFirebase />, title: "Firebase", href: "https://firebase.google.com", hoverColor: "#FFCA28" },
      { node: <SiFramer />, title: "Framer Motion", href: "https://motion.dev", hoverColor: monoHover },
      { node: <SiReactquery />, title: "TanStack Query", href: "https://tanstack.com/query", hoverColor: "#FF4154" },
      { node: <SiRadixui />, title: "Radix UI", href: "https://www.radix-ui.com", hoverColor: monoHover },
      { node: <SiPwa />, title: "PWA Offline", hoverColor: "#723BFA" },
      { node: <SiVercel />, title: "Vercel", href: "https://vercel.com", hoverColor: monoHover },
    ]
  }, [isDark])

  const openCardDetail = useCallback(
    (card: FlowdayModuleCard, trigger?: HTMLElement | null) => {
      if (trigger) lastTriggerRef.current = trigger
      setFocusedCard(card)
    },
    []
  )

  const closeCardDetail = useCallback(() => {
    setFocusedCard(null)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  const cycleFocused = useCallback(
    (dir: -1 | 1) => {
      if (!focusedCard || visibleCards.length === 0) return
      const idx = visibleCards.findIndex((c) => c.id === focusedCard.id)
      const nextIdx =
        idx === -1
          ? 0
          : (idx + dir + visibleCards.length) % visibleCards.length
      setFocusedCard(visibleCards[nextIdx])
    },
    [focusedCard, visibleCards]
  )

  useEffect(() => {
    if (!focusedCard) return
    closeBtnRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCardDetail()
      if (e.key === "ArrowRight") cycleFocused(1)
      if (e.key === "ArrowLeft") cycleFocused(-1)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [focusedCard, cycleFocused, closeCardDetail])

  // Desktop orbital spring physics loop
  useEffect(() => {
    if (!isDesktop || !stageRef.current) return

    const stage = stageRef.current
    const startMs = performance.now()
    let lastMs = startMs
    let rafId = 0

    const rect0 = stage.getBoundingClientRect()
    FLOWDAY_CARDS.forEach((card) => {
      if (!physicsRef.current[card.id]) {
        physicsRef.current[card.id] = {
          p: {
            x: rect0.width / 2,
            y: rect0.height / 2,
            z: 0,
            rx: 0,
            ry: 0,
            rz: card.tilt * 1.3,
            s: 0.72,
            o: 0,
          },
          v: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0 },
        }
      }
    })

    const K: Record<keyof BodyState, number> = {
      x: 110,
      y: 110,
      z: 140,
      rx: 150,
      ry: 150,
      rz: 115,
      s: 160,
      o: 95,
    }
    const C: Record<keyof BodyState, number> = {
      x: 17,
      y: 17,
      z: 20,
      rx: 18,
      ry: 18,
      rz: 16,
      s: 20,
      o: 18,
    }

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastMs) / 1000))
      lastMs = now
      const t = (now - startMs) / 1000

      const rect = stage.getBoundingClientRect()
      const W = rect.width
      const H = rect.height
      const heroW = heroRef.current?.offsetWidth ?? 620
      const cardW = Math.max(126, Math.min(W * 0.095, 142))
      const cardH = cardW * 1.15
      const safeTop = 28 + cardH / 2
      const safeBottom = H - 84 - cardH / 2
      const halfSpanY = Math.max(135, (safeBottom - safeTop) / 2)
      const heroClearHalfW = Math.min(W * 0.3, heroW / 2 + cardW / 2 + 24)

      if (
        mode === "orbit" &&
        !focusedCard &&
        !dragRef.current &&
        !hoveredId &&
        !effectivePaused
      ) {
        phaseRef.current += dt * 0.13
      }
      phaseRef.current += phaseVelRef.current
      phaseVelRef.current *= Math.pow(0.92, dt * 60)

      const act = activeCategory
        ? FLOWDAY_CARDS.filter((c) => c.category === activeCategory)
        : FLOWDAY_CARDS
      const n = Math.max(1, act.length)
      const cx = W / 2
      const cy = (safeTop + safeBottom) / 2
      const { mx, my, px, py } = pointerRef.current

      const leftList = act.filter((_, i) => i % 2 === 0)
      const rightList = act.filter((_, i) => i % 2 === 1)

      FLOWDAY_CARDS.forEach((card, idx) => {
        const node = cardRefs.current[card.id]
        const state = physicsRef.current[card.id]
        if (!node || !state) return

        const activeIndex = act.indexOf(card)
        const isActive = activeIndex !== -1
        const isHovered = hoveredId === card.id
        const isFocused = focusedCard?.id === card.id

        let tg: BodyState
        if (focusedCard) {
          if (isFocused) {
            tg = {
              x: W * 0.32,
              y: H * 0.5,
              z: 90,
              rx: (my - 0.5) * -4,
              ry: 6 + (mx - 0.5) * 6,
              rz: 0,
              s: 1.38,
              o: 1,
            }
          } else {
            const ang = Math.atan2(state.p.y - cy, state.p.x - cx)
            tg = {
              x: cx + Math.cos(ang) * W * 0.65,
              y: cy + Math.sin(ang) * H * 0.65,
              z: -120,
              rx: 0,
              ry: 0,
              rz: card.tilt * 1.4,
              s: 0.75,
              o: 0,
            }
          }
        } else if (!isActive) {
          tg = {
            x: state.p.x,
            y: H + cardH,
            z: 0,
            rx: 20,
            ry: 0,
            rz: card.tilt * 1.6,
            s: 0.85,
            o: 0,
          }
        } else if (mode === "orbit") {
          const isLeft = activeIndex % 2 === 0
          const sideIndex = isLeft
            ? leftList.indexOf(card)
            : rightList.indexOf(card)
          const sideCount = Math.max(1, isLeft ? leftList.length : rightList.length)

          const loopT =
            (((phaseRef.current * (isLeft ? 1 : -1)) / (Math.PI * 2) +
              sideIndex / sideCount) %
              1 +
              1) %
            1
          const theta = loopT * Math.PI * 2
          const laneCenterX = isLeft
            ? Math.max(cardW / 2 + 24, (cx - heroClearHalfW + cardW / 2 + 24) / 2)
            : Math.min(
                W - cardW / 2 - 24,
                (cx + heroClearHalfW + (W - cardW / 2 - 24)) / 2
              )
          const laneRx = Math.max(
            40,
            isLeft
              ? cx - heroClearHalfW - laneCenterX
              : laneCenterX - (cx + heroClearHalfW)
          )

          const bob = effectivePaused ? 0 : Math.sin(t * 0.7 + idx * 1.5) * 3.5
          const sway = effectivePaused ? 0 : Math.sin(t * 0.45 + idx) * 1.5
          const depth = 0.65 + (idx % 3) * 0.2

          let x =
            laneCenterX +
            Math.cos(theta) * laneRx +
            (effectivePaused ? 0 : (mx - 0.5) * -16 * depth)
          let y =
            cy +
            Math.sin(theta) * halfSpanY +
            (effectivePaused ? 0 : (my - 0.5) * -12 * depth) +
            bob

          const dx = x - px
          const dy = y - py
          const dist = Math.hypot(dx, dy)
          const repelR = cardW * 1.1
          if (!effectivePaused && !isHovered && dist > 1 && dist < repelR) {
            const force = (1 - dist / repelR) * cardW * 0.22
            x += (dx / dist) * force
            y += (dy / dist) * force
          }

          if (isLeft) {
            x = Math.max(cardW / 2 + 18, Math.min(cx - heroClearHalfW, x))
          } else {
            x = Math.min(W - cardW / 2 - 18, Math.max(cx + heroClearHalfW, x))
          }
          y = Math.max(safeTop, Math.min(safeBottom, y))

          tg = {
            x,
            y,
            z: isHovered ? 56 : Math.sin(theta) * 10,
            rx: effectivePaused ? 0 : (my - 0.5) * -8 + (isHovered ? -4 : 0),
            ry: effectivePaused ? 0 : (mx - 0.5) * 12 + (isHovered ? 5 : 0),
            rz: card.tilt * 0.7 + sway + (isHovered ? -card.tilt * 0.45 : 0),
            s: isHovered ? 1.06 : 1,
            o: 1,
          }
        } else {
          const cols = Math.min(4, n)
          const rows = Math.ceil(n / cols)
          const col = activeIndex % cols
          const row = Math.floor(activeIndex / cols)
          const inRow = row === rows - 1 ? n - row * cols : cols
          const sc = Math.min(0.9, (H * 0.175) / cardH)
          const gapX = cardW * sc + 22
          const gapY = cardH * sc + 20
          const x = cx + (col - (inRow - 1) / 2) * gapX
          const y = H * 0.72 + (row - (rows - 1) / 2) * gapY

          tg = {
            x,
            y,
            z: isHovered ? 48 : 0,
            rx: isHovered ? -4 : 0,
            ry: 0,
            rz: isHovered ? 0 : card.tilt * 0.1,
            s: sc * (isHovered ? 1.05 : 1),
            o: 1,
          }
        }

        if (prefersReducedMotion) {
          state.p = { ...tg }
        } else {
          const sub = 3
          const sdt = dt / sub
          for (let stepIdx = 0; stepIdx < sub; stepIdx++) {
            ;(Object.keys(K) as Array<keyof BodyState>).forEach((key) => {
              const acc = (tg[key] - state.p[key]) * K[key] - state.v[key] * C[key]
              state.v[key] += acc * sdt
              state.p[key] += state.v[key] * sdt
            })
          }
        }

        const p = state.p
        node.style.width = `${cardW}px`
        node.style.height = `${cardH}px`
        node.style.transform = `translate3d(${p.x - cardW / 2}px, ${p.y - cardH / 2}px, ${p.z}px) rotateZ(${p.rz}deg) rotateX(${p.rx}deg) rotateY(${p.ry}deg) scale(${p.s})`
        node.style.opacity = `${Math.max(0, Math.min(1, p.o))}`
        node.style.pointerEvents = p.o > 0.25 ? "auto" : "none"
        node.style.zIndex = isFocused ? "55" : isHovered ? "35" : `${10 + idx}`
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isDesktop, mode, activeCategory, focusedCard, hoveredId, effectivePaused, prefersReducedMotion])

  return (
    <section
      ref={stageRef}
      id="beranda"
      onPointerMove={(e) => {
        if (!stageRef.current) return
        const rect = stageRef.current.getBoundingClientRect()
        const px = e.clientX - rect.left
        const py = e.clientY - rect.top
        pointerRef.current = {
          mx: px / Math.max(1, rect.width),
          my: py / Math.max(1, rect.height),
          px,
          py,
        }
        if (dragRef.current && mode === "orbit" && !focusedCard) {
          const dx = e.clientX - dragRef.current.lastX
          dragRef.current.lastX = e.clientX
          if (Math.abs(dx) > 2) dragRef.current.moved = true
          phaseRef.current += dx * -0.0028
          phaseVelRef.current = dx * -0.0006 + phaseVelRef.current * 0.4
        }
      }}
      onPointerDown={(e) => {
        if (!isDesktop || mode !== "orbit" || focusedCard) return
        if ((e.target as HTMLElement).closest("button, a")) return
        dragRef.current = { lastX: e.clientX, moved: false }
      }}
      onPointerUp={() => {
        dragRef.current = null
      }}
      onPointerLeave={() => {
        dragRef.current = null
        pointerRef.current.px = -999
        pointerRef.current.py = -999
      }}
      className="relative flex w-full flex-1 flex-col justify-between overflow-hidden bg-transparent pt-3 text-foreground lg:pt-0 [perspective:1400px]"
    >
      {/* Desktop Flanking Orbital / Grid Stage */}
      {isDesktop && (
        <div
          aria-hidden={Boolean(focusedCard)}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden [transform-style:preserve-3d]"
        >
          {FLOWDAY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              ref={(el) => {
                cardRefs.current[card.id] = el
              }}
              onPointerEnter={() => setHoveredId(card.id)}
              onPointerLeave={() =>
                setHoveredId((prev) => (prev === card.id ? null : prev))
              }
              onClick={(e) => openCardDetail(card, e.currentTarget)}
              aria-label={`Lihat detail modul ${card.title}`}
              className="absolute left-0 top-0 rounded-[var(--radius-card)] text-left opacity-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <OrbitCardVisual card={card} />
            </button>
          ))}
        </div>
      )}

      {/* Center Content Group */}
      <div className="relative z-20 mx-auto my-auto flex w-full flex-col items-center gap-4 py-2 lg:contents">
        <div
          ref={heroRef}
          className={cn(
            "relative z-30 mx-auto flex w-full min-w-0 max-w-2xl flex-col items-center rounded-[var(--radius-sheet)] bg-[radial-gradient(ellipse_92%_86%_at_50%_48%,rgba(246,246,249,0.90)_0%,rgba(246,246,249,0.78)_64%,transparent_96%)] px-5 py-5 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[radial-gradient(ellipse_92%_86%_at_50%_48%,rgba(24,24,28,0.88)_0%,rgba(24,24,28,0.76)_64%,transparent_96%)] sm:px-7 sm:py-6 lg:my-auto lg:py-8",
            isDesktop && "pointer-events-none",
            focusedCard && "pointer-events-none scale-95 opacity-0",
            isDesktop && mode === "grid" && "-translate-y-[21vh] scale-[0.84]"
          )}
        >
          <div className="w-full min-w-0">
            <SplitText
              tag="h1"
              text="Semua rencana kuliah lebih mudah dikelola."
              splitType="words"
              effect="rise"
              mask={false}
              from={{ opacity: 0, y: 16 }}
              to={{ opacity: 1, y: 0 }}
              trigger="load"
              duration={0.55}
              delay={40}
              ease="power3.out"
              textAlign="center"
              className="w-full pb-1 font-pixel text-[clamp(2rem,8.5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground dark:[text-shadow:0_2px_18px_rgba(24,24,28,0.75)]"
            />
          </div>

          <p className="mt-3.5 max-w-[38ch] text-[0.9375rem] font-normal leading-[1.55] text-text-secondary sm:mt-4 sm:max-w-[44ch] sm:text-base">
            Kelola tugas, tingkatkan fokus, serta bangun kebiasaan positif setiap
            hari. Semua dalam satu tempat.
          </p>

          {/* Primary Focal CTA (10% Acid Lime) + Secondary Action */}
          <div className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6">
            <Link
              href={user ? "/dashboard" : "/register"}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-accent-focal-border bg-accent-focal px-5 text-[0.9375rem] font-semibold text-accent-focal-foreground shadow-[var(--glow-focal)] transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-focal-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-6"
            >
              <span>{user ? "Buka Workspace" : "Jelajahi FlowDay"}</span>
              {/* Directional entry cue into workspace (R-08: primary CTA only) */}
              <ArrowRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
            </Link>

            {!user && (
              <Link
                href="/login"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-surface-2 px-5 text-[0.9375rem] font-medium text-foreground transition-all duration-150 hover:bg-surface-3 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-6"
              >
                Masuk
              </Link>
            )}
          </div>

          {/* Desktop-only Category Filter Chips (hidden on mobile for cleaner vertical rhythm) */}
          <div
            role="group"
            aria-label="Filter modul Flowday"
            className="pointer-events-auto mt-6 hidden flex-wrap items-center justify-center gap-2 lg:flex"
          >
            {ORBIT_CATEGORIES.map((category) => {
              const count = FLOWDAY_CARDS.filter((c) => c.category === category).length
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveCategory((prev) => (prev === category ? null : category))
                    activeGalleryIdxRef.current = 0
                    phaseVelRef.current += 0.025
                  }}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-chip)] border px-3.5 text-sm font-medium transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-control bg-surface-2 text-foreground hover:bg-surface-3"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      active ? "text-primary-foreground/85" : "text-text-secondary"
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Mobile & Tablet Interactive Showcase */}
        {mounted && !isDesktop && galleryItems.length > 0 && (
          <div className="relative z-20 flex w-full flex-col items-center">
            <div className="mx-auto h-[256px] w-full max-w-2xl sm:h-[296px]">
              <CircularGallery
                items={galleryItems}
                bend={1.6}
                itemSize={1.32}
                itemAspect={0.78}
                gap={0.18}
                borderRadius={0.08}
                wave={0.7}
                fadeEdges={0.09}
                shadow={0.18}
                textColor={isDark ? "#F5F5F7" : "#18181C"}
                showTitles={false}
                scrollSpeed={2.0}
                scrollEase={0.06}
                snap
                autoScroll={effectivePaused ? 0 : 0.2}
                openOnClick={false}
                intro={!effectivePaused}
                aria-label="Galeri kartu fitur Flowday"
                onActiveChange={(idx) => {
                  activeGalleryIdxRef.current = idx
                }}
                onItemClick={(_, idx) => {
                  const target = visibleCards[idx]
                  if (!target) return
                  if (idx === activeGalleryIdxRef.current) {
                    openCardDetail(target)
                  }
                }}
              />
            </div>

            <p className="mt-1 inline-flex items-center rounded-[var(--radius-chip)] bg-background/80 px-3 py-1 text-center text-xs text-text-secondary">
              <span className="font-semibold text-foreground">Geser</span>&nbsp;untuk putar ·&nbsp;
              <span className="font-semibold text-foreground">Ketuk kartu tengah</span>&nbsp;untuk detail
            </p>
          </div>
        )}
      </div>

      {/* Bottom Tech Stack Strip & Desktop Mode Controls */}
      <footer className="relative z-30 mx-auto mt-3 flex w-full max-w-6xl flex-col items-center gap-2.5 border-t border-border bg-background/80 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:mt-0 lg:mb-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:rounded-[var(--radius-card)] lg:border lg:bg-background/75 lg:px-5 lg:py-3">
        <p
          className={cn(
            "hidden shrink-0 text-xs text-text-secondary transition-opacity duration-200 lg:block",
            focusedCard && "opacity-0"
          )}
        >
          <span className="font-semibold text-foreground">Drag</span> untuk putar ·{" "}
          <span className="font-semibold text-foreground">Klik kartu</span> untuk detail
        </p>

        <span
          className={cn(
            "text-xs font-medium text-text-secondary lg:hidden",
            focusedCard && "opacity-0"
          )}
        >
          Dibangun dengan
        </span>

        <div
          className={cn(
            "w-full min-w-0 max-w-xl transition-opacity duration-200 lg:max-w-md",
            focusedCard && "pointer-events-none opacity-0"
          )}
        >
          <LogoLoop
            logos={techLogos}
            speed={effectivePaused ? 0 : 38}
            direction="left"
            logoHeight={16}
            gap={24}
            hoverSpeed={0}
            fadeOut
            fadeOutWidth={0.14}
            scaleOnHover
            muted={0.75}
            labels="inline"
            ariaLabel="Tech stack yang digunakan Flowday"
            className="text-foreground"
          />
        </div>

        <div
          role="group"
          aria-label="Mode tampilan kartu"
          className={cn(
            "hidden shrink-0 items-center gap-1 rounded-[var(--radius-control)] border border-border-control bg-surface-1 p-1 transition-opacity duration-200 lg:inline-flex",
            focusedCard && "pointer-events-none opacity-0"
          )}
        >
          <button
            type="button"
            onClick={() => setMode("orbit")}
            aria-pressed={mode === "orbit"}
            className={cn(
              "min-h-9 rounded-[var(--radius-chip)] px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              mode === "orbit"
                ? "bg-primary text-primary-foreground"
                : "text-text-secondary hover:text-foreground"
            )}
          >
            Orbit
          </button>
          <button
            type="button"
            onClick={() => setMode("grid")}
            aria-pressed={mode === "grid"}
            className={cn(
              "min-h-9 rounded-[var(--radius-chip)] px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              mode === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-text-secondary hover:text-foreground"
            )}
          >
            Grid
          </button>
        </div>
      </footer>

      {/* Focus Detail Modal: Minimalist single-column Apple HIG sheet (Tier-3 Frost #2, no nested card) */}
      <AnimatePresence>
        {focusedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181C]/72 p-4 dark:bg-[#0D0D10]/78"
            onClick={closeCardDetail}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="focus-card-title"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-frost relative w-full max-w-[440px] rounded-[var(--radius-sheet)] p-6 text-foreground sm:p-7"
            >
              {/* Top HIG header row: metadata chip + close button */}
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center rounded-[var(--radius-chip)] px-2.5 py-1 text-xs font-semibold tabular-nums",
                    focusedCard.accentTone === "lime"
                      ? "bg-accent-tint text-accent-text"
                      : "bg-primary-tint text-primary-text"
                  )}
                >
                  {focusedCard.category} · {focusedCard.metricValue}
                </span>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeCardDetail}
                  aria-label="Tutup detail modul"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-surface-2 text-foreground transition-colors hover:bg-surface-3 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <X strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Clean, to-the-point module info */}
              <div className="mt-4">
                <h2
                  id="focus-card-title"
                  className="font-pixel text-[clamp(1.5rem,3vw,1.875rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-foreground"
                >
                  {focusedCard.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-text-secondary">
                  {focusedCard.subtitle}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-[1.55] text-foreground/90">
                  {focusedCard.summary}
                </p>
              </div>

              {/* Concise bullet highlights */}
              <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-text-secondary">
                {focusedCard.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <Check
                      strokeWidth={2}
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        focusedCard.accentTone === "lime"
                          ? "text-accent-text"
                          : "text-primary-text"
                      )}
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              {/* Centered action footer */}
              <div className="mt-6 flex flex-col items-center gap-3 border-t border-border pt-5">
                <Link
                  href={user ? focusedCard.route : "/register"}
                  className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {user ? "Buka Modul Ini" : "Daftar dan Pakai Modul"}
                </Link>

                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-surface-2 text-foreground transition-colors hover:bg-surface-3 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    onClick={() => cycleFocused(-1)}
                    aria-label="Modul sebelumnya"
                  >
                    <ArrowLeft strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.5rem] text-center text-xs font-medium tabular-nums text-text-secondary">
                    {String(
                      Math.max(1, visibleCards.findIndex((c) => c.id === focusedCard.id) + 1)
                    ).padStart(2, "0")}{" "}
                    / {String(visibleCards.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-surface-2 text-foreground transition-colors hover:bg-surface-3 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    onClick={() => cycleFocused(1)}
                    aria-label="Modul berikutnya"
                  >
                    <ArrowRight strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
