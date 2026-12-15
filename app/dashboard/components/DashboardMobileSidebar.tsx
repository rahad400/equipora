"use client"

import DashboardSidebar from "@/app/dashboard/components/DashboardSidebar"
import type { DashboardUser } from "@/app/dashboard/components/DashboardUserMenu"
import type { DashboardRole } from "@/app/dashboard/components/DashboardNavigation"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"

type DashboardMobileSidebarProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  role: DashboardRole
  user: DashboardUser
}

export default function DashboardMobileSidebar({
  open,
  onOpenChange,
  role,
  user,
}: DashboardMobileSidebarProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-72 max-w-[85vw] border-r-0 bg-card p-0 text-foreground sm:max-w-sm [&_[data-slot=sheet-close]]:text-muted-foreground [&_[data-slot=sheet-close]]:hover:bg-muted [&_[data-slot=sheet-close]]:hover:text-foreground"
      >
        <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
        <DashboardSidebar
          role={role}
          user={user}
          onNavigate={() => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  )
}
