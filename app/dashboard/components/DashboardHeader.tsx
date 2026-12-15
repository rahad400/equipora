"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Menu, Search } from "lucide-react"

import DashboardUserMenu, {
  type DashboardUser,
} from "@/app/dashboard/components/DashboardUserMenu"
import ThemeToggle from "@/components/shared/theme-toggle/page"
import { Button } from "@/components/ui/button"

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
  const router = useRouter()
  const [searchText, setSearchText] = useState("")

  // The All Equipment page reads the "search" query param, so send it there.
  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = searchText.trim()

    if (query) {
      router.push(`/all-equipment?search=${encodeURIComponent(query)}`)
    } else {
      router.push("/all-equipment")
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center gap-3 border-b border-border/60 bg-card/90 px-4 backdrop-blur-xl sm:h-[72px] sm:px-6 lg:px-8 dark:bg-background/90">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onOpenMobileSidebar}
        aria-label="Open dashboard menu"
        className="shrink-0 rounded-full lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </Button>

      <h1 className="hidden shrink-0 text-base font-semibold tracking-tight text-foreground xl:block">
        {title}
      </h1>

      <form
        onSubmit={handleSearch}
        role="search"
        className="relative min-w-0 flex-1 sm:max-w-md"
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search equipment..."
          aria-label="Search equipment"
          className="h-11 w-full rounded-full border border-border bg-muted/60 pr-4 pl-11 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#2563EB] focus:bg-card dark:focus:bg-background"
        />
      </form>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <DashboardUserMenu user={user} />
      </div>
    </header>
  )
}
