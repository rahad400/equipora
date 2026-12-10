"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Suspense, useState } from "react"

import DashboardHeader from "@/app/dashboard/components/DashboardHeader"
import DashboardMobileSidebar from "@/app/dashboard/components/DashboardMobileSidebar"
import {
  getDashboardPageTitle,
  type DashboardRole,
} from "@/app/dashboard/components/DashboardNavigation"
import DashboardSidebar from "@/app/dashboard/components/DashboardSidebar"
import type { DashboardUser } from "@/app/dashboard/components/DashboardUserMenu"
import { useSession } from "@/app/lib/client-auth"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, isPending } = useSession()
  const pathname = usePathname()
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  // The role comes from the user document in the existing Better Auth session.
  const sessionRole: string | undefined = session?.user.role ?? undefined
  let role: DashboardRole = "customer"
  if (sessionRole === "owner") {
    role = "owner"
  } else if (sessionRole === "admin") {
    role = "admin"
  }

  if (isPending) {
    return (
      <div className="min-h-svh bg-background">
        <div className="hidden w-72 border-r border-border p-6 lg:fixed lg:inset-y-0 lg:block">
          <Skeleton className="h-10 w-40" />
          <div className="mt-10 space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        </div>
        <div className="lg:pl-72">
          <div className="flex h-20 items-center gap-4 border-b border-border px-6">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="ml-auto size-9 rounded-full" />
          </div>
          <div className="space-y-4 p-8">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Please sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to view your Equipora dashboard.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8]"
          >
            Go to login
          </Link>
        </div>
      </div>
    )
  }

  const user: DashboardUser = {
    name: session.user.name ?? "",
    email: session.user.email ?? null,
    image: session.user.image ?? null,
    role,
  }

  return (
    <div className="min-h-svh bg-background">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-border lg:block">
        <DashboardSidebar role={role} user={user} />
      </aside>

      <div className="lg:pl-72">
        <DashboardHeader
          title={getDashboardPageTitle(role, pathname)}
          user={user}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          <Suspense fallback={<Skeleton className="h-40 w-full" />}>
            {children}
          </Suspense>
        </main>
      </div>

      <DashboardMobileSidebar
        open={isMobileSidebarOpen}
        onOpenChange={setIsMobileSidebarOpen}
        role={role}
        user={user}
      />
    </div>
  )
}
