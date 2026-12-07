"use client"

import { useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Check,
  Clock,
  WifiOff,
} from "lucide-react"
import { Reveal } from "@/components/landing/reveal"
import { useAuth } from "@/features/auth"
import { cn } from "@/lib/utils"

type TaskFilter = "semua" | "praktikum" | "selesai"

interface SampleTask {
  id: string
  title: string
  subject: string
  isPracticum: boolean
  urgency: "critical" | "warning" | "done"
  countdownLabel: string
  done: boolean
}

const INITIAL_SAMPLE_TASKS: SampleTask[] = [
  {
    id: "t1",
    title: "Laporan Modul 4 Query SQL",
    subject: "Basis Data (Praktikum)",
    isPracticum: true,
    urgency: "critical",
    countdownLabel: "Sisa 48m",
    done: false,
  },
  {
    id: "t2",
    title: "Slide Presentasi Routing OSPF",
    subject: "Jaringan Komputer",
    isPracticum: false,
    urgency: "warning",
    countdownLabel: "Sisa 4j 15m",
    done: false,
  },
  {
    id: "t3",
    title: "Latihan Kompleksitas Rekursif",
    subject: "Struktur Data",
    isPracticum: false,
    urgency: "done",
    countdownLabel: "Selesai",
    done: true,
  },
]

type PomodoroMode = "work" | "short" | "long"

const POMODORO_MODES: Record<
  PomodoroMode,
  { label: string; duration: string; caption: string; tone: "lime" | "violet" }
> = {
  work: {
    label: "Fokus",
    duration: "25:00",
    caption: "Terhubung ke tugas aktif Basis Data (Praktikum)",
    tone: "lime",
  },
  short: {
    label: "Jeda Singkat",
    duration: "05:00",
    caption: "Istirahat ringan sebelum lanjut sesi berikutnya",
    tone: "violet",
  },
  long: {
    label: "Jeda Panjang",
    duration: "15:00",
    caption: "Aktif otomatis setelah 4 sesi fokus selesai",
    tone: "violet",
  },
}

