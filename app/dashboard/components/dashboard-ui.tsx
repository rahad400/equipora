"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, type LucideIcon } from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import type { MonthlyStat } from "@/app/Types/dashboard"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export const tableWrapClass =
  "overflow-x-auto rounded-3xl border border-border bg-card shadow-sm"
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

export type StatTone = "blue" | "green" | "navy"

const statToneStyles: Record<
  StatTone,
  { card: string; icon: string; line: string }
> = {
  blue: {
    card: "border-border bg-card",
    icon: "bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]",
    line: "#2563EB",
  },
  green: {
    card: "border-border bg-card",
    icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    line: "#059669",
  },
  navy: {
    card: "border-border bg-card",
    icon: "bg-[#142D4E]/10 text-[#142D4E] dark:bg-white/10 dark:text-white",
    line: "#64748B",
  },
}

// Tiny line made from real monthly numbers. Flat line when everything is 0.
function Sparkline({ values, color }: { values: number[]; color: string }) {
  if (values.length < 2) return null

  const maxValue = Math.max(...values, 1)
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100
      const y = 26 - (value / maxValue) * 22
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-8 w-24 shrink-0"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "blue",
  subtext,
  sparklineValues,
}: {
  label: string
  value: string
  icon: LucideIcon
  tone?: StatTone
  subtext?: string
  sparklineValues?: number[]
}) {
  const styles = statToneStyles[tone]

  return (
    <div className={cn("rounded-3xl border p-5 shadow-sm", styles.card)}>
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl shadow-sm",
            styles.icon
          )}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
        {sparklineValues && (
          <Sparkline values={sparklineValues} color={styles.line} />
        )}
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
        {value}
      </p>
      {subtext && (
        <p className="mt-1 text-xs font-medium text-muted-foreground">
          {subtext}
        </p>
      )}
    </div>
  )
}

// "Welcome back" heading with today's real date on the right.
export function WelcomeHeader({
  name,
  subtitle,
  children,
}: {
  name: string
  subtitle: string
  children?: React.ReactNode
}) {
  const today = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date())
  const firstName = name.trim().split(/\s+/)[0] || "there"

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="border-l-4 border-[#2563EB] pl-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {children}
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm">
          <CalendarDays aria-hidden="true" className="size-4" />
          {today}
        </span>
      </div>
    </div>
  )
}

// Latest rentals with status pills. Data comes from the real rentals API.
export function RecentRentalsList({
  title,
  rentals,
  viewAllHref,
  emptyMessage,
}: {
  title: string
  rentals: BookingData[]
  viewAllHref: string
  emptyMessage: string
}) {
  const latestRentals = [...rentals]
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .slice(0, 4)

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#93C5FD]"
        >
          View all
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {latestRentals.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="mt-4 divide-y divide-border/60">
          {latestRentals.map((rental) => (
            <li
              key={rental._id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {rental.equipmentName || "Equipment rental"}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {formatDate(rental.startDate)} – {formatDate(rental.endDate)}
                  {" · "}
                  {formatMoney(rental.totalAmount || 0)}
                </p>
              </div>
              <StatusBadge value={rental.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

// Photo promo card that links to the real equipment listing page.
export function PromoCard({
  title,
  description,
  imageUrl,
  imageAlt,
  buttonLabel,
  href,
}: {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  buttonLabel: string
  href: string
}) {
  return (
    <section className="relative min-h-56 overflow-hidden rounded-3xl shadow-sm">
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        sizes="(max-width: 1280px) 100vw, 400px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#142D4E]/85 via-[#142D4E]/55 to-transparent" />
      <div className="relative flex min-h-56 flex-col justify-center p-6">
        <h2 className="max-w-56 text-2xl font-bold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-2 max-w-56 text-sm text-white/85">{description}</p>
        <Link
          href={href}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
        >
          {buttonLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  )
}

// Simple CSS bar chart — no chart library needed.
export function MonthlyBarChart({
  title,
  data,
  valueKey,
  barClassName = "bg-[#2563EB]",
}: {
  title: string
  data: MonthlyStat[]
  valueKey: "bookings" | "revenue"
  barClassName?: string
}) {
  const maxValue = Math.max(...data.map((item) => item[valueKey]), 1)

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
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
                    className={cn(
                      "w-full rounded-t-lg transition-all duration-500",
                      barClassName
                    )}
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


// Simple SVG line chart with two real monthly series (bookings + revenue).
// Each series is scaled to its own maximum so both stay readable.
export function MonthlyLineChart({
  title,
  data,
}: {
  title: string
  data: MonthlyStat[]
}) {
  const width = 640
  const height = 220
  const padding = 24

  function buildPoints(valueKey: "bookings" | "revenue") {
    const maxValue = Math.max(...data.map((item) => item[valueKey]), 1)

    return data.map((item, index) => {
      const x =
        data.length === 1
          ? width / 2
          : padding + (index / (data.length - 1)) * (width - padding * 2)
      const y =
        height - padding - (item[valueKey] / maxValue) * (height - padding * 2)
      return { x, y, item }
    })
  }

  const bookingPoints = buildPoints("bookings")
  const revenuePoints = buildPoints("revenue")
  const toPointString = (points: { x: number; y: number }[]) =>
    points.map((point) => `${point.x},${point.y}`).join(" ")

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#2563EB]" />
            Bookings
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-slate-400" />
            Revenue
          </span>
          <span className="rounded-full bg-muted px-3 py-1">
            Last {data.length || 6} months
          </span>
        </div>
      </div>

      {data.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          No monthly data yet. Bookings will appear here.
        </p>
      ) : (
        <>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`${title}: bookings and revenue by month`}
            className="mt-4 h-56 w-full"
          >
            {[0.25, 0.5, 0.75, 1].map((fraction) => (
              <line
                key={fraction}
                x1={padding}
                x2={width - padding}
                y1={height - padding - fraction * (height - padding * 2)}
                y2={height - padding - fraction * (height - padding * 2)}
                className="stroke-border"
                strokeDasharray="4 4"
              />
            ))}
            <polyline
              points={toPointString(revenuePoints)}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={toPointString(bookingPoints)}
              fill="none"
              stroke="#2563EB"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {bookingPoints.map((point) => (
              <circle
                key={`bookings-${point.item.month}`}
                cx={point.x}
                cy={point.y}
                r="4"
                fill="#2563EB"
              >
                <title>{`${point.item.label}: ${point.item.bookings} bookings`}</title>
              </circle>
            ))}
            {revenuePoints.map((point) => (
              <circle
                key={`revenue-${point.item.month}`}
                cx={point.x}
                cy={point.y}
                r="4"
                fill="#94A3B8"
              >
                <title>{`${point.item.label}: ${formatMoney(point.item.revenue)} revenue`}</title>
              </circle>
            ))}
          </svg>
          <div className="flex justify-between px-1 text-xs text-muted-foreground">
            {data.map((item) => (
              <span key={item.month}>{item.label}</span>
            ))}
          </div>
        </>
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
