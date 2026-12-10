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
    <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onOpenMobileSidebar}
        aria-label="Open dashboard menu"
        className="lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </Button>

      <h1 className="min-w-0 flex-1 truncate text-lg font-semibold text-foreground sm:text-xl">
        {title}
      </h1>

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <Separator
          orientation="vertical"
          className="hidden h-6 sm:block"
        />
        <DashboardUserMenu user={user} />
      </div>
    </header>
  )
}