export function FeaturesSection() {
  const { user } = useAuth()
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("semua")
  const [sampleTasks, setSampleTasks] = useState<SampleTask[]>(INITIAL_SAMPLE_TASKS)
  const [pomoMode, setPomoMode] = useState<PomodoroMode>("work")

  const toggleSampleTask = (id: string) => {
    setSampleTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        const nextDone = !task.done
        return {
          ...task,
          done: nextDone,
          urgency: nextDone ? "done" : task.isPracticum ? "critical" : "warning",
          countdownLabel: nextDone
            ? "Selesai"
            : task.isPracticum
              ? "Sisa 48m"
              : "Sisa 4j 15m",
        }
      })
    )
  }

  const filteredTasks = sampleTasks.filter((task) => {
    if (taskFilter === "praktikum") return task.isPracticum
    if (taskFilter === "selesai") return task.done
    return true
  })

  const activePomo = POMODORO_MODES[pomoMode]

  return (
    <section
      id="alur"
      className="scroll-mt-24 border-t border-border bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
        {/* Section Heading: Pixelify Sans display anchor + clear narrative */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-pixel text-[clamp(1.625rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-foreground">
              Dirancang untuk ritme satu semester.
            </h2>
          </div>

          <Reveal delay={0.08} y={12} className="min-w-0 lg:col-span-5">
            <p className="text-[0.9375rem] leading-[1.55] text-text-secondary sm:text-base">
              Tugas kuliah, jadwal praktikum, sesi fokus Pomodoro, dan habit harian
              saling terhubung dalam satu PWA yang tetap bisa dibuka saat offline.
            </p>
          </Reveal>
        </div>

        {/* RHYTHM 2 Asymmetric Composition (Flagship interactive task preview + companion focus/system stack) */}
        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-12">
          {/* Flagship Panel (7 cols): Interactive Task & Countdown preview */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-border bg-surface-1 p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.015em] text-foreground">
                      Tugas kuliah, praktikum, dan countdown
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      Contoh tampilan workspace: filter mata kuliah atau centang tugas di bawah.
                    </p>
                  </div>
                  <span className="rounded-[var(--radius-chip)] bg-primary-tint px-2.5 py-1 text-xs font-semibold text-primary-text">
                    Demo interaktif
                  </span>
                </div>

                {/* Working Filter Tabs (44px tap targets) */}
                <div
                  role="tablist"
                  aria-label="Filter contoh tugas kuliah"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {(
                    [
                      { key: "semua", label: "Semua" },
                      { key: "praktikum", label: "Praktikum" },
                      { key: "selesai", label: "Selesai" },
                    ] as const
                  ).map((tab) => {
                    const selected = taskFilter === tab.key
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setTaskFilter(tab.key)}
                        className={cn(
                          "min-h-11 rounded-[var(--radius-chip)] border px-3.5 text-sm font-medium transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border-control bg-surface-2 text-foreground hover:bg-surface-3"
                        )}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                {/* Interactive Task Rows */}
                <div className="mt-4 space-y-2.5" aria-live="polite">
                  {filteredTasks.length === 0 ? (
                    <div className="rounded-[var(--radius-control)] border border-border bg-surface-2 p-4 text-sm text-text-secondary">
                      Tidak ada contoh tugas pada filter ini. Pilih tab Semua atau centang satu tugas untuk melihat status selesai.
                    </div>
                  ) : (
                    filteredTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-control)] border border-border bg-surface-2 px-3.5 py-3"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={task.done}
                            aria-label={`Tandai ${task.title} ${task.done ? "belum selesai" : "selesai"}`}
                            onClick={() => toggleSampleTask(task.id)}
                            className={cn(
                              "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-chip)] border transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                              task.done
                                ? "border-accent-focal-border bg-accent-focal text-accent-focal-foreground"
                                : "border-border-control bg-surface-1 text-transparent hover:border-primary"
                            )}
                          >
                            <Check strokeWidth={2.25} className="h-4 w-4" aria-hidden="true" />
                          </button>

                          <div className="min-w-0">
                            <p
                              className={cn(
                                "truncate text-[0.9375rem] font-semibold text-foreground",
                                task.done && "line-through opacity-65"
                              )}
                            >
                              {task.title}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-text-secondary">
                              <span>{task.subject}</span>
                              {task.isPracticum && (
                                <span className="rounded-[var(--radius-chip)] bg-[var(--status-info-tint)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--status-info)]">
                                  P
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Non-color-only status badge (icon + text, tabular-nums) */}
                        <span
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-chip)] px-2.5 py-1 text-xs font-semibold tabular-nums",
                            task.urgency === "critical" &&
                              "bg-[var(--status-danger-tint)] text-[var(--status-danger)]",
                            task.urgency === "warning" &&
                              "bg-[var(--status-warning-tint)] text-[var(--status-warning)]",
                            task.urgency === "done" &&
                              "bg-[var(--status-success-tint)] text-[var(--status-success)]"
                          )}
                        >
                          {task.urgency === "critical" && (
                            <AlertTriangle strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {task.urgency === "warning" && (
                            <Clock strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {task.urgency === "done" && (
                            <Check strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {task.countdownLabel}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <p className="mt-5 border-t border-border pt-4 text-xs text-text-secondary">
                Di aplikasi aktif, daftar tugas diurutkan otomatis berdasarkan deadline terdekat dan mendukung bulk complete beserta Undo.
              </p>
            </div>
          </Reveal>

          {/* Companion Column (5 cols): Pomodoro mode preview + Offline/Push info block */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="rounded-[var(--radius-card)] border border-border bg-surface-1 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-foreground">
                    Pomodoro dan habit harian
                  </h3>
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      activePomo.tone === "lime"
                        ? "bg-[var(--accent-focal-border)]"
                        : "bg-primary"
                    )}
                    aria-hidden="true"
                  />
                </div>

                {/* Pixelify Sans metric display (tabular-nums) */}
                <div className="mt-4 flex items-baseline justify-between gap-4 rounded-[var(--radius-control)] border border-border bg-surface-2 px-4 py-4">
                  <span
                    className={cn(
                      "font-pixel text-[clamp(2rem,4vw,2.75rem)] font-bold leading-none tabular-nums",
                      activePomo.tone === "lime" ? "text-accent-text" : "text-primary-text"
                    )}
                  >
                    {activePomo.duration}
                  </span>
                  <span className="text-xs font-semibold text-text-secondary">
                    {activePomo.label}
                  </span>
                </div>

                <p className="mt-3 text-sm text-text-secondary">{activePomo.caption}</p>

                <div
                  role="group"
                  aria-label="Pratinjau durasi Pomodoro"
                  className="mt-4 grid grid-cols-3 gap-2"
                >
                  {(Object.keys(POMODORO_MODES) as PomodoroMode[]).map((key) => {
                    const selected = pomoMode === key
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPomoMode(key)}
                        className={cn(
                          "min-h-11 rounded-[var(--radius-chip)] border px-2 text-xs font-semibold transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border-control bg-surface-2 text-foreground hover:bg-surface-3"
                        )}
                      >
                        {POMODORO_MODES[key].label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </Reveal>

            {/* Lighter hairline block (breaks identical-card rhythm) */}
            <Reveal delay={0.14}>
              <div className="space-y-4 rounded-[var(--radius-card)] border border-border px-5 py-5 sm:px-6">
                <div className="flex items-start gap-3">
                  <Bell
                    strokeWidth={1.75}
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-text"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold text-foreground">
                      Pengingat H-1 dan 2 jam sebelum deadline
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      Notifikasi in-app dan Web Push otomatis untuk tugas mendesak serta habit yang belum selesai hari ini.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-border pt-4">
                  <WifiOff
                    strokeWidth={1.75}
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-text"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold text-foreground">
                      PWA offline-first untuk sinyal kampus
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      Pasang di HP atau desktop. Cache React Query per akun menjaga daftar tugas tetap terbaca saat koneksi terputus.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Closing Action Band (single Acid Lime focal CTA) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-surface-1 px-5 py-6 sm:mt-14 sm:flex-row sm:items-center sm:px-7">
          <div className="min-w-0">
            <h3 className="font-pixel text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold leading-tight text-foreground">
              Siap merapikan semester ini?
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              Buat akun gratis dan catat mata kuliah beserta deadline pertamamu.
            </p>
          </div>

          <Link
            href={user ? "/dashboard" : "/register"}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-accent-focal-border bg-accent-focal px-5 text-[0.9375rem] font-semibold text-accent-focal-foreground shadow-[var(--glow-focal)] transition-all duration-150 hover:bg-accent-focal-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span>{user ? "Buka Workspace" : "Buat Akun Flowday"}</span>
            <ArrowRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
