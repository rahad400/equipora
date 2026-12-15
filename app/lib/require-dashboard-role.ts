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
export async function getCurrentSession() {
  try {
    return await auth.api.getSession({
      headers: await headers(),
    })
  } catch {
    return null
  }
}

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
