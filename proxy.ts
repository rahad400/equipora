import { NextResponse, type NextRequest } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

// Runs before protected pages load. This is a fast cookie check only:
// no login cookie means go to /login straight away (with a callback so
// the user returns to the page they wanted after signing in).
// The real session and role check still happens on the server in the
// dashboard layout, so a fake cookie cannot open anything.
export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request)

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set(
      "callbackUrl",
      request.nextUrl.pathname + request.nextUrl.search
    )
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/equipment/:path*"],
}
