"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Crown, Store, UserRound } from "lucide-react"

import logo from "@/app/images/logo.svg"
import {
  DashboardUserMenu,
  type DashboardUser,
} from "@/app/dashboard/components/DashboardUserMenu"
import {
  dashboardNavigation,
  type DashboardRole,
} from "@/app/dashboard/components/DashboardNavigation"
import { cn } from "@/lib/utils"

type DashboardSidebarProps = {
  role: DashboardRole
  user: DashboardUser
  onNavigate?: () => void
}

// Small honest description of what each role can do in its panel.
const rolePanelInfo: Record<
  DashboardRole,
  { title: string; description: string; icon: typeof Crown }
> = {
  admin: {
    title: "Admin Panel",
    description: "Manage users, equipment and rentals.",
    icon: Crown,
  },
  owner: {
    title: "Owner Panel",
    description: "Grow your equipment rental business.",
    icon: Store,
  },
  customer: {
    title: "Customer Panel",
    description: "Find and rent the right equipment.",
    icon: UserRound,
  },
}

export default function DashboardSidebar({
  role,
  user,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname()
  const navigationItems = dashboardNavigation[role]
  const panel = rolePanelInfo[role]
  const PanelIcon = panel.icon

  return (
    <div className="flex h-full flex-col border-r border-border bg-card">
      <div className="shrink-0 px-5 pt-6 pb-5">
        <Image
          src={logo}
          alt="Equipora"
          className="h-auto w-[140px] object-contain dark:rounded-md dark:bg-white dark:px-2 dark:py-1"
        />
        <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Equipment Rental
        </p>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex-1 overflow-y-auto px-4 py-2"
      >
        <ul className="flex flex-col gap-1.5">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "bg-[#2563EB] font-semibold text-white shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
                  )}
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="shrink-0 space-y-4 px-4 pb-5">
        <div className="rounded-3xl border border-border bg-muted/50 p-4 text-center">
          <PanelIcon
            aria-hidden="true"
            className="mx-auto size-6 text-[#2563EB] dark:text-[#93C5FD]"
          />
          <p className="mt-2 text-sm font-semibold text-foreground">
            {panel.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {panel.description}
          </p>
        </div>

        <DashboardUserMenu user={user} compact />
      </div>
    </div>
  )
}
