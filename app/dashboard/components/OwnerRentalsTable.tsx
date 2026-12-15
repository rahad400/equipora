"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import {
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Eye,
  HandCoins,
  PackageSearch,
  ReceiptText,
  Search,
  X,
} from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import {
  DashboardEmpty,
  DashboardError,
  DashboardLoading,
  StatusBadge,
  formatDate,
  formatMoney,
  tableCellClass,
  tableClass,
  tableHeadClass,
  tableWrapClass,
} from "@/app/dashboard/components/dashboard-ui"
import { getOwnerRentals } from "@/app/lib/actions/dashboard"
import {
  getRentalType,
  getRentalTypeLabel,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const inputClass =
  "h-10 w-full rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"

function capitalize(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value
}

// "5 days" for daily rentals, "10 days · 2 weeks" for weekly ones.
function formatDuration(booking: BookingData) {
  const dayCount = booking.dayCount || 0
  const dayText = `${dayCount} ${dayCount === 1 ? "day" : "days"}`
  const rentalType = getRentalType(booking.rentalType)

  if (rentalType === "daily" || !booking.billingUnits) {
    return dayText
  }

  const unit = getRentalUnitLabel(rentalType)
  const unitText = `${booking.billingUnits} ${unit}${booking.billingUnits === 1 ? "" : "s"}`

  return `${dayText} · ${unitText}`
}

export default function OwnerRentalsTable() {
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState("")
  const [bookingStatus, setBookingStatus] = useState("all")
  const [paymentStatus, setPaymentStatus] = useState("all")
  const [selectedRental, setSelectedRental] = useState<BookingData | null>(
    null
  )

  const loadRentals = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setRentals(await getOwnerRentals())
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load rentals right now."
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      await loadRentals()
    }

    load()
  }, [loadRentals])

  // Filter choices come from the real rentals, so they always match the data.
  const bookingStatusOptions = useMemo(() => {
    const values = new Set<string>()
    for (const rental of rentals) {
      if (rental.status) values.add(rental.status.toLowerCase())
    }
    return Array.from(values).sort()
  }, [rentals])

  const paymentStatusOptions = useMemo(() => {
    const values = new Set<string>()
    for (const rental of rentals) {
      if (rental.paymentStatus) values.add(rental.paymentStatus.toLowerCase())
    }
    return Array.from(values).sort()
  }, [rentals])

  const filteredRentals = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return rentals.filter((rental) => {
      if (
        bookingStatus !== "all" &&
        (rental.status || "").toLowerCase() !== bookingStatus
      ) {
        return false
      }

      if (
        paymentStatus !== "all" &&
        (rental.paymentStatus || "").toLowerCase() !== paymentStatus
      ) {
        return false
      }

      if (!searchText) return true

      const searchableText = [
        rental.customerName,
        rental.customerEmail,
        rental.phoneNumber,
        rental.equipmentName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()

      return searchableText.includes(searchText)
    })
  }, [rentals, search, bookingStatus, paymentStatus])

  const stats = useMemo(() => {
    let paidCount = 0
    let pendingPaymentCount = 0
    let earnings = 0

    for (const rental of rentals) {
      if (rental.paymentStatus === "paid") {
        paidCount += 1
        earnings += Number(rental.totalAmount) || 0
      }
      if (rental.paymentStatus === "pending") {
        pendingPaymentCount += 1
      }
    }

    return [
      {
        label: "Total Rentals",
        value: String(rentals.length),
        icon: ReceiptText,
        iconBoxClass:
          "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]",
      },
      {
        label: "Paid Rentals",
        value: String(paidCount),
        icon: CircleDollarSign,
        iconBoxClass:
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Pending Payment",
        value: String(pendingPaymentCount),
        icon: Clock3,
        iconBoxClass: "bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]",
      },
      {
        label: "Total Earnings",
        value: formatMoney(earnings),
        icon: HandCoins,
        iconBoxClass:
          "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]",
      },
    ]
  }, [rentals])

  const hasActiveFilters =
    search.trim() !== "" || bookingStatus !== "all" || paymentStatus !== "all"

  function clearFilters() {
    setSearch("")
    setBookingStatus("all")
    setPaymentStatus("all")
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadRentals} />
  }

  if (rentals.length === 0) {
    return (
      <DashboardEmpty message="No one has rented your equipment yet. Rentals will appear here." />
    )
  }

  return (
    <div className="space-y-6">
      {/* Counts from the real rentals */}
      <section
        aria-label="Rental summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    stat.iconBoxClass
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
              </div>
              <p className="mt-3 truncate text-3xl font-bold tracking-tight text-foreground">
                {stat.value}
              </p>
            </div>
          )
        })}
      </section>

      {/* Search and status filters */}
      <section
        aria-label="Search and filter rentals"
        className="rounded-2xl border border-border bg-card p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by customer, equipment, email, or phone..."
              aria-label="Search rentals by customer, equipment, email, or phone"
              className={cn(inputClass, "pr-4 pl-10")}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[440px]">
            <div className="relative">
              <select
                value={bookingStatus}
                onChange={(event) => setBookingStatus(event.target.value)}
                aria-label="Filter by booking status"
                className={cn(inputClass, "appearance-none pr-9 pl-3.5")}
              >
                <option value="all">All Booking Statuses</option>
                {bookingStatusOptions.map((value) => (
                  <option key={value} value={value}>
                    {capitalize(value)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>

            <div className="relative">
              <select
                value={paymentStatus}
                onChange={(event) => setPaymentStatus(event.target.value)}
                aria-label="Filter by payment status"
                className={cn(inputClass, "appearance-none pr-9 pl-3.5")}
              >
                <option value="all">All Payment Statuses</option>
                {paymentStatusOptions.map((value) => (
                  <option key={value} value={value}>
                    {capitalize(value)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-10 shrink-0 gap-1.5 rounded-xl px-3 text-muted-foreground hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
            >
              <X aria-hidden="true" className="size-4" />
              Clear Filters
            </Button>
          )}
        </div>
      </section>

      <p className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-semibold text-foreground">
          {filteredRentals.length}
        </span>{" "}
        of {rentals.length} {rentals.length === 1 ? "rental" : "rentals"}
      </p>

      {filteredRentals.length === 0 ? (
        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
            <PackageSearch aria-hidden="true" className="size-7" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            No Rentals Match Your Filters
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Try another search term or clear your active filters to view all
            rentals.
          </p>
          <Button
            type="button"
            onClick={clearFilters}
            className="mt-5 h-10 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className={tableWrapClass}>
          <table className={tableClass}>
            <thead className={tableHeadClass}>
              <tr>
                <th className={tableCellClass}>Customer</th>
                <th className={tableCellClass}>Equipment</th>
                <th className={tableCellClass}>Rental Duration</th>
                <th className={tableCellClass}>Quantity</th>
                <th className={tableCellClass}>Amount</th>
                <th className={tableCellClass}>Payment Status</th>
                <th className={tableCellClass}>Booking Status</th>
                <th className={tableCellClass}>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredRentals.map((booking) => (
                <tr
                  key={booking._id}
                  className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40"
                >
                  <td className={tableCellClass}>
                    <p className="font-medium text-foreground">
                      {booking.customerName || "Customer"}
                    </p>
                    {booking.phoneNumber && (
                      <p className="text-xs text-muted-foreground">
                        {booking.phoneNumber}
                      </p>
                    )}
                  </td>
                  <td
                    className={`${tableCellClass} font-medium text-foreground`}
                  >
                    {booking.equipmentName || "Equipment"}
                  </td>
                  <td className={tableCellClass}>
                    <p>
                      {formatDate(booking.startDate)} –{" "}
                      {formatDate(booking.endDate)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDuration(booking)}
                    </p>
                  </td>
                  <td className={tableCellClass}>{booking.quantity}</td>
                  <td className={`${tableCellClass} font-semibold`}>
                    {formatMoney(booking.totalAmount)}
                  </td>
                  <td className={tableCellClass}>
                    <StatusBadge value={booking.paymentStatus} />
                  </td>
                  <td className={tableCellClass}>
                    <StatusBadge value={booking.status} />
                  </td>
                  <td className={tableCellClass}>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedRental(booking)}
                      className="h-9 gap-1.5 rounded-lg px-3 text-xs hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
                    >
                      <Eye aria-hidden="true" className="size-3.5" />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <RentalDetailsDialog
        rental={selectedRental}
        onClose={() => setSelectedRental(null)}
      />
    </div>
  )
}

function RentalDetailsDialog({
  rental,
  onClose,
}: {
  rental: BookingData | null
  onClose: () => void
}) {
  const detailRows = rental
    ? [
        { label: "Customer", value: rental.customerName || "Customer" },
        { label: "Email", value: rental.customerEmail || "—" },
        { label: "Phone", value: rental.phoneNumber || "—" },
        { label: "Delivery Address", value: rental.deliveryAddress || "—" },
        { label: "Notes", value: rental.notes?.trim() || "No notes" },
        { label: "Equipment", value: rental.equipmentName || "Equipment" },
        {
          label: "Rental Type",
          value: getRentalTypeLabel(getRentalType(rental.rentalType)),
        },
        {
          label: "Dates",
          value: `${formatDate(rental.startDate)} – ${formatDate(rental.endDate)}`,
        },
        { label: "Duration", value: formatDuration(rental) },
        { label: "Quantity", value: String(rental.quantity) },
        { label: "Unit Price", value: formatMoney(rental.unitPrice) },
        { label: "Booked On", value: formatDate(rental.createdAt) },
      ]
    : []

  return (
    <AlertDialogPrimitive.Root
      open={Boolean(rental)}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/40" />
        <AlertDialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4">
          <AlertDialogPrimitive.Popup className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-lg outline-none">
            <div className="flex items-start justify-between gap-3">
              <div>
                <AlertDialogPrimitive.Title className="text-lg font-semibold text-foreground">
                  Rental Details
                </AlertDialogPrimitive.Title>
                <AlertDialogPrimitive.Description className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <CalendarDays aria-hidden="true" className="size-4" />
                  {rental
                    ? `${formatDate(rental.startDate)} – ${formatDate(rental.endDate)}`
                    : ""}
                </AlertDialogPrimitive.Description>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
                <ReceiptText aria-hidden="true" className="size-5" />
              </span>
            </div>

            {rental && (
              <>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <StatusBadge value={rental.paymentStatus} />
                  <StatusBadge value={rental.status} />
                  <span className="ml-auto text-lg font-bold text-[#2563EB] dark:text-[#93C5FD]">
                    {formatMoney(rental.totalAmount)}
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-border/70">
                  {detailRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-4 py-2.5 text-sm"
                    >
                      <dt className="shrink-0 text-muted-foreground">
                        {row.label}
                      </dt>
                      <dd className="min-w-0 text-right font-medium break-words text-foreground">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            <div className="mt-6 flex justify-end">
              <AlertDialogPrimitive.Close
                render={
                  <Button
                    variant="outline"
                    className="h-10 rounded-xl px-5 hover:border-[#2563EB]/60"
                  />
                }
              >
                Close
              </AlertDialogPrimitive.Close>
            </div>
          </AlertDialogPrimitive.Popup>
        </AlertDialogPrimitive.Viewport>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  )
}
