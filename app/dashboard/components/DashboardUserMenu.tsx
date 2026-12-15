"use client"

import { useRouter } from "next/navigation"
import { ChevronDown, LogOut, UserRound } from "lucide-react"

import { authClient } from "@/app/lib/client-auth"
import type { DashboardRole } from "@/app/dashboard/components/DashboardNavigation"
import UserAvatar from "@/components/shared/UserAvatar"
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
        <UserAvatar name={displayName} image={user.image} size="lg" />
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
              onDark ? "text-xs text-white/65" : "text-xs text-muted-foreground"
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
              ? "flex size-9 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-[#FF8A00] hover:text-[#0B1F3A]"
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
      <DropdownMenuTrigger className="flex items-center gap-2 rounded-xl px-1.5 py-1.5 transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A00] data-open:bg-muted">
        <UserAvatar name={displayName} image={user.image} size="sm" />

        <span className="hidden text-left sm:block">
          <span className="block max-w-32 truncate text-sm leading-tight font-semibold text-[#0B1F3A] dark:text-white">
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
            <UserAvatar name={displayName} image={user.image} size="lg" />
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

        <DropdownMenuItem
          onClick={() => router.push(`/dashboard/${user.role}/profile`)}
          className="text-foreground"
        >
          <UserRound aria-hidden="true" className="size-4" />
          My Profile
        </DropdownMenuItem>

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
