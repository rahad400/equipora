"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { Eye, Loader2 } from "lucide-react"
import { toast } from "sonner"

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
import {
  createBookingCheckout,
  getMyRentals,
} from "@/app/lib/actions/dashboard"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function CustomerRentalsTable() {
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [payingId, setPayingId] = useState<string | null>(null)

  const loadRentals = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setRentals(await getMyRentals())
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your rentals right now."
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

  async function handlePayNow(bookingId: string) {
    try {
      setPayingId(bookingId)
      const { checkoutUrl } = await createBookingCheckout(bookingId)
      toast.success("Redirecting to secure payment...")
      window.location.assign(checkoutUrl)
    } catch (payError) {
      toast.error(
        payError instanceof Error
          ? payError.message
          : "Unable to start payment right now."
      )
      setPayingId(null)
    }
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadRentals} />
  }

  if (rentals.length === 0) {
    return (
      <div className="space-y-4">
        <DashboardEmpty message="You have not rented any equipment yet." />
        <div className="text-center">
          <Link
            href="/all-equipment"
            className={cn(
              buttonVariants(),
              "h-10 rounded-xl bg-[#2563EB] px-4 font-semibold text-white hover:bg-[#1D4ED8]"
            )}
          >
            Browse Equipment
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={tableWrapClass}>
      <table className={tableClass}>
        <thead className={tableHeadClass}>
          <tr>
            <th className={tableCellClass}>Equipment</th>
            <th className={tableCellClass}>Start Date</th>
            <th className={tableCellClass}>End Date</th>
            <th className={tableCellClass}>Booking Date</th>
            <th className={tableCellClass}>Total Amount</th>
            <th className={tableCellClass}>Payment Status</th>
            <th className={tableCellClass}>Booking Status</th>
            <th className={tableCellClass}>View</th>
            <th className={tableCellClass}>Action</th>
          </tr>
        </thead>
        <tbody>
          {rentals.map((booking) => (
            <tr
              key={booking._id}
              className="border-b border-border/60 last:border-0"
            >
              <td className={`${tableCellClass} font-medium text-foreground`}>
                {booking.equipmentName || "Equipment"}
              </td>
              <td className={tableCellClass}>{formatDate(booking.startDate)}</td>
              <td className={tableCellClass}>{formatDate(booking.endDate)}</td>
              <td className={tableCellClass}>{formatDate(booking.createdAt)}</td>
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
                  <Link
                    href={`/equipment/${booking.equipmentId}`}
                    aria-label={`View ${booking.equipmentName || "equipment"} details`}
                    title="View equipment details"
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-[#2563EB]/30 text-[#2563EB] transition hover:bg-[#2563EB]/10 dark:text-[#60A5FA]"
                  >
                    <Eye aria-hidden="true" className="size-4" />
                  </Link>
              </td>
              <td className={tableCellClass}>
                  {booking.paymentStatus === "pending" ? (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handlePayNow(booking._id)}
                    disabled={payingId === booking._id}
                    className="h-9 rounded-lg bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    {payingId === booking._id && (
                      <Loader2
                        aria-hidden="true"
                        className="size-3.5 animate-spin"
                      />
                    )}
                    Pay Now
                  </Button>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
