"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react"

import logo from "@/app/images/logo.svg"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import { cn } from "@/lib/utils"

type NavbarUser = {
  name: string
  image?: string
}

type NavbarProps = {
  // Static preview data only. Replace this with real session data later.
  user?: NavbarUser
}

const placeholderUser: NavbarUser = {
  name: "Equipora User",
}

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/equipment" },
  { label: "Categories", href: "/categories" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
]

const desktopActionClass =
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ""
  const second = parts[1]?.[0] ?? ""

  return (first + second).toUpperCase()
}

function UserAvatar({
  user,
  large = false,
}: {
  user: NavbarUser
  large?: boolean
}) {
  const sizeClass = large ? "size-11 text-sm" : "size-9 text-xs"

  if (user.image) {
    return (
      <Image
        src={user.image}
        alt={user.name}
        width={large ? 44 : 36}
        height={large ? 44 : 36}
        unoptimized
        className={cn(
          "shrink-0 rounded-full object-cover ring-2 ring-[#2563EB]/20",
          sizeClass
        )}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-[#142D4E] font-semibold text-white ring-2 ring-[#2563EB]/20",
        sizeClass
      )}
    >
      {getInitials(user.name)}
    </span>
  )
}

export default function Navbar({ user = placeholderUser }: NavbarProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  // Close the profile menu when clicking outside or pressing Escape.
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  function closeProfile() {
    setIsProfileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Equipora home"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:rounded-lg dark:bg-white dark:px-2 dark:py-1.5"
        >
          <Image
            src={logo}
            alt="Equipora"
            priority
            className="h-auto w-[130px] sm:w-[160px] lg:w-[190px]"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1.5 lg:flex"
        >
          {navigationLinks.map((link) => {
            const isActive = pathname === link.href

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 lg:px-3 lg:text-sm",
                  isActive
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-[#2563EB]"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 -bottom-px h-0.5 rounded-full bg-[#2563EB]"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <span aria-hidden="true" className="h-6 w-px bg-border" />

            <Link href="/dashboard" className={desktopActionClass}>
              <LayoutDashboard aria-hidden="true" className="size-4" />
              Dashboard
            </Link>
          </div>

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              aria-haspopup="menu"
              aria-expanded={isProfileOpen}
              aria-controls="profile-menu"
              className="flex items-center gap-2 rounded-xl px-1.5 py-1.5 transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <UserAvatar user={user} />
              <span className="hidden max-w-28 truncate text-sm font-semibold text-foreground xl:inline">
                {user.name}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 text-muted-foreground transition-transform duration-200",
                  isProfileOpen && "rotate-180"
                )}
              />
            </button>

            <div
              id="profile-menu"
              role="menu"
              aria-label="Profile menu"
              aria-hidden={!isProfileOpen}
              inert={!isProfileOpen}
              className={cn(
                "absolute top-full right-0 z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] origin-top-right rounded-2xl border border-border bg-card p-2 shadow-xl transition-all duration-200 ease-out",
                isProfileOpen
                  ? "visible translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none invisible -translate-y-1 scale-95 opacity-0"
              )}
            >
              

              {/* Connect your own sign-out logic here when ready. */}
              <button
                type="button"
                role="menuitem"
                onClick={closeProfile}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors duration-200 hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut aria-hidden="true" className="size-4" />
                Sign Out
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] lg:hidden"
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!isMenuOpen}
        className={cn(
          "overflow-hidden bg-background transition-all duration-300 ease-out lg:hidden",
          isMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border px-4 pt-2 pb-6 sm:px-6"
        >
          <ul className="flex flex-col gap-1">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.href

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "border-l-2 border-[#2563EB] bg-accent pl-[10px] font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-[#2563EB]"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <ThemeToggle />

            <Link
              href="/dashboard"
              onClick={closeMenu}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB]"
            >
              <LayoutDashboard aria-hidden="true" className="size-4" />
              Dashboard
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
