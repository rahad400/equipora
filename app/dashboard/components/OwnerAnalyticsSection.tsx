"use client"

import { useCallback, useEffect, useState } from "react"
import { CalendarCheck, CircleCheck, Package, Wallet } from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import type { OwnerAnalytics } from "@/app/Types/dashboard"
import {
  DashboardError,
  DashboardLoading,
  MonthlyBarChart,
  RecentRentalsList,
  StatCard,
  WelcomeHeader,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getOwnerAnalytics, getOwnerRentals } from "@/app/lib/actions/dashboard"

export default function OwnerAnalyticsSection({
  userName,
  children,
}: {
  userName: string
  children?: React.ReactNode
}) {
  const [analytics, setAnalytics] = useState<OwnerAnalytics | null>(null)
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadAnalytics = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const [analyticsData, rentalsData] = await Promise.all([
        getOwnerAnalytics(),
        getOwnerRentals(),
      ])

      setAnalytics(analyticsData)
      setRentals(rentalsData)
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your analytics right now."
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      await loadAnalytics()
    }

    load()
  }, [loadAnalytics])

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error || !analytics) {
    return (
      <DashboardError
        message={error || "Unable to load your analytics right now."}
        onRetry={loadAnalytics}
      />
    )
  }

  const monthlyData = analytics.monthlyEarnings || []

  return (
    <div className="space-y-6">
      <WelcomeHeader
        name={userName}
        subtitle="Here's your equipment business overview."
      >
        {children}
      </WelcomeHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="My Equipment"
          value={String(analytics.totalEquipment)}
          icon={Package}
          tone="navy"
        />
        <StatCard
          label="Total Rentals"
          value={String(analytics.totalBookings)}
          icon={CalendarCheck}
          tone="navy"
          sparklineValues={monthlyData.map((item) => item.bookings)}
        />
        <StatCard
          label="Completed Rentals"
          value={String(analytics.completedRentals)}
          icon={CircleCheck}
          tone="green"
        />
        <StatCard
          label="Total Earnings"
          value={formatMoney(analytics.totalEarnings)}
          icon={Wallet}
          tone="orange"
          sparklineValues={monthlyData.map((item) => item.revenue)}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <MonthlyBarChart
            title="Your Earnings"
            data={monthlyData}
            valueKey="revenue"
          />
        </div>

        <RecentRentalsList
          title="Recent Rentals"
          rentals={rentals}
          viewAllHref="/dashboard/owner/rentals"
          emptyMessage="No rentals yet. Bookings for your equipment will appear here."
        />
      </div>
    </div>
  )
}
