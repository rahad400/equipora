"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { CalendarCheck, Heart, Wallet } from "lucide-react"

import {
  DashboardError,
  DashboardLoading,
  StatCard,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getFavorites, getMyRentals } from "@/app/lib/actions/dashboard"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function CustomerOverview() {
  const [rentalsCount, setRentalsCount] = useState(0)
  const [favoritesCount, setFavoritesCount] = useState(0)
  const [totalSpent, setTotalSpent] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadOverview = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const [rentals, favorites] = await Promise.all([
        getMyRentals(),
        getFavorites(),
      ])

      setRentalsCount(rentals.length)
      setFavoritesCount(favorites.length)
      setTotalSpent(
        rentals
          .filter((booking) => booking.paymentStatus === "paid")
          .reduce((sum, booking) => sum + (booking.totalAmount || 0), 0)
      )
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your overview right now."
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      await loadOverview()
    }

    load()
  }, [loadOverview])

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadOverview} />
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="My Rentals"
          value={String(rentalsCount)}
          icon={CalendarCheck}
        />
        <StatCard
          label="Favorites"
          value={String(favoritesCount)}
          icon={Heart}
        />
        <StatCard
          label="Total Spent (Paid)"
          value={formatMoney(totalSpent)}
          icon={Wallet}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/all-equipment"
          className={cn(
            buttonVariants(),
            "h-10 rounded-xl bg-[#2563EB] px-4 font-semibold text-white hover:bg-[#1D4ED8]"
          )}
        >
          Browse Equipment
        </Link>
        <Link
          href="/dashboard/customer/rentals"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-10 rounded-xl px-4 font-semibold"
          )}
        >
          View My Rentals
        </Link>
      </div>
    </div>
  )
}
