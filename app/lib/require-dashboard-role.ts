import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/app/lib/auth"

export type AppRole = "customer" | "owner" | "admin"

export function readRole(role: unknown): AppRole {
  if (role === "owner" || role === "admin" || role === "customer") {
    return role
  }

  return "customer"
}

export function homeForRole(role: AppRole) {
  if (role === "owner") {
    return "/dashboard/owner"
  }

  if (role === "admin") {
    return "/dashboard/admin"
  }

  return "/dashboard/customer"
}

// Read the current session. If the database is briefly unreachable, return
// null (treated as signed out) instead of crashing the page render.
// When a session cookie exists but the first read fails or comes back
// empty (cold database connection), retry a few times instead of
// bouncing a signed-in user to /login and back in a loading loop.
// cache() shares one session read per request, so the dashboard
// layout, role layout and page do not each retry the database.
export const getCurrentSession = cache(async () => {
  const requestHeaders = await headers()
  const cookieHeader = requestHeaders.get("cookie") || ""
  const hasSessionCookie = cookieHeader.includes("session_token")
  const maxAttempts = hasSessionCookie ? 7 : 1

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const session = await auth.api.getSession({
        headers: requestHeaders,
      })

      if (session || attempt === maxAttempts) {
        return session
      }
    } catch (error) {
      // Log the real cause (for example a closed MongoDB connection) so
      // Vercel logs show why a signed-in user was sent back to /login
      // instead of the failure staying silent.
      console.error("Could not read the current session:", error)

      if (attempt === maxAttempts) {
        return null
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 1200))
  }

  return null
})

// Block a dashboard section unless the signed-in user has one of the allowed roles.
export async function requireDashboardRole(allowedRoles: AppRole[]) {
  const session = await getCurrentSession()

  if (!session) {
    redirect("/login")
  }

  const role = readRole(session.user.role)

  if (!allowedRoles.includes(role)) {
    redirect(homeForRole(role))
  }

  return { session, role }
}
