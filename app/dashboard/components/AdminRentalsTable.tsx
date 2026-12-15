"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Eye, Search } from "lucide-react"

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
import AdminDetailsDialog, {
  AdminDetailRow,
} from "@/app/dashboard/components/AdminDetailsDialog"
import { getAdminRentals } from "@/app/lib/actions/dashboard"
import {
  getRentalType,
  getRentalTypeLabel,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import { Button } from "@/components/ui/button"

const searchInputClass =
  "h-10 w-full rounded-xl border border-border bg-background pr-3 pl-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25"
const filterSelectClass =
  "h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25 sm:w-auto"

// Collect the status values that really exist in the data, so the filter
// never offers a status no booking has.
function collectStatuses(values: (string | undefined)[]) {
  const statuses: string[] = []
  for (const value of values) {
    const status = (value || "").trim().toLowerCase()
    if (status && !statuses.includes(status)) statuses.push(status)
  }
  return statuses.sort()
}

export default function AdminRentalsTable() {
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [viewingBooking, setViewingBooking] = useState<BookingData | null>(null)

  const [search, setSearch] = useState("")
  const [bookingStatusFilter, setBookingStatusFilter] = useState("all")
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("all")

  const loadRentals = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setRentals(await getAdminRentals())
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

  const bookingStatuses = useMemo(
    () => collectStatuses(rentals.map((booking) => booking.status)),
    [rentals]
  )
  const paymentStatuses = useMemo(
    () => collectStatuses(rentals.map((booking) => booking.paymentStatus)),
    [rentals]
  )

  const visibleRentals = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return rentals.filter((booking) => {
      if (
        bookingStatusFilter !== "all" &&
        (booking.status || "").toLowerCase() !== bookingStatusFilter
      ) {
        return false
      }
      if (
        paymentStatusFilter !== "all" &&
        (booking.paymentStatus || "").toLowerCase() !== paymentStatusFilter
      ) {
        return false
      }
      if (!searchText) return true
      return (
        (booking.customerName || "").toLowerCase().includes(searchText) ||
        (booking.customerEmail || "").toLowerCase().includes(searchText) ||
        (booking.equipmentName || "").toLowerCase().includes(searchText) ||
        (booking.ownerName || "").toLowerCase().includes(searchText) ||
        (booking.ownerEmail || "").toLowerCase().includes(searchText)
      )
    })
  }, [rentals, search, bookingStatusFilter, paymentStatusFilter])

  // Real total of the bookings currently shown.
  const visibleTotal = useMemo(
    () =>
      visibleRentals.reduce(
        (sum, booking) => sum + (booking.totalAmount || 0),
        0
      ),
    [visibleRentals]
  )

  function clearFilters() {
    setSearch("")
    setBookingStatusFilter("all")
    setPaymentStatusFilter("all")
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadRentals} />
  }

  if (rentals.length === 0) {
    return <DashboardEmpty message="No rental bookings yet." />
  }

  return (
    <div className="space-y-4">
      {/* Search and filter bar. Stacks on mobile. */}
      <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative min-w-0 flex-1 sm:min-w-56">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customer, equipment or owner..."
              aria-label="Search rentals by customer, equipment or owner"
              className={searchInputClass}
            />
          </div>
          <select
            value={bookingStatusFilter}
            onChange={(event) => setBookingStatusFilter(event.target.value)}
            aria-label="Filter rentals by booking status"
            className={filterSelectClass}
          >
            <option value="all">All booking statuses</option>
            {bookingStatuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
          <select
            value={paymentStatusFilter}
            onChange={(event) => setPaymentStatusFilter(event.target.value)}
            aria-label="Filter rentals by payment status"
            className={filterSelectClass}
          >
            <option value="all">All payment statuses</option>
            {paymentStatuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {visibleRentals.length}
          </span>{" "}
          of {rentals.length} rentals · Total of shown bookings:{" "}
          <span className="font-semibold text-foreground">
            {formatMoney(visibleTotal)}
          </span>
        </p>
      </div>

      {visibleRentals.length === 0 ? (
        <div className="space-y-3">
          <DashboardEmpty message="No rentals match your search or filters." />
          <div className="text-center">
            <Button
              type="button"
              variant="outline"
              onClick={clearFilters}
              className="h-10 rounded-lg px-4"
            >
              Clear search and filters
            </Button>
          </div>
        </div>
      ) : (
        <div className={tableWrapClass}>
          <table className={tableClass}>
            <thead className={tableHeadClass}>
              <tr>
                <th className={tableCellClass}>Customer</th>
                <th className={tableCellClass}>Owner</th>
                <th className={tableCellClass}>Equipment</th>
                <th className={tableCellClass}>Rental Duration</th>
                <th className={tableCellClass}>Qty</th>
                <th className={tableCellClass}>Amount</th>
                <th className={tableCellClass}>Payment</th>
                <th className={tableCellClass}>Booking</th>
                <th className={tableCellClass}>Details</th>
              </tr>
            </thead>
            <tbody>
              {visibleRentals.map((booking) => (
                <tr
                  key={booking._id}
                  className="border-b border-border/60 last:border-0"
                >
                  <td className={tableCellClass}>
                    <p className="font-medium text-foreground">
                      {booking.customerName || "Customer"}
                    </p>
                    {booking.customerEmail && (
                      <p className="text-xs text-muted-foreground">
                        {booking.customerEmail}
                      </p>
                    )}
                  </td>
                  <td className={tableCellClass}>
                    <p>{booking.ownerName || "—"}</p>
                    {booking.ownerEmail && (
                      <p className="text-xs text-muted-foreground">
                        {booking.ownerEmail}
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
                      {booking.dayCount}{" "}
                      {booking.dayCount === 1 ? "day" : "days"} ·{" "}
                      {getRentalTypeLabel(getRentalType(booking.rentalType))}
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
                      onClick={() => setViewingBooking(booking)}
                      aria-label={`View details for ${booking.equipmentName || "this booking"}`}
                      className="h-9 gap-1.5 rounded-lg px-3 text-xs"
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

      {viewingBooking && (
        <AdminDetailsDialog
          title={viewingBooking.equipmentName || "Rental booking"}
          subtitle={`Booked on ${formatDate(viewingBooking.createdAt)}`}
          onClose={() => setViewingBooking(null)}
        >
          <AdminDetailRow label="Booking status">
            <StatusBadge value={viewingBooking.status} />
          </AdminDetailRow>
          <AdminDetailRow label="Payment status">
            <StatusBadge value={viewingBooking.paymentStatus} />
          </AdminDetailRow>
          <AdminDetailRow label="Customer">
            {viewingBooking.customerName || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Customer email">
            {viewingBooking.customerEmail || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Phone">
            {viewingBooking.phoneNumber || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Owner">
            {viewingBooking.ownerName || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Owner email">
            {viewingBooking.ownerEmail || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Start date">
            {formatDate(viewingBooking.startDate)}
          </AdminDetailRow>
          <AdminDetailRow label="End date">
            {formatDate(viewingBooking.endDate)}
          </AdminDetailRow>
          <AdminDetailRow label="Duration">
            {viewingBooking.dayCount}{" "}
            {viewingBooking.dayCount === 1 ? "day" : "days"} (
            {getRentalTypeLabel(getRentalType(viewingBooking.rentalType))}{" "}
            rental)
          </AdminDetailRow>
          <AdminDetailRow label="Quantity">
            {viewingBooking.quantity}
          </AdminDetailRow>
          {viewingBooking.unitPrice > 0 && (
            <AdminDetailRow label="Unit price">
              {formatMoney(viewingBooking.unitPrice)} /{" "}
              {getRentalUnitLabel(getRentalType(viewingBooking.rentalType))}
            </AdminDetailRow>
          )}
          <AdminDetailRow label="Total amount">
            {formatMoney(viewingBooking.totalAmount)}
          </AdminDetailRow>
          <AdminDetailRow label="Delivery address">
            {viewingBooking.deliveryAddress || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Notes">
            {viewingBooking.notes || "—"}
          </AdminDetailRow>
        </AdminDetailsDialog>
      )}
    </div>
  )
}
