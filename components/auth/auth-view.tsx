"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Eye, EyeOff } from "lucide-react"
import { Logo } from "@/components/logo"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn, signUp } from "@/features/auth"
import { cn } from "@/lib/utils"

export type AuthMode = "login" | "register"

interface AuthViewProps {
  initialMode: AuthMode
}

const HIG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function AuthView({ initialMode }: AuthViewProps) {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()

  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const switchMode = useCallback(
    (nextMode: AuthMode, pushHistory = true) => {
      if (nextMode === mode) return
      setDirection(nextMode === "register" ? 1 : -1)
      setError(null)
      setSuccess(null)
      setShowPassword(false)
      setShowConfirmPassword(false)
      setMode(nextMode)

      if (pushHistory && typeof window !== "undefined") {
        const targetPath = nextMode === "login" ? "/login" : "/register"
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ authMode: nextMode }, "", targetPath)
        }
      }
    },
    [mode]
  )

  // Keep browser back/forward buttons synced with the animated container mode
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname
      if (path === "/register") switchMode("register", false)
      else if (path === "/login") switchMode("login", false)
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [switchMode])

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      await signIn({ email, password })
      router.push("/dashboard")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal, coba lagi")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(null)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (password !== confirmPassword) {
      setError("Password dan konfirmasi password tidak cocok")
      setIsLoading(false)
      return
    }

    try {
      await signUp({ name, email, password })
      setSuccess("Registrasi berhasil. Silakan masuk dengan akun kamu.")
      window.setTimeout(() => {
        switchMode("login")
      }, 1400)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Registrasi gagal, coba lagi"
      if (message.includes("cek email") || message.includes("verifikasi")) {
        setSuccess(message)
      } else {
        setError(message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const slideOffset = prefersReducedMotion ? 0 : 20

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10 text-foreground">
      <div className="w-full max-w-md">
        {/* Brand home link */}
        <div className="mb-7 text-center">
          <Link
            href="/"
            aria-label="Kembali ke beranda Flowday"
            className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Logo size={38} showText={false} />
          </Link>
        </div>

        {/* Morphing Auth Container (smooth height + form crossfade) */}
        <motion.section
          layout={!prefersReducedMotion}
          transition={{ duration: 0.32, ease: HIG_EASE }}
          aria-label={mode === "login" ? "Masuk akun Flowday" : "Daftar akun Flowday"}
          className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-1 p-6 sm:p-7"
        >
          {/* Apple HIG Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Pilih mode autentikasi"
            className="relative grid grid-cols-2 rounded-[var(--radius-control)] bg-surface-2 p-1"
          >
            {(
              [
                { key: "login", label: "Masuk" },
                { key: "register", label: "Daftar" },
              ] as const
            ).map((tab) => {
              const active = mode === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(tab.key)}
                  className={cn(
                    "relative z-10 min-h-11 rounded-[var(--radius-chip)] text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    active
                      ? "text-primary-foreground"
                      : "text-text-secondary hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="auth-mode-pill"
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.28,
                        ease: HIG_EASE,
                      }}
                      className="absolute inset-0 -z-10 rounded-[var(--radius-chip)] bg-primary"
                    />
                  )}
                  {tab.label}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={mode}
              custom={direction}
              initial={{ opacity: 0, x: direction * slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -slideOffset }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.22,
                ease: HIG_EASE,
              }}
              className="mt-6"
            >
              <div className="text-center">
                <h1 className="font-pixel text-[1.625rem] font-semibold leading-tight tracking-[-0.015em] text-foreground">
                  {mode === "login" ? "Selamat Datang Kembali" : "Buat Akun Baru"}
                </h1>
                <p className="mt-1.5 text-sm text-text-secondary">
                  {mode === "login"
                    ? "Masuk untuk melanjutkan tugas dan habit harianmu."
                    : "Mulai kelola tugas kuliah dan habit harianmu."}
                </p>
              </div>

              {mode === "login" ? (
                <form onSubmit={handleLogin} className="mt-6 space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-[var(--radius-chip)] bg-[var(--status-danger-tint)] p-3 text-sm font-medium text-[var(--status-danger)]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="mahasiswa@univ.ac.id"
                      required
                      disabled={isLoading}
                      className="h-11 rounded-[var(--radius-control)] border-border-control bg-surface-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Masukkan password"
                        required
                        disabled={isLoading}
                        className="h-11 rounded-[var(--radius-control)] border-border-control bg-surface-2 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        disabled={isLoading}
                        aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                        className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-text-secondary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {showPassword ? (
                          <EyeOff strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {isLoading ? "Memproses..." : "Masuk"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="mt-6 space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-[var(--radius-chip)] bg-[var(--status-danger-tint)] p-3 text-sm font-medium text-[var(--status-danger)]"
                    >
                      {error}
                    </div>
                  )}
                  {success && (
                    <div
                      role="status"
                      className="rounded-[var(--radius-chip)] bg-[var(--status-success-tint)] p-3 text-sm font-medium text-[var(--status-success)]"
                    >
                      {success}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="register-name">Nama Lengkap</Label>
                    <Input
                      id="register-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nama kamu"
                      required
                      disabled={isLoading}
                      className="h-11 rounded-[var(--radius-control)] border-border-control bg-surface-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="mahasiswa@univ.ac.id"
                      required
                      disabled={isLoading}
                      className="h-11 rounded-[var(--radius-control)] border-border-control bg-surface-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Buat password (min. 6 karakter)"
                        required
                        minLength={6}
                        disabled={isLoading}
                        className="h-11 rounded-[var(--radius-control)] border-border-control bg-surface-2 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        disabled={isLoading}
                        aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                        className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-text-secondary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {showPassword ? (
                          <EyeOff strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-confirm-password">Konfirmasi Password</Label>
                    <div className="relative">
                      <Input
                        id="register-confirm-password"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Ulangi password"
                        required
                        disabled={isLoading}
                        className="h-11 rounded-[var(--radius-control)] border-border-control bg-surface-2 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        disabled={isLoading}
                        aria-label={
                          showConfirmPassword
                            ? "Sembunyikan konfirmasi password"
                            : "Tampilkan konfirmasi password"
                        }
                        className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-text-secondary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {showConfirmPassword ? (
                          <EyeOff strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {isLoading ? "Memproses..." : "Daftar"}
                  </button>
                </form>
              )}

              <div className="mt-5 text-center text-sm text-text-secondary">
                {mode === "login" ? (
                  <>
                    Belum punya akun?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("register")}
                      className="inline-flex min-h-11 items-center font-semibold text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      Daftar sekarang
                    </button>
                  </>
                ) : (
                  <>
                    Sudah punya akun?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="inline-flex min-h-11 items-center font-semibold text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      Masuk di sini
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.section>
      </div>
    </main>
  )
}
