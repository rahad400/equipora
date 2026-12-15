"use client"

import { Menu } from "lucide-react"

import DashboardUserMenu, {
  type DashboardUser,
} from "@/app/dashboard/components/DashboardUserMenu"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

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
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center gap-3 border-b border-border/60 bg-background/95 px-4 shadow-sm backdrop-blur-xl sm:h-[72px] sm:px-6 lg:px-8">
      {/* Mobile Sidebar Button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onOpenMobileSidebar}
        aria-label="Open dashboard menu"
        className="shrink-0 rounded-xl lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </Button>

      {/* Page Title */}
      <h1 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
        {title}
      </h1>

      {/* Header Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <ThemeToggle />

        <Separator
          orientation="vertical"
          className="hidden h-7 mt-2 self-center sm:block"
        />

        <DashboardUserMenu user={user} />
      </div>
    </header>
  )
}
