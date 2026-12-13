"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShieldCheck } from "lucide-react"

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

export default function DashboardSidebar({
  role,
  user,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname()
  const navigationItems = dashboardNavigation[role]

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-border/60 px-5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#142D4E] shadow-sm">
          <ShieldCheck aria-hidden="true" className="size-5 text-white" />
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-1">
          <Image
            src={logo}
            alt="Equipora"
            className="h-auto w-[125px] object-contain dark:rounded-md dark:bg-white dark:px-2 dark:py-1"
          />

          <p className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
            Dashboard
          </p>
        </div>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex-1 overflow-y-auto px-4 py-6"
      >
        <p className="mb-2 px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Menu
        </p>
        <ul className="flex flex-col gap-1">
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
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "bg-[#2563EB]/10 text-[#2563EB]"
                      : "text-muted-foreground hover:bg-muted hover:text-[#2563EB]"
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-border px-6 py-5">
        <DashboardUserMenu user={user} compact />
      </div>
    </div>
  )
}
