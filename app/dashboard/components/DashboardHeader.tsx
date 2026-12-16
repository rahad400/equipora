"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Menu } from "lucide-react"

import DashboardUserMenu, {
  type DashboardUser,
} from "@/app/dashboard/components/DashboardUserMenu"
import { getAdminAnalytics } from "@/app/lib/actions/dashboard"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import { Button } from "@/components/ui/button"

type DashboardHeaderProps = {
  user: DashboardUser
  onOpenMobileSidebar: () => void
}

// Page title and short description shown on the right side of the top bar.
function getPageHeading(pathname: string) {
  if (pathname.endsWith("/equipment/new"))
    return {
      title: "Add New Equipment",
      description: "Add your equipment details and make it available for rental.",
    }
  if (pathname.includes("/my-equipment/") && pathname.endsWith("/edit"))
    return { title: "Edit Equipment", description: "Update your equipment details." }
  if (pathname.includes("/my-equipment/"))
    return { title: "Equipment Details", description: "View your equipment information." }
  if (pathname.endsWith("/my-equipment"))
    return { title: "My Equipment", description: "Manage your listed equipment." }
  if (pathname.endsWith("/admin/users"))
    return { title: "All Users", description: "Manage users and their roles." }
  if (pathname.endsWith("/admin/equipment"))
    return { title: "All Equipment", description: "Review and manage equipment listings." }
  if (pathname.endsWith("/admin/rentals"))
    return { title: "All Rentals", description: "Monitor all rental bookings." }
  if (pathname.endsWith("/admin/analytics"))
    return { title: "Analytics", description: "Platform performance at a glance." }
  if (pathname.endsWith("/customer/rentals"))
    return { title: "My Rentals", description: "Your bookings and payment status." }
  if (pathname.endsWith("/customer/favorites"))
    return { title: "My Favorites", description: "Equipment you saved for later." }
  if (pathname.endsWith("/owner/rentals"))
    return {
      title: "My Equipment Rental",
      description: "Customers who rented your equipment.",
    }
  if (pathname.endsWith("/profile"))
    return { title: "My Profile", description: "Manage your account information." }
  return { title: "Dashboard", description: "Welcome to your dashboard." }
}

export default function DashboardHeader({
  user,
  onOpenMobileSidebar,
}: DashboardHeaderProps) {
  const pathname = usePathname()
  // Null until the real count loads. The bell only appears for admins and
  // only with a real number — never a made-up badge.
  const [pendingApprovals, setPendingApprovals] = useState<number | null>(null)

  useEffect(() => {
    if (user.role !== "admin") {
      return
    }

    let isCancelled = false

    async function loadPendingApprovals() {
      try {
        const analytics = await getAdminAnalytics()

        if (!isCancelled) {
          setPendingApprovals(analytics.pendingApprovals)
        }
      } catch {
        // If the count cannot load, the bell simply stays hidden.
      }
    }

    loadPendingApprovals()

    return () => {
      isCancelled = true
    }
  }, [user.role])

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center gap-3 border-b border-border/60 bg-white/90 px-4 backdrop-blur-xl sm:h-[72px] sm:px-6 lg:px-8 dark:bg-background/90">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onOpenMobileSidebar}
        aria-label="Open dashboard menu"
        className="shrink-0 rounded-full lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </Button>

      <div className="ml-auto min-w-0 text-right">
        <h1 className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
          {getPageHeading(pathname).title}
        </h1>
        <p className="hidden truncate text-xs text-muted-foreground md:block">
          {getPageHeading(pathname).description}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {pendingApprovals !== null && (
          <Link
            href="/dashboard/admin/equipment?status=pending"
            aria-label={
              pendingApprovals > 0
                ? `${pendingApprovals} equipment listing${
                    pendingApprovals === 1 ? "" : "s"
                  } waiting for approval`
                : "No equipment waiting for approval"
            }
            title="Pending equipment approvals"
            className="relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
          >
            <Bell aria-hidden="true" className="size-5" />
            {pendingApprovals > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1 text-[11px] font-bold text-white">
                {pendingApprovals > 99 ? "99+" : pendingApprovals}
              </span>
            )}
          </Link>
        )}
        <ThemeToggle />
        <DashboardUserMenu user={user} />
      </div>
    </header>
  )
}
