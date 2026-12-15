"use client"

import { useCallback, useEffect, useState } from "react"
import { CalendarCheck, CircleCheck, Package, Wallet } from "lucide-react"

import type { OwnerAnalytics } from "@/app/Types/dashboard"
import {
  DashboardError,
  DashboardLoading,
  MonthlyBarChart,
  StatCard,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getOwnerAnalytics } from "@/app/lib/actions/dashboard"

export default function OwnerAnalyticsSection() {
  const [analytics, setAnalytics] = useState<OwnerAnalytics | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadAnalytics = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setAnalytics(await getOwnerAnalytics())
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

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
          label="Completed Rentals"
          value={String(analytics.completedRentals)}
          icon={CircleCheck}
        />
        <StatCard
          label="Total Earnings"
          value={formatMoney(analytics.totalEarnings)}
          icon={Wallet}
        />
      </div>

      <MonthlyBarChart
        title="Monthly Earnings"
        data={analytics.monthlyEarnings || []}
        valueKey="revenue"
      />
    </div>
  )
}
