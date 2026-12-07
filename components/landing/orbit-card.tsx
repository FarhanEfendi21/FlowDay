"use client"

import { ArrowUpRight } from "lucide-react"
import type { FlowdayModuleCard } from "@/components/landing/orbit-data"
import { cn } from "@/lib/utils"

interface OrbitCardVisualProps {
  card: FlowdayModuleCard
  compact?: boolean
  active?: boolean
}

export function OrbitCardVisual({
  card,
  compact = false,
  active = false,
}: OrbitCardVisualProps) {
  const isLime = card.accentTone === "lime"

  return (
    <div
      className={cn(
        // Solid Tier-1 card surface (R-10: no blur on cards, R-12: flat cards separated by surface + 1px border)
        "group/card relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border bg-surface-1 text-card-foreground transition-[border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        active
          ? isLime
            ? "border-[var(--accent-focal-border)]"
            : "border-primary"
          : "border-border hover:border-border-control",
        compact ? "p-3.5" : "p-4"
      )}
    >
      {/* Top hairline bar visible on hover/active to signal interactive selection */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-x-100",
          active ? "scale-x-100" : "scale-x-0",
          isLime ? "bg-[var(--accent-focal-border)]" : "bg-primary"
        )}
      />

      {/* Top metadata row: Pixelify tabular index + sentence-case category */}
      <div className="flex items-center justify-between border-b border-border pb-2 text-[11px] font-medium text-text-secondary">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 font-pixel text-xs font-semibold tabular-nums",
            isLime ? "text-accent-text" : "text-primary-text"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isLime ? "bg-[var(--accent-focal-border)]" : "bg-primary"
            )}
          />
          {card.number}
        </span>
        <span>{card.category}</span>
      </div>

      {/* Typographic feature title echoing Flowday slant + upright contrast */}
      <div
        className={cn(
          "my-auto py-2 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-0.5",
          active && "translate-x-0.5"
        )}
      >
        <div
          className={cn(
            "leading-[1.1] tracking-[-0.025em] text-foreground",
            compact ? "text-[1rem]" : "text-[1.05rem] lg:text-[1.125rem]"
          )}
        >
          <span
            className="block"
            style={{ fontWeight: 450, transform: "skewX(-9deg)" }}
          >
            {card.titlePrimary}
          </span>
          <span className="block font-bold">{card.titleAccent}</span>
        </div>
      </div>

      {/* Bottom descriptor */}
      <div className="flex min-w-0 items-center justify-between gap-1.5 border-t border-border pt-2 text-[11px] leading-tight text-text-secondary">
        <p className="truncate font-medium">{card.subtitle}</p>
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn(
            "h-3.5 w-3.5 shrink-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-0 group-hover/card:opacity-100",
            isLime ? "text-accent-text" : "text-primary-text",
            active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
          )}
        />
      </div>
    </div>
  )
}

/** Render a Flowday module card to a crisp PNG data URL for WebGL CircularGallery. */
export function renderOrbitCardImage(
  card: FlowdayModuleCard,
  isDark: boolean
): string {
  const W = 520
  const H = 666
  const canvas = document.createElement("canvas")
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext("2d")
  if (!ctx) return ""

  const isLime = card.accentTone === "lime"

  // Exact DESIGN.md WCAG-verified surface and ink tokens
  const bg = isDark ? "#202026" : "#FFFFFF"
  const border = isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(24, 24, 28, 0.12)"
  const fg = isDark ? "#F5F5F7" : "#18181C"
  const secondary = isDark ? "#A8A8B8" : "#525260"
  const accentText = isLime
    ? isDark
      ? "#B9F500"
      : "#3F6000"
    : isDark
      ? "#B191FF"
      : "#5D29DE"
  const accentBar = isLime
    ? isDark
      ? "#B9F500"
      : "#4E7300"
    : "#723BFA"
  const chipBg = isLime
    ? isDark
      ? "rgba(185, 245, 0, 0.14)"
      : "#ECFBC2"
    : isDark
      ? "rgba(114, 59, 250, 0.18)"
      : "#F1ECFE"
  const chipInk = isLime
    ? isDark
      ? "#B9F500"
      : "#345000"
    : isDark
      ? "#D6C7FF"
      : "#4C1EC4"

  const sans =
    '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  const pixel = '"Pixelify Sans", "Plus Jakarta Sans", sans-serif'

  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Top 4px subtle accent bar
  ctx.fillStyle = accentBar
  ctx.fillRect(0, 0, W, 6)

  // Outer card frame border
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.strokeRect(1, 1, W - 2, H - 2)

  // Top header row
  const pad = 42
  ctx.fillStyle = accentBar
  ctx.beginPath()
  ctx.arc(pad + 6, 62, 6, 0, Math.PI * 2)
  ctx.fill()

  ctx.font = `600 28px ${pixel}`
  ctx.fillStyle = accentText
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.fillText(card.number, pad + 24, 62)

  ctx.font = `500 22px ${sans}`
  ctx.fillStyle = secondary
  ctx.textAlign = "right"
  ctx.fillText(card.category, W - pad, 62)

  ctx.fillStyle = border
  ctx.fillRect(pad, 98, W - pad * 2, 1.5)

  // Skewed primary title + bold upright accent title
  ctx.save()
  ctx.translate(pad, 290)
  ctx.transform(1, 0, -0.15, 1, 0, 0)
  ctx.font = `500 46px ${sans}`
  ctx.fillStyle = fg
  ctx.textAlign = "left"
  ctx.textBaseline = "alphabetic"
  ctx.fillText(card.titlePrimary, 0, 0)
  ctx.restore()

  ctx.font = `700 48px ${sans}`
  ctx.fillStyle = fg
  ctx.textAlign = "left"
  ctx.textBaseline = "alphabetic"
  ctx.fillText(card.titleAccent, pad, 348)

  // Compact metric chip (8px radius scaled x2 -> 16px on 520px canvas)
  ctx.font = `600 20px ${sans}`
  const chipW = Math.min(W - pad * 2, ctx.measureText(card.metricValue).width + 32)
  ctx.fillStyle = chipBg
  ctx.beginPath()
  ctx.roundRect(pad, 384, chipW, 42, 14)
  ctx.fill()
  ctx.fillStyle = chipInk
  ctx.textBaseline = "middle"
  ctx.fillText(card.metricValue, pad + 16, 405)

  // Bottom descriptor
  ctx.fillStyle = border
  ctx.fillRect(pad, H - 94, W - pad * 2, 1.5)

  ctx.font = `500 22px ${sans}`
  ctx.fillStyle = secondary
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.fillText(card.subtitle, pad, H - 54, W - pad * 2 - 36)

  ctx.font = `600 24px ${sans}`
  ctx.fillStyle = accentText
  ctx.textAlign = "right"
  ctx.fillText("↗", W - pad, H - 54)

  return canvas.toDataURL("image/png")
}
