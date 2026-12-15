"use client"

import { Suspense, useEffect, useRef, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"

import DashboardHeader from "@/app/dashboard/components/DashboardHeader"
import DashboardMobileSidebar from "@/app/dashboard/components/DashboardMobileSidebar"
import {
  getDashboardPageTitle,
  type DashboardRole,
} from "@/app/dashboard/components/DashboardNavigation"
import DashboardSidebar from "@/app/dashboard/components/DashboardSidebar"
import type { DashboardUser } from "@/app/dashboard/components/DashboardUserMenu"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLayoutClient({
  children,
  role,
  user,
}: {
  children: React.ReactNode
  role: DashboardRole
  user: DashboardUser
}) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const googleToastShown = useRef(false)

  useEffect(() => {
    if (
      searchParams.get("googleLogin") !== "true" ||
      googleToastShown.current
    ) {
      return
    }

    googleToastShown.current = true
    toast.success("Google login successful!")

    const nextParams = new URLSearchParams(searchParams.toString())
    nextParams.delete("googleLogin")
    const nextQuery = nextParams.toString()

    router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname)
  }, [pathname, router, searchParams])

  return (
    <div className="min-h-svh bg-[#F6F8FC] dark:bg-background">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 lg:block">
        <DashboardSidebar role={role} user={user} />
      </aside>

      <div className="lg:pl-72">
        <DashboardHeader
          title={getDashboardPageTitle(role, pathname)}
          user={user}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-8">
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
