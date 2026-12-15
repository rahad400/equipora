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
  isDashboardNavItemActive,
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
    <div className="flex h-full flex-col border-r border-white/10 bg-gradient-to-b from-[#0B1F3A] to-[#142D4E] text-white">
      <div className="shrink-0 px-5 pt-6 pb-5">
        {/* The logo artwork has dark text, so it sits on a white card to
            stay readable on the navy sidebar in both themes. */}
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="Equipora home"
          className="inline-flex rounded-2xl bg-white px-3 py-2 shadow-sm"
        >
          <Image
            src={logo}
            alt="Equipora"
            className="h-auto w-[132px] object-contain"
          />
        </Link>
        <p className="mt-3 flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-white/60 uppercase">
          <span aria-hidden="true" className="h-px w-5 bg-[#FF8A00]" />
          Equipment Rental
        </p>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex-1 overflow-y-auto px-4 py-2"
      >
        <p className="px-4 pb-2 text-[11px] font-semibold tracking-[0.14em] text-white/40 uppercase">
          Menu
        </p>
        <ul className="flex flex-col gap-1.5">
          {navigationItems.map((item) => {
            const isActive = isDashboardNavItemActive(role, item.href, pathname)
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
                      ? "bg-[#FF8A00] font-semibold text-[#0B1F3A] shadow-sm"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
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
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-[#FF8A00]/15">
            <PanelIcon aria-hidden="true" className="size-6 text-[#FF8A00]" />
          </span>
          <p className="mt-2 text-sm font-semibold text-white">{panel.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-white/60">
            {panel.description}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 px-3 py-3">
          <DashboardUserMenu user={user} compact onDark />
        </div>
      </div>
    </div>
  )
}
