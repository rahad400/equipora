"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Inbox,
  Search,
  X,
  type LucideIcon,
} from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import type { MonthlyStat } from "@/app/Types/dashboard"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// Dashboard palette (dashboard pages only):
//   Primary navy   #0B1F3A
//   Secondary navy #142D4E
//   Accent orange  #FF8A00 (fills; #E67A00 for small orange text on white)

export const tableWrapClass =
  "overflow-x-auto rounded-3xl border border-border bg-card shadow-sm"
export const tableClass = "w-full min-w-[720px] text-left text-sm"
export const tableHeadClass =
  "border-b border-border bg-[#0B1F3A]/[0.04] text-xs font-semibold tracking-wide text-muted-foreground uppercase dark:bg-white/5"
export const tableCellClass = "px-4 py-3 align-middle"
export const tableRowClass =
  "border-b border-border/60 transition-colors last:border-0 hover:bg-[#FF8A00]/[0.04]"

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
      "border-[#142D4E]/30 bg-[#142D4E]/10 text-[#142D4E] dark:border-white/30 dark:bg-white/10 dark:text-white",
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

// Page heading for dashboard list pages: orange accent bar, navy title,
// optional description and action buttons on the right.
export function DashboardPageHeader({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="border-l-4 border-[#FF8A00] pl-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl dark:text-white">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {children && (
        <div className="flex flex-wrap items-center gap-3">{children}</div>
      )}
    </div>
  )
}

// White card bar with a search box. Put filter <select> elements as
// children and they sit next to the search box.
export function SearchFilterBar({
  searchValue,
  onSearchChange,
  placeholder = "Search...",
  children,
}: {
  searchValue: string
  onSearchChange: (value: string) => void
  placeholder?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
      <div className="relative min-w-0 flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="h-11 w-full rounded-full border border-border bg-muted/60 pr-4 pl-11 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#FF8A00] focus:bg-card focus:ring-2 focus:ring-[#FF8A00]/25 dark:focus:bg-background"
        />
      </div>

      {children && (
        <div className="flex flex-wrap items-center gap-3">{children}</div>
      )}
    </div>
  )
}

export type StatTone = "blue" | "green" | "navy" | "orange"

const statToneStyles: Record<
  StatTone,
  { icon: string; lineClass: string; accent: string }
> = {
  blue: {
    icon: "bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]",
    lineClass: "stroke-[#2563EB] dark:stroke-[#93C5FD]",
    accent: "bg-[#2563EB]",
  },
  green: {
    icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    lineClass: "stroke-emerald-600 dark:stroke-emerald-300",
    accent: "bg-emerald-500",
  },
  navy: {
    icon: "bg-[#142D4E]/10 text-[#142D4E] dark:bg-white/10 dark:text-white",
    lineClass: "stroke-[#142D4E] dark:stroke-[#7FB0E6]",
    accent: "bg-[#142D4E] dark:bg-[#7FB0E6]",
  },
  orange: {
    icon: "bg-[#FF8A00]/15 text-[#E67A00] dark:text-[#FF8A00]",
    lineClass: "stroke-[#FF8A00]",
    accent: "bg-[#FF8A00]",
  },
}

// Tiny line made from real monthly numbers. Flat line when everything is 0.
function Sparkline({
  values,
  lineClass,
}: {
  values: number[]
  lineClass: string
}) {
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
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={lineClass}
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
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm">
      <span
        aria-hidden="true"
        className={cn("absolute inset-y-0 left-0 w-1", styles.accent)}
      />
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
          <Sparkline values={sparklineValues} lineClass={styles.lineClass} />
        )}
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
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
      <div className="border-l-4 border-[#FF8A00] pl-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl dark:text-white">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {children}
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm">
          <CalendarDays
            aria-hidden="true"
            className="size-4 text-[#E67A00] dark:text-[#FF8A00]"
          />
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
        <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
          {title}
        </h2>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#E67A00] hover:underline dark:text-[#FF8A00]"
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
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/90 via-[#142D4E]/60 to-transparent" />
      <div className="relative flex min-h-56 flex-col justify-center p-6">
        <h2 className="max-w-56 text-2xl font-bold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-2 max-w-56 text-sm text-white/85">{description}</p>
        <Link
          href={href}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#FF8A00] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FF9A26]"
        >
          {buttonLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  )
}

