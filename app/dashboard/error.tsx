"use client"

import Link from "next/link"
import { useEffect } from "react"
import { AlertTriangle, LayoutDashboard, RotateCcw } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DashboardErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function DashboardError({ error, reset }: DashboardErrorProps) {
  useEffect(() => {
    console.error("Dashboard error:", error)
  }, [error])

  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle aria-hidden="true" className="size-7" />
        </span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
          500 — Dashboard Error
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We could not load this dashboard page. Please try again.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            type="button"
            onClick={reset}
            className="h-10 gap-2 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Try Again
          </Button>
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-10 gap-2 rounded-xl px-5"
            )}
          >
            <LayoutDashboard aria-hidden="true" className="size-4" />
            My Dashboard
          </Link>
        </div>
      </div>
    </main>
  )
}
