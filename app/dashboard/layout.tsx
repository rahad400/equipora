import { Suspense } from "react"
import { redirect } from "next/navigation"

import type { DashboardUser } from "@/app/dashboard/components/DashboardUserMenu"
import DashboardLayoutClient from "@/app/dashboard/DashboardLayoutClient"
import { getCurrentSession, readRole } from "@/app/lib/require-dashboard-role"
import { Skeleton } from "@/components/ui/skeleton"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getCurrentSession()

  if (!session) {
    redirect("/login")
  }

  const role = readRole(session.user.role)

  const user: DashboardUser = {
    name: session.user.name ?? "",
    email: session.user.email ?? null,
    image: session.user.image ?? null,
    role,
  }

  return (
    <Suspense fallback={<Skeleton className="h-svh w-full" />}>
      <DashboardLayoutClient role={role} user={user}>
        {children}
      </DashboardLayoutClient>
    </Suspense>
  )
}
