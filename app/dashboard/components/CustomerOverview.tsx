"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { CalendarCheck, CircleCheck, Heart, Wallet } from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import {
  DashboardError,
  DashboardLoading,
  PromoCard,
  RecentRentalsList,
  StatCard,
  WelcomeHeader,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getFavorites, getMyRentals } from "@/app/lib/actions/dashboard"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function CustomerOverview({ userName }: { userName: string }) {
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [favoritesCount, setFavoritesCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadOverview = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const [rentalsData, favorites] = await Promise.all([
        getMyRentals(),
        getFavorites(),
      ])

      setRentals(rentalsData)
      setFavoritesCount(favorites.length)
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

  const totalSpent = rentals
    .filter((booking) => booking.paymentStatus === "paid")
    .reduce((sum, booking) => sum + (booking.totalAmount || 0), 0)
  // A rental counts as completed when it is marked completed, or when
  // it was paid/confirmed and its end date has already passed.
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const completedCount = rentals.filter((booking) => {
    if (booking.status === "completed") return true
    const endDate = new Date(booking.endDate)
    return (
      booking.paymentStatus === "paid" &&
      booking.status === "confirmed" &&
      !Number.isNaN(endDate.getTime()) &&
      endDate < today
    )
  }).length
  const paidCount = rentals.filter(
    (booking) => booking.paymentStatus === "paid"
  ).length
  const pendingCount = rentals.filter(
    (booking) => booking.paymentStatus === "pending"
  ).length
  const confirmedCount = rentals.filter(
    (booking) => booking.status === "confirmed"
  ).length

  return (
    <div className="space-y-6">
      <WelcomeHeader
        name={userName}
        subtitle="Ready to rent something amazing?"
      />

      <PromoCard
        title="Your Next Project Starts Here"
        description="Find the perfect equipment for your needs."
        imageUrl="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
        imageAlt="Construction equipment on a building site"
        buttonLabel="Browse Equipment"
        href="/all-equipment"
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-foreground">
            My Overview
          </h2>
          <Link
            href="/dashboard/customer/rentals"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 rounded-full px-4 text-sm font-semibold"
            )}
          >
            View My Rentals
          </Link>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="My Rentals"
            value={String(rentals.length)}
            icon={CalendarCheck}
            tone="navy"
            subtext={`${paidCount} paid • ${pendingCount} pending payment`}
          />
          <StatCard
            label="Favorites"
            value={String(favoritesCount)}
            icon={Heart}
            tone="blue"
            subtext={
              favoritesCount === 1
                ? "1 saved equipment"
                : `${favoritesCount} saved equipment`
            }
          />
          <StatCard
            label="Total Spent (Paid)"
            value={formatMoney(totalSpent)}
            icon={Wallet}
            tone="orange"
            subtext={`From ${paidCount} paid booking${paidCount === 1 ? "" : "s"}`}
          />
          <StatCard
            label="Completed"
            value={String(completedCount)}
            icon={CircleCheck}
            tone="green"
            subtext={`${confirmedCount} confirmed • ${rentals.length} total`}
          />
        </div>
      </div>

      <RecentRentalsList
        title="Recent Rentals"
        rentals={rentals}
        viewAllHref="/dashboard/customer/rentals"
        emptyMessage="No rentals yet. Browse equipment to make your first booking."
      />
    </div>
  )
}
