"use client"

import { useRouter } from "next/navigation"
import { ChevronDown, LogOut } from "lucide-react"

import { authClient } from "@/app/lib/client-auth"
import type { DashboardRole } from "@/app/dashboard/components/DashboardNavigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type DashboardUser = {
  name: string
  email?: string | null
  image?: string | null
  role: DashboardRole
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ""
  const second = parts[1]?.[0] ?? ""

  return (first + second).toUpperCase() || "U"
}

export function DashboardUserMenu({
  user,
  compact = false,
  onDark = false,
}: {
  user: DashboardUser
  compact?: boolean
  onDark?: boolean
}) {
  const router = useRouter()
  const displayName = user.name || "User"
  const roleLabel = user.role.charAt(0).toUpperCase() + user.role.slice(1)

  async function handleLogout() {
    await authClient.signOut()
    router.push("/login")
  }

  if (compact) {
    return (
      <div className="flex items-center gap-3 px-1">
        <Avatar size="lg">
          <AvatarImage src={user.image ?? undefined} alt={displayName} />
          <AvatarFallback className="bg-[#142D4E] text-white">
            {getInitials(displayName)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p
            className={
              onDark
                ? "truncate text-sm font-semibold text-white"
                : "truncate text-sm font-semibold text-foreground"
            }
          >
            {displayName}
          </p>
          <p
            className={
              onDark
                ? "text-xs text-white/65"
                : "text-xs text-muted-foreground"
            }
          >
            {roleLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          title="Logout"
          className={
            onDark
              ? "flex size-9 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              : "flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          }
        >
          <LogOut aria-hidden="true" className="size-4" />
        </button>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 rounded-xl px-1.5 py-1.5 transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] data-open:bg-muted">
        <Avatar>
          <AvatarImage src={user.image ?? undefined} alt={displayName} />
          <AvatarFallback className="bg-[#142D4E] text-white">
            {getInitials(displayName)}
          </AvatarFallback>
        </Avatar>

        <span className="hidden text-left sm:block">
          <span className="block max-w-32 truncate text-sm leading-tight font-semibold text-foreground">
            {displayName}
          </span>
          <span className="block text-xs leading-tight text-muted-foreground">
            {roleLabel}
          </span>
        </span>

        <ChevronDown
          aria-hidden="true"
          className="size-4 text-muted-foreground"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60 p-2">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-3 py-2">
            <Avatar size="lg">
              <AvatarImage src={user.image ?? undefined} alt={displayName} />
              <AvatarFallback className="bg-[#142D4E] text-white">
                {getInitials(displayName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {displayName}
              </p>
              {user.email && (
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              )}
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />


        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          className="text-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default DashboardUserMenu
