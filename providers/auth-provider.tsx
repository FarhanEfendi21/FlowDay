'use client'

// ============================================================
// FlowDay – Shared Auth Provider (Single Source of Truth)
// Eliminates redundant auth.getUser() calls and duplicate
// onAuthStateChange listeners across layout, pages, and hooks.
// ============================================================

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User, Session } from '@supabase/supabase-js'

export interface AuthState {
  user: User | null
  session: Session | null
  isLoading: boolean
}

const LOADING_STATE: AuthState = { user: null, session: null, isLoading: true }
const SIGNED_OUT_STATE: AuthState = { user: null, session: null, isLoading: false }

const AuthContext = createContext<AuthState | null>(null)

function isStaleSessionError(
  error: { code?: string; status?: number } | null
): boolean {
  if (!error) return false
  return (
    error.code === 'refresh_token_not_found' ||
    error.code === 'refresh_token_already_used' ||
    error.code === 'invalid_refresh_token' ||
    error.status === 400
  )
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(LOADING_STATE)

  useEffect(() => {
    const supabase = createClient()
    let isMounted = true

    // 1. Instant local hydration from cookies (0ms) so UI doesn't stall
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isMounted) return
      if (session?.user) {
        setState({ user: session.user, session, isLoading: false })
        // 2. Validate session against Auth server in background (non-blocking)
        supabase.auth.getUser().then(({ data: { user }, error }) => {
          if (!isMounted) return
          if (!user) {
            if (isStaleSessionError(error)) {
              supabase.auth.signOut({ scope: 'local' }).catch(() => {})
            }
            setState(SIGNED_OUT_STATE)
          } else {
            setState((prev) => ({
              user,
              session: prev.session ?? session,
              isLoading: false,
            }))
          }
        })
      } else {
        setState(SIGNED_OUT_STATE)
      }
    })

    // 3. Single shared auth-state listener for the entire app
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!isMounted) return

      if (event === 'SIGNED_OUT') {
        setState(SIGNED_OUT_STATE)
        return
      }

      if (
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
        setState({
          user: session?.user ?? null,
          session,
          isLoading: false,
        })
      }
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}

export function useAuthContext(): AuthState | null {
  return useContext(AuthContext)
}
