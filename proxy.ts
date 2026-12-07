// ============================================================
// FlowDay – Next.js 16 Proxy (migrated from middleware.ts)
// Protects /dashboard/* routes, refreshes Supabase SSR session,
// and purges stale/revoked refresh-token cookies cleanly.
// ============================================================

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// Matches Supabase auth session cookies (single or chunked),
// intentionally excluding PKCE `*-code-verifier` cookies.
const SUPABASE_SESSION_COOKIE_RE = /^sb-.+-auth-token(?:\.\d+)?$/

const STALE_SESSION_ERROR_CODES = new Set([
  'refresh_token_not_found',
  'refresh_token_already_used',
  'invalid_refresh_token',
  'session_not_found',
  'session_expired',
  'bad_jwt',
])

function isStaleSessionError(
  error: { code?: string; status?: number; name?: string } | null
): boolean {
  if (!error) return false
  if (error.name === 'AuthRetryableFetchError') return false
  if (error.code && STALE_SESSION_ERROR_CODES.has(error.code)) return true
  return error.status === 400 || error.status === 401 || error.status === 403
}

function getSessionCookies(request: NextRequest) {
  return request.cookies
    .getAll()
    .filter((cookie) => SUPABASE_SESSION_COOKIE_RE.test(cookie.name))
}

function clearSupabaseSessionCookies(request: NextRequest, response: NextResponse) {
  for (const cookie of getSessionCookies(request)) {
    request.cookies.delete(cookie.name)
    response.cookies.set(cookie.name, '', {
      path: '/',
      maxAge: 0,
    })
  }
}

function redirectWithCookies(url: URL, sourceResponse: NextResponse): NextResponse {
  const redirectResponse = NextResponse.redirect(url)
  sourceResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie)
  })
  return redirectResponse
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtected = pathname.startsWith('/dashboard')
  const isDashboardRoot = pathname === '/dashboard'
  const isAuthPage = pathname === '/login' || pathname === '/register'
  const isLandingPage = pathname === '/'

  const hasSessionCookie = getSessionCookies(request).length > 0

  // Fast-path when no Supabase session cookie exists:
  // avoids unnecessary auth round-trips on public routes.
  if (!hasSessionCookie) {
    if (isDashboardRoot) {
      const landingUrl = request.nextUrl.clone()
      landingUrl.pathname = '/'
      landingUrl.search = ''
      return NextResponse.redirect(landingUrl)
    }
    if (isProtected) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/login'
      loginUrl.searchParams.set('redirectTo', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next({ request })
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: DO NOT add logic between createServerClient and getUser()
  // Ref: https://supabase.com/docs/guides/auth/server-side/nextjs
  let user = null
  let error: { code?: string; status?: number; name?: string } | null = null

  try {
    const result = await supabase.auth.getUser()
    user = result.data.user
    error = result.error
  } catch {
    // Transient/network error: fail closed for protected routes without purging valid cookies
  }

  // Purge stale/revoked refresh token cookies so the browser stops
  // re-sending dead tokens on subsequent requests.
  if (!user && isStaleSessionError(error)) {
    clearSupabaseSessionCookies(request, supabaseResponse)
  }

  // ─── Protected routes ──────────────────────────────────────
  if (isDashboardRoot && !user) {
    const landingUrl = request.nextUrl.clone()
    landingUrl.pathname = '/'
    landingUrl.search = ''
    return redirectWithCookies(landingUrl, supabaseResponse)
  }

  if (isProtected && !user) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    loginUrl.searchParams.set('redirectTo', pathname)
    return redirectWithCookies(loginUrl, supabaseResponse)
  }

  // ─── Redirect authenticated user away from landing & auth pages ───
  if ((isAuthPage || isLandingPage) && user) {
    const dashboardUrl = request.nextUrl.clone()
    dashboardUrl.pathname = '/dashboard'
    return redirectWithCookies(dashboardUrl, supabaseResponse)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt
     * - PWA / SW files: sw.js, firebase-messaging-sw.js, serwist-*, workbox-*, manifest.json
     * - Static assets: icons/*, sounds/*, images/audio
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap\\.xml|robots\\.txt|sw\\.js|firebase-messaging-sw\\.js|serwist-.*|workbox-.*|manifest\\.json|icons/.*|sounds/.*|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp3|wav)$).*)',
  ],
}
