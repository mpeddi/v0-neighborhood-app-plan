import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // The public front page must render even when Supabase is paused or unreachable.
  if (request.nextUrl.pathname === "/") {
    return supabaseResponse
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // If env vars are missing, just pass through - don't block requests
  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse
  }

  try {
    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
            supabaseResponse = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            )
          },
        },
      }
    )

    // Refresh session if exists
    // A paused Supabase project can hang instead of failing fast; don't let it stall every page.
    const authResult = await Promise.race([
      supabase.auth.getUser(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000)),
    ])

    if (!authResult) {
      return supabaseResponse
    }

    const {
      data: { user },
    } = authResult

    // Protected routes - redirect to login if not authenticated
    const isProtectedRoute = 
      request.nextUrl.pathname.startsWith("/calendar") ||
      request.nextUrl.pathname.startsWith("/directory") ||
      request.nextUrl.pathname.startsWith("/clubs") ||
      request.nextUrl.pathname.startsWith("/community") ||
      request.nextUrl.pathname.startsWith("/profile") ||
      request.nextUrl.pathname.startsWith("/admin")

    const isAuthRoute = request.nextUrl.pathname.startsWith("/auth")

    if (!user && isProtectedRoute) {
      const url = request.nextUrl.clone()
      url.pathname = "/auth/login"
      return NextResponse.redirect(url)
    }

    // Redirect authenticated users away from auth pages
    if (user && isAuthRoute) {
      const url = request.nextUrl.clone()
      url.pathname = "/calendar"
      return NextResponse.redirect(url)
    }
  } catch (error) {
    // If anything fails in middleware, just pass through
    console.error("[v0] Middleware error:", error)
    return supabaseResponse
  }

  return supabaseResponse
}
