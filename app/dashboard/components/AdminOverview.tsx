"use client"

import { useCallback, useEffect, useState } from "react"
import {
  CalendarCheck,
  CircleCheck,
  Clock,
  Package,
  Users,
  Wallet,
} from "lucide-react"

import type { AdminAnalytics } from "@/app/Types/dashboard"
import {
  DashboardError,
  DashboardLoading,
  MonthlyBarChart,
  StatCard,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getAdminAnalytics } from "@/app/lib/actions/dashboard"

export default function AdminOverview() {
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadAnalytics = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setAnalytics(await getAdminAnalytics())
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

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Total Users"
          value={String(analytics.totalUsers)}
          icon={Users}
        />
        <StatCard
          label="Total Equipment"
          value={String(analytics.totalEquipment)}
          icon={Package}
        />
        <StatCard
          label="Total Bookings"
          value={String(analytics.totalBookings)}
          icon={CalendarCheck}
        />
        <StatCard
          label="Pending Approvals"
          value={String(analytics.pendingApprovals)}
          icon={Clock}
        />
        <StatCard
          label="Completed Rentals"
          value={String(analytics.completedRentals)}
          icon={CircleCheck}
        />
        <StatCard
          label="Total Revenue"
          value={formatMoney(analytics.totalRevenue)}
          icon={Wallet}
        />
      </div>

      <MonthlyBarChart
        title="Monthly Bookings"
        data={analytics.monthlyBookings || []}
        valueKey="bookings"
      />
    </div>
  )
}
