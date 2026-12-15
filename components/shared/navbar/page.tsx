"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ChevronDown, LayoutDashboard, LogOut, Menu, Search, X } from "lucide-react"

import Logo from "@/components/shared/Logo"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import UserAvatar from "@/components/shared/UserAvatar"
import { cn } from "@/lib/utils"
import { signOut, useSession } from "@/app/lib/client-auth"
import { toast } from "sonner"

type NavbarUser = {
  name: string
  image?: string
  email?: string
}

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/all-equipment" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
]

const desktopActionClass =
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"

function NavbarSkeleton() {
  return (
    <div
      className="flex items-center gap-3"
      aria-label="Loading account information"
      role="status"
    >
      <span className="h-9 w-24 animate-pulse rounded-lg bg-muted" />
      <span className="size-9 animate-pulse rounded-full bg-muted" />
    </div>
  )
}

export default function Navbar() {
  const { data: session, isPending } = useSession()

  const pathname = usePathname()
  const router = useRouter()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchText, setSearchText] = useState("")
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const profileRef = useRef<HTMLDivElement>(null)

  const isLoggedIn = !!session?.user

  const user: NavbarUser = {
    name: session?.user?.name || "User",
    image: session?.user?.image ?? undefined,
    email: session?.user?.email ?? undefined,
  }

  // Close profile menu when clicking outside or pressing Escape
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
        setIsMenuOpen(false)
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

  async function handleSignOut() {
    try {
      await signOut()

      closeMenu()
      closeProfile()

      toast.success("Logged out successfully. See you soon!")
      router.push("/")
      router.refresh()
    } catch {
      toast.error("Could not log out. Please try again.")
    }
  }

  // The All Equipment page reads the "search" query param, so send it there.
  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = searchText.trim()
    closeMenu()
    router.push(
      query ? `/all-equipment?search=${encodeURIComponent(query)}` : "/all-equipment"
    )
  }

  const searchForm = (className: string) => (
    <form onSubmit={handleSearch} role="search" className={className}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search equipment..."
        aria-label="Search equipment"
        className="h-10 w-full rounded-full border border-border bg-muted/60 pr-4 pl-10 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#2563EB] focus:bg-background focus:ring-2 focus:ring-[#2563EB]/25"
      />
    </form>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Equipora home"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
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

        {searchForm("relative hidden min-w-0 flex-1 xl:block xl:max-w-xs")}

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />

            {isPending ? (
              <NavbarSkeleton />
            ) : isLoggedIn ? (
              <Link href="/dashboard" className={desktopActionClass}>
                <LayoutDashboard aria-hidden="true" className="size-4" />
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className={desktopActionClass}>
                  Login
                </Link>

                <Link
                  href="/signup"
                  className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Desktop Profile Dropdown */}
          {isPending ? (
            <div className="hidden lg:block">
              <span
                className="block size-9 animate-pulse rounded-full bg-muted"
                aria-hidden="true"
              />
            </div>
          ) : isLoggedIn ? (
            <div ref={profileRef} className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                aria-haspopup="menu"
                aria-expanded={isProfileOpen}
                aria-controls="profile-menu"
                className="flex items-center gap-2 rounded-xl px-1.5 py-1.5 transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <UserAvatar name={user.name} image={user.image} />

                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 text-muted-foreground transition-transform duration-200",
                    isProfileOpen && "rotate-180"
                  )}
                />
              </button>

              {/* Profile Dropdown Menu */}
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
                {/* Dynamic User Information */}
                <div className="flex items-center gap-3 rounded-xl p-3">
                  <UserAvatar name={user.name} image={user.image} size="lg" />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {user.name}
                    </p>

                    {user.email && (
                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="my-2 h-px bg-border" />

                {/* Sign Out */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors duration-200 hover:bg-destructive/10 hover:text-destructive"
                >
                  <LogOut aria-hidden="true" className="size-4" />
                  Sign Out
                </button>
              </div>
            </div>
          ) : null}

          {/* Mobile & Tablet Menu Button */}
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

      {/* Search row for mobile & tablet, where the bar has no room */}
      <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8 xl:hidden">
        {searchForm("relative w-full")}
      </div>

      {/* Mobile & Tablet Navigation */}
      <div
        id="mobile-menu"
        inert={!isMenuOpen}
        className={cn(
          "overflow-hidden bg-background transition-all duration-300 ease-out lg:hidden",
          isMenuOpen ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border px-4 pt-2 pb-6 sm:px-6"
        >
          {/* Navigation Links */}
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

          {/* Mobile & Tablet Actions */}
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <ThemeToggle />

            {isPending ? (
              <div
                className="flex flex-col gap-3"
                role="status"
                aria-label="Loading account information"
              >
                <div className="h-10 w-full animate-pulse rounded-lg bg-muted" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-muted" />
              </div>
            ) : isLoggedIn ? (
              <>
                <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <UserAvatar name={user.name} image={user.image} />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {user.name}
                    </p>

                    {user.email && (
                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center justify-center gap-2 rounded-lg bg-destructive/10 px-4 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/20"
                >
                  <LogOut aria-hidden="true" className="size-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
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
