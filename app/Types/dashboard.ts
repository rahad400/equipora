export interface MonthlyStat {
  month: string
  label: string
  bookings: number
  revenue: number
}

export interface AdminAnalytics {
  totalUsers: number
  totalEquipment: number
  totalBookings: number
  pendingApprovals: number
  completedRentals: number
  totalRevenue: number
  monthlyBookings: MonthlyStat[]
}

export interface OwnerAnalytics {
  totalEquipment: number
  totalBookings: number
  completedRentals: number
  totalEarnings: number
  monthlyEarnings: MonthlyStat[]
}

export interface AdminUser {
  _id?: string
  id?: string
  name: string
  email: string
  role: string
  image?: string | null
  phone?: string
  address?: string
  createdAt?: string
}
