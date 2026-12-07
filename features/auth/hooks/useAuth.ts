// ============================================================
// FlowDay – useAuth Hook
// Reads shared AuthProvider context (1 listener + 1 auth check
// for the whole app, zero duplicate network round-trips).
// ============================================================

'use client'

import { useAuthContext, type AuthState } from '@/providers/auth-provider'

const FALLBACK_STATE: AuthState = {
  user: null,
  session: null,
  isLoading: true,
}

export function useAuth(): AuthState {
  const ctx = useAuthContext()
  return ctx ?? FALLBACK_STATE
}
