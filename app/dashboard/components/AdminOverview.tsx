"use client"

import { useCallback, useEffect, useState } from "react"
import { CalendarCheck, Package, Users, Wallet } from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import type { AdminAnalytics } from "@/app/Types/dashboard"
import {
  DashboardError,
  DashboardLoading,
  MonthlyLineChart,
  PromoCard,
  RecentRentalsList,
  StatCard,
  WelcomeHeader,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getAdminAnalytics, getAdminRentals } from "@/app/lib/actions/dashboard"

export default function AdminOverview({ userName }: { userName: string }) {
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null)
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadAnalytics = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const [analyticsData, rentalsData] = await Promise.all([
        getAdminAnalytics(),
        getAdminRentals(),
      ])

      setAnalytics(analyticsData)
      setRentals(rentalsData)
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load analytics right now."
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
        message={error || "Unable to load analytics right now."}
        onRetry={loadAnalytics}
      />
    )
  }

  const monthlyData = analytics.monthlyBookings || []

  return (
    <div className="space-y-6">
      <WelcomeHeader
        name={userName}
        subtitle="Here's what's happening with Equipora today."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Users"
          value={String(analytics.totalUsers)}
          icon={Users}
          tone="navy"
        />
        <StatCard
          label="Total Equipment"
          value={String(analytics.totalEquipment)}
          icon={Package}
          tone="blue"
          subtext={`${analytics.pendingApprovals} pending approval${
            analytics.pendingApprovals === 1 ? "" : "s"
          }`}
        />
        <StatCard
          label="Total Bookings"
          value={String(analytics.totalBookings)}
          icon={CalendarCheck}
          tone="navy"
          subtext={`${analytics.completedRentals} completed rental${
            analytics.completedRentals === 1 ? "" : "s"
          }`}
          sparklineValues={monthlyData.map((item) => item.bookings)}
        />
        <StatCard
          label="Total Revenue"
          value={formatMoney(analytics.totalRevenue)}
          icon={Wallet}
          tone="orange"
          sparklineValues={monthlyData.map((item) => item.revenue)}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <MonthlyLineChart title="Platform Overview" data={monthlyData} />
        </div>

        <div className="space-y-4">
          <RecentRentalsList
            title="Recent Rentals"
            rentals={rentals}
            viewAllHref="/dashboard/admin/rentals"
            emptyMessage="No rental bookings yet. New bookings will appear here."
          />
          <PromoCard
            title="Build Better Together"
            description="Browse the equipment listed on Equipora."
            imageUrl="https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=1200&q=80"
            imageAlt="Excavator on a construction site"
            buttonLabel="Explore Equipment"
            href="/all-equipment"
          />
        </div>
      </div>
    </div>
  )
}
