"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Bell, Menu, Search } from "lucide-react"

import DashboardUserMenu, {
  type DashboardUser,
} from "@/app/dashboard/components/DashboardUserMenu"
import { getAdminAnalytics } from "@/app/lib/actions/dashboard"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import { Button } from "@/components/ui/button"

type DashboardHeaderProps = {
  title: string
  user: DashboardUser
  onOpenMobileSidebar: () => void
}

export default function DashboardHeader({
  title,
  user,
  onOpenMobileSidebar,
}: DashboardHeaderProps) {
  const router = useRouter()
  const [searchText, setSearchText] = useState("")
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

  // The All Equipment page reads the "search" query param, so send it there.
  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = searchText.trim()

    if (query) {
      router.push(`/all-equipment?search=${encodeURIComponent(query)}`)
    } else {
      router.push("/all-equipment")
    }
  }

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

      <h1 className="hidden shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-[#0B1F3A] xl:flex dark:text-white">
        <span
          aria-hidden="true"
          className="h-5 w-1 rounded-full bg-[#FF8A00]"
        />
        {title}
      </h1>

      <form
        onSubmit={handleSearch}
        role="search"
        className="relative min-w-0 flex-1 sm:max-w-md"
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search equipment..."
          aria-label="Search equipment"
          className="h-11 w-full rounded-full border border-border bg-muted/60 pr-4 pl-11 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#FF8A00] focus:bg-white focus:ring-2 focus:ring-[#FF8A00]/25 dark:focus:bg-background"
        />
      </form>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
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
            className="relative flex size-10 items-center justify-center rounded-full text-[#142D4E] transition-colors hover:bg-[#142D4E]/5 dark:text-white dark:hover:bg-white/10"
          >
            <Bell aria-hidden="true" className="size-5" />
            {pendingApprovals > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF8A00] px-1 text-[11px] font-bold text-[#0B1F3A]">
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