// Simple CSS bar chart — no chart library needed. Orange by default;
// pass barClassName for navy/blue bars.
export function MonthlyBarChart({
  title,
  data,
  valueKey,
  barClassName = "bg-[#FF8A00]",
}: {
  title: string
  data: MonthlyStat[]
  valueKey: "bookings" | "revenue"
  barClassName?: string
}) {
  const maxValue = Math.max(...data.map((item) => item[valueKey]), 1)

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
        {title}
      </h2>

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
                <div className="flex h-32 w-full items-end rounded-lg bg-[#142D4E]/[0.06] dark:bg-white/5">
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

// Simple SVG line chart with two real monthly series: bookings in
// navy/blue and revenue in orange. Each series is scaled to its own
// maximum so both stay readable.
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
        <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
          {title}
        </h2>
        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#142D4E] dark:bg-[#7FB0E6]" />
            Bookings
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#FF8A00]" />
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
              stroke="#FF8A00"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={toPointString(bookingPoints)}
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-[#142D4E] dark:stroke-[#7FB0E6]"
            />
            {bookingPoints.map((point) => (
              <circle
                key={`bookings-${point.item.month}`}
                cx={point.x}
                cy={point.y}
                r="4"
                className="fill-[#142D4E] dark:fill-[#7FB0E6]"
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
                fill="#FF8A00"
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

export type DonutChartItem = {
  label: string
  value: number
  color?: string
}

// Colors used when a donut/bar item does not bring its own color.
const chartColors = [
  "#2F5DA3",
  "#FF8A00",
  "#059669",
  "#2563EB",
  "#F59E0B",
  "#E11D48",
  "#64748B",
  "#7C3AED",
]

// Simple SVG donut chart from real counts. Safe when every value is 0:
// it shows a plain gray ring and the empty message instead of NaN.
export function DonutChart({
  title,
  data,
  emptyMessage = "No data yet.",
  centerLabel = "Total",
}: {
  title: string
  data: DonutChartItem[]
  emptyMessage?: string
  centerLabel?: string
}) {
  const total = data.reduce((sum, item) => sum + Math.max(item.value, 0), 0)
  const radius = 70
  const circumference = 2 * Math.PI * radius

  // Work out where each colored segment starts on the ring.
  const segments = []
  let usedLength = 0

  for (let index = 0; index < data.length; index++) {
    const item = data[index]
    const value = Math.max(item.value, 0)
    const length = total > 0 ? (value / total) * circumference : 0

    segments.push({
      ...item,
      value,
      color: item.color || chartColors[index % chartColors.length],
      dashArray: `${length} ${circumference - length}`,
      dashOffset: -usedLength,
      percent: total > 0 ? Math.round((value / total) * 100) : 0,
    })
    usedLength += length
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
        {title}
      </h2>

      {total === 0 ? (
        <div className="mt-4 flex flex-col items-center gap-3 py-4 text-center">
          <svg viewBox="0 0 180 180" aria-hidden="true" className="size-36">
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              strokeWidth="22"
              className="stroke-muted"
            />
            <text
              x="90"
              y="88"
              textAnchor="middle"
              className="fill-foreground text-2xl font-bold"
            >
              0
            </text>
            <text
              x="90"
              y="108"
              textAnchor="middle"
              className="fill-muted-foreground text-xs"
            >
              {centerLabel}
            </text>
          </svg>
          <p className="text-sm text-muted-foreground">{emptyMessage}</p>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-6">
          <svg
            viewBox="0 0 180 180"
            role="img"
            aria-label={`${title}: ${segments
              .map((segment) => `${segment.label} ${segment.value}`)
              .join(", ")}`}
            className="size-44 shrink-0"
          >
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              strokeWidth="22"
              className="stroke-muted"
            />
            {segments
              .filter((segment) => segment.value > 0)
              .map((segment) => (
                <circle
                  key={segment.label}
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth="22"
                  strokeDasharray={segment.dashArray}
                  strokeDashoffset={segment.dashOffset}
                  transform="rotate(-90 90 90)"
                >
                  <title>{`${segment.label}: ${segment.value} (${segment.percent}%)`}</title>
                </circle>
              ))}
            <text
              x="90"
              y="88"
              textAnchor="middle"
              className="fill-foreground text-2xl font-bold"
            >
              {total}
            </text>
            <text
              x="90"
              y="108"
              textAnchor="middle"
              className="fill-muted-foreground text-xs"
            >
              {centerLabel}
            </text>
          </svg>

          <ul className="min-w-44 flex-1 space-y-2.5">
            {segments.map((segment) => (
              <li
                key={segment.label}
                className="flex items-center gap-2.5 text-sm"
              >
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                <span className="min-w-0 flex-1 truncate font-medium text-foreground capitalize">
                  {segment.label}
                </span>
                <span className="font-semibold text-foreground">
                  {segment.value}
                </span>
                <span className="w-10 text-right text-xs text-muted-foreground">
                  {segment.percent}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

// Horizontal bars for grouped counts, for example equipment per category.
// Bars alternate orange and navy. Safe when every value is 0.
export function HorizontalBarList({
  title,
  data,
  emptyMessage = "No data yet.",
}: {
  title: string
  data: DonutChartItem[]
  emptyMessage?: string
}) {
  const total = data.reduce((sum, item) => sum + Math.max(item.value, 0), 0)
  const maxValue = Math.max(...data.map((item) => item.value), 1)
  const barClasses = [
    "bg-[#FF8A00]",
    "bg-[#142D4E] dark:bg-[#3B6EA5]",
    "bg-[#2563EB]",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-rose-500",
    "bg-slate-400",
    "bg-violet-500",
  ]

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
        {title}
      </h2>

      {data.length === 0 || total === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="mt-5 space-y-4">
          {data.map((item, index) => {
            const value = Math.max(item.value, 0)
            const width = Math.max((value / maxValue) * 100, value > 0 ? 3 : 0)
            const percent = Math.round((value / total) * 100)

            return (
              <li key={item.label}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate font-medium text-foreground">
                    {item.label}
                  </span>
                  <span className="shrink-0 font-semibold text-foreground">
                    {value}
                    <span className="ml-1.5 text-xs font-medium text-muted-foreground">
                      {percent}%
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#142D4E]/[0.08] dark:bg-white/10">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      barClasses[index % barClasses.length]
                    )}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

// Small shared modal shell: navy overlay, white card, Escape to close,
// click outside to close.
function ModalShell({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[90svh] w-full max-w-md overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}

// Simple confirm modal for actions like delete or reject.
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isConfirming = false,
  destructive = false,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  isConfirming?: boolean
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <ModalShell open={open} title={title} onClose={onCancel}>
      <h2 className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isConfirming}
          className="h-10 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isConfirming}
          className={cn(
            "h-10 rounded-full px-5 text-sm font-semibold shadow-sm transition-colors disabled:opacity-50",
            destructive
              ? "bg-destructive text-white hover:bg-destructive/90"
              : "bg-[#FF8A00] text-[#0B1F3A] hover:bg-[#FF9A26]"
          )}
        >
          {isConfirming ? "Please wait..." : confirmLabel}
        </button>
      </div>
    </ModalShell>
  )
}

function RentalDetailRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-sm text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right text-sm font-medium break-words text-foreground">
        {children}
      </dd>
    </div>
  )
}

// Read-only rental details modal. Pass null to keep it closed.
export function RentalDetailsDialog({
  rental,
  onClose,
}: {
  rental: BookingData | null
  onClose: () => void
}) {
  return (
    <ModalShell open={rental !== null} title="Rental Details" onClose={onClose}>
      {rental && (
        <>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
                Rental Details
              </h2>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {rental.equipmentName || "Equipment rental"}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close rental details"
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <dl className="mt-4 divide-y divide-border/60">
            {rental.customerName && (
              <RentalDetailRow label="Customer">
                {rental.customerName}
                {rental.customerEmail && (
                  <span className="block text-xs font-normal text-muted-foreground">
                    {rental.customerEmail}
                  </span>
                )}
              </RentalDetailRow>
            )}
            {rental.ownerName && (
              <RentalDetailRow label="Owner">
                {rental.ownerName}
                {rental.ownerEmail && (
                  <span className="block text-xs font-normal text-muted-foreground">
                    {rental.ownerEmail}
                  </span>
                )}
              </RentalDetailRow>
            )}
            <RentalDetailRow label="Start date">
              {formatDate(rental.startDate)}
            </RentalDetailRow>
            <RentalDetailRow label="End date">
              {formatDate(rental.endDate)}
            </RentalDetailRow>
            <RentalDetailRow label="Quantity">
              {rental.quantity}
            </RentalDetailRow>
            {rental.rentalType && (
              <RentalDetailRow label="Rental type">
                <span className="capitalize">{rental.rentalType}</span>
              </RentalDetailRow>
            )}
            <RentalDetailRow label="Unit price">
              {formatMoney(rental.unitPrice || 0)}
            </RentalDetailRow>
            <RentalDetailRow label="Total amount">
              {formatMoney(rental.totalAmount || 0)}
            </RentalDetailRow>
            <RentalDetailRow label="Status">
              <StatusBadge value={rental.status} />
            </RentalDetailRow>
            <RentalDetailRow label="Payment">
              <StatusBadge value={rental.paymentStatus} />
            </RentalDetailRow>
            {rental.deliveryAddress && (
              <RentalDetailRow label="Delivery address">
                {rental.deliveryAddress}
              </RentalDetailRow>
            )}
            {rental.notes && (
              <RentalDetailRow label="Notes">{rental.notes}</RentalDetailRow>
            )}
          </dl>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 h-10 w-full rounded-full bg-[#FF8A00] text-sm font-semibold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FF9A26]"
          >
            Close
          </button>
        </>
      )}
    </ModalShell>
  )
}

export function DashboardLoading() {
  return (
    <div className="space-y-4" role="status" aria-label="Loading">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-36 rounded-3xl" />
        <Skeleton className="h-36 rounded-3xl" />
        <Skeleton className="h-36 rounded-3xl" />
        <Skeleton className="h-36 rounded-3xl" />
      </div>
      <Skeleton className="h-72 w-full rounded-3xl" />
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
    <div className="rounded-3xl border border-destructive/30 bg-destructive/5 p-6 text-center">
      <p className="text-sm font-medium text-destructive">{message}</p>
      <Button
        type="button"
        variant="outline"
        onClick={onRetry}
        className="mt-4 rounded-full px-5"
      >
        Try again
      </Button>
    </div>
  )
}

export function DashboardEmpty({
  message,
  title,
  icon: Icon = Inbox,
}: {
  message: string
  title?: string
  icon?: LucideIcon
}) {
  return (
    <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#FF8A00]/15 text-[#E67A00] dark:text-[#FF8A00]">
        <Icon aria-hidden="true" className="size-6" />
      </span>
      {title && (
        <p className="mt-4 text-base font-semibold text-[#0B1F3A] dark:text-white">
          {title}
        </p>
      )}
      <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
        {message}
      </p>
    </div>
  )
}
