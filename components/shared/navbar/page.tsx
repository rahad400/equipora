"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react"

import logo from "@/app/images/logo.svg"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import { cn } from "@/lib/utils"

type NavbarProps = {
  // Real authentication state should be passed in by a parent that owns the session.
  // Until auth is connected, the default is the logged-out view.
  isLoggedIn?: boolean
  onLogout?: () => void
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

const primaryButtonClass =
  "inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-[#2563EB] hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"

export default function Navbar({ isLoggedIn = false, onLogout }: NavbarProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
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
            className="h-auto w-[140px] sm:w-[170px] lg:w-[190px]"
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

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <span aria-hidden="true" className="h-6 w-px bg-border" />

          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className={desktopActionClass}>
                <LayoutDashboard aria-hidden="true" className="size-4" />
                Dashboard
              </Link>
              <Link href="/profile" className={desktopActionClass}>
                <UserRound aria-hidden="true" className="size-4" />
                Profile
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className={desktopActionClass}
              >
                <LogOut aria-hidden="true" className="size-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={desktopActionClass}>
                Login
              </Link>
              <Link href="/get-started" className={primaryButtonClass}>
                Get Started
              </Link>
            </>
          )}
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

            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB]"
                >
                  <LayoutDashboard aria-hidden="true" className="size-4" />
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB]"
                >
                  <UserRound aria-hidden="true" className="size-4" />
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    onLogout?.()
                    closeMenu()
                  }}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB]"
                >
                  <LogOut aria-hidden="true" className="size-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-muted"
                >
                  Login
                </Link>
                <Link
                  href="/get-started"
                  onClick={closeMenu}
                  className={primaryButtonClass}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
