"use client"

import type { LucideIcon } from "lucide-react"

import type { MonthlyStat } from "@/app/Types/dashboard"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-border bg-card shadow-sm"
export const tableClass = "w-full min-w-[720px] text-left text-sm"
export const tableHeadClass =
  "border-b border-border bg-muted/40 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
export const tableCellClass = "px-4 py-3 align-middle"

export function formatMoney(amount: number) {
  const safeAmount = Number.isFinite(amount) ? amount : 0
  return `$${new Intl.NumberFormat("en-US").format(safeAmount)}`
}

export function formatDate(value?: string) {
  if (!value) return "—"

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export function StatusBadge({ value }: { value?: string }) {
  const status = (value || "pending").toLowerCase()

  const styles: Record<string, string> = {
    paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    approved:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    completed:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    confirmed:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    pending:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    rejected:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    cancelled:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  }

  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize",
        styles[status] || "border-border bg-muted text-muted-foreground"
      )}
    >
      {status}
    </span>
  )
}

export function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: LucideIcon
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <span className="flex size-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <p className="mt-4 text-2xl font-bold text-foreground">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

// Simple CSS bar chart — no chart library needed.
export function MonthlyBarChart({
  title,
  data,
  valueKey,
}: {
  title: string
  data: MonthlyStat[]
  valueKey: "bookings" | "revenue"
}) {
  const maxValue = Math.max(...data.map((item) => item[valueKey]), 1)

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-base font-semibold text-foreground">{title}</h2>

      {data.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          No monthly data yet. Completed rentals will appear here.
        </p>
      ) : (
        <div className="mt-6 flex h-48 items-end gap-2 sm:gap-3">
          {data.map((item) => {
            const value = item[valueKey]
            const height = Math.max((value / maxValue) * 100, value > 0 ? 4 : 1)

            return (
              <div
                key={item.month}
                className="flex min-w-0 flex-1 flex-col items-center gap-2"
              >
                <span className="text-xs font-semibold text-foreground">
                  {valueKey === "revenue" ? formatMoney(value) : value}
                </span>
                <div className="flex h-32 w-full items-end rounded-lg bg-muted/50">
                  <div
                    className="w-full rounded-lg bg-[#2563EB] transition-all duration-500"
                    style={{ height: `${height}%` }}
                    title={`${item.label}: ${value}`}
                  />
                </div>
                <span className="w-full truncate text-center text-xs text-muted-foreground">
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export function DashboardLoading() {
  return (
    <div className="space-y-4" aria-label="Loading">
      <Skeleton className="h-28 w-full rounded-2xl" />
      <Skeleton className="h-64 w-full rounded-2xl" />
    </div>
  )
}

export function DashboardError({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) {
  return (
    <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
      <p className="text-sm font-medium text-destructive">{message}</p>
      <Button
        type="button"
        variant="outline"
        onClick={onRetry}
        className="mt-4 rounded-xl"
      >
        Try again
      </Button>
    </div>
  )
}

export function DashboardEmpty({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  )
}
