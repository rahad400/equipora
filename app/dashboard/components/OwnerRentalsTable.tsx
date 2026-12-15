"use client"

import { useCallback, useEffect, useState } from "react"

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

export default function OwnerRentalsTable() {
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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
          </tr>
        </thead>
        <tbody>
          {rentals.map((booking) => (
            <tr
              key={booking._id}
              className="border-b border-border/60 last:border-0"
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
              <td className={`${tableCellClass} font-medium text-foreground`}>
                {booking.equipmentName || "Equipment"}
              </td>
              <td className={tableCellClass}>
                {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
