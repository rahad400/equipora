"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import {
  CalendarCheck,
  CircleCheck,
  Hourglass,
  Package,
  Users,
  Wallet,
} from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import type { AdminAnalytics as AdminAnalyticsData } from "@/app/Types/dashboard"
import type { EquipmentData } from "@/app/Types/equipment"
import {
  DashboardError,
  DashboardLoading,
  DashboardPageHeader,
  DonutChart,
  HorizontalBarList,
  MonthlyBarChart,
  StatCard,
  formatMoney,
  type DonutChartItem,
} from "@/app/dashboard/components/dashboard-ui"
import {
  getAdminAnalytics,
  getAdminEquipment,
  getAdminRentals,
} from "@/app/lib/actions/dashboard"

// Friendly colors for the booking-status donut. Unknown statuses fall
// back to the donut chart's own color list.
const statusColors: Record<string, string> = {
  completed: "#059669",
  confirmed: "#2563EB",
  approved: "#0EA5E9",
  paid: "#10B981",
  pending: "#2563EB",
  cancelled: "#E11D48",
  rejected: "#F43F5E",
}

// Count how many rentals have each status, biggest group first.
function groupRentalsByStatus(rentals: BookingData[]): DonutChartItem[] {
  const counts: Record<string, number> = {}

  for (const rental of rentals) {
    const status = (rental.status || "pending").toLowerCase()
    counts[status] = (counts[status] || 0) + 1
  }

  return Object.entries(counts)
    .map(([status, value]) => ({
      label: status,
      value,
      color: statusColors[status],
    }))
    .sort((a, b) => b.value - a.value)
}

// Count how many equipment listings are in each category, biggest first.
function groupEquipmentByCategory(
  equipment: EquipmentData[]
): DonutChartItem[] {
  const counts: Record<string, number> = {}

  for (const item of equipment) {
    const category = item.category?.trim() || "Uncategorized"
    counts[category] = (counts[category] || 0) + 1
  }

  return Object.entries(counts)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
}

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState<AdminAnalyticsData | null>(null)
  const [rentals, setRentals] = useState<BookingData[]>([])
  const [equipment, setEquipment] = useState<EquipmentData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadAnalytics = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const [analyticsData, rentalsData, equipmentData] = await Promise.all([
        getAdminAnalytics(),
        getAdminRentals(),
        getAdminEquipment(),
      ])

      setAnalytics(analyticsData)
      setRentals(rentalsData)
      setEquipment(equipmentData)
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

  // Live sub-counts so every card visibly reflects current data,
  // even when the headline value is 0.
  const paidRentals = rentals.filter(
    (rental) => rental.paymentStatus === "paid"
  )
  const pendingPaymentRentals = rentals.filter(
    (rental) => rental.paymentStatus !== "paid"
  )
  const grossBooked = rentals.reduce(
    (sum, rental) => sum + (Number(rental.totalAmount) || 0),
    0
  )
  const approvedEquipment = equipment.filter(
    (item) => !item.status || item.status === "approved"
  ).length
  const rejectedEquipment = equipment.filter(
    (item) => item.status === "rejected"
  ).length
  const statusData = groupRentalsByStatus(rentals)
  const categoryData = groupEquipmentByCategory(equipment)

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Analytics"
        description="Platform totals, monthly activity, booking statuses and equipment categories — all from live Equipora data."
      >
        {analytics.pendingApprovals > 0 && (
          <Link
            href="/dashboard/admin/equipment?status=pending"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
          >
            <Hourglass aria-hidden="true" className="size-4" />
            Review {analytics.pendingApprovals} pending approval
            {analytics.pendingApprovals === 1 ? "" : "s"}
          </Link>
        )}
      </DashboardPageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
        />
        <StatCard
          label="Total Bookings"
          value={String(analytics.totalBookings)}
          icon={CalendarCheck}
          tone="navy"
          sparklineValues={monthlyData.map((item) => item.bookings)}
        />
        <StatCard
          label="Pending Approvals"
          value={String(analytics.pendingApprovals)}
          icon={Hourglass}
          tone="orange"
          subtext={`${approvedEquipment} approved • ${rejectedEquipment} rejected`}
        />
        <StatCard
          label="Completed Rentals"
          value={String(analytics.completedRentals)}
          icon={CircleCheck}
          tone="green"
          subtext={`${paidRentals.length} paid • ${rentals.length} total bookings`}
        />
        <StatCard
          label="Total Revenue"
          value={formatMoney(analytics.totalRevenue)}
          icon={Wallet}
          tone="orange"
          subtext={`${formatMoney(grossBooked)} booked • ${pendingPaymentRentals.length} pending payment`}
          sparklineValues={monthlyData.map((item) => item.revenue)}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <MonthlyBarChart
          title="Monthly Bookings"
          data={monthlyData}
          valueKey="bookings"
          barClassName="bg-[#2563EB] dark:bg-[#60A5FA]"
        />
        <MonthlyBarChart
          title="Monthly Revenue"
          data={monthlyData}
          valueKey="revenue"
          barClassName="bg-[#2563EB]"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <DonutChart
          title="Bookings by Status"
          data={statusData}
          centerLabel="Bookings"
          emptyMessage="No rental bookings yet. Status groups will appear here."
        />
        <HorizontalBarList
          title="Equipment by Category"
          data={categoryData}
          emptyMessage="No equipment listings yet. Categories will appear here."
        />
      </div>
    </div>
  )
}
