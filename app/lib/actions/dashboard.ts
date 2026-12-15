import type { BookingData } from "@/app/Types/booking"
import type {
  AdminAnalytics,
  AdminUser,
  OwnerAnalytics,
} from "@/app/Types/dashboard"
import type { EquipmentData } from "@/app/Types/equipment"
import { authClient } from "@/app/lib/client-auth"

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, "") || ""

if (!BASE_URL) {
  throw new Error("Missing NEXT_PUBLIC_SERVER_URL environment variable.")
}

// Same JWT pattern used by the other action files.
const getAuthToken = async () => {
  const { data, error } = await authClient.token()

  if (error || !data?.token) {
    throw new Error("Authentication token not found. Please sign in again.")
  }

  return data.token
}

type ApiResponse<T> = {
  success: boolean
  message: string
  data: T
}

// One small helper so every dashboard request sends the token the same way.
async function apiRequest<T>(
  path: string,
  options: { method?: string; body?: unknown } = {}
): Promise<T> {
  const token = await getAuthToken()

  const res = await fetch(`${BASE_URL}${path}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  })

  const result: ApiResponse<T> = await res.json().catch(() => ({
    success: false,
    message: "Something went wrong. Please try again.",
    data: null as T,
  }))

  if (!res.ok || !result.success) {
    throw new Error(result.message || "Something went wrong. Please try again.")
  }

  return result.data
}

// Customer rentals
export const getMyRentals = () => apiRequest<BookingData[]>("/bookings/my")

// Owner rentals for the owner's equipment
export const getOwnerRentals = () =>
  apiRequest<BookingData[]>("/bookings/owner")

// Favorites (customer only)
export const getFavorites = () => apiRequest<EquipmentData[]>("/favorites")

export const addFavorite = (equipmentId: string) =>
  apiRequest<unknown>("/favorites", {
    method: "POST",
    body: { equipmentId },
  })

export const removeFavorite = (equipmentId: string) =>
  apiRequest<unknown>(`/favorites/${encodeURIComponent(equipmentId)}`, {
    method: "DELETE",
  })

// Stripe Checkout for an existing pending booking
export const createBookingCheckout = (bookingId: string) =>
  apiRequest<{ checkoutUrl: string }>(
    `/bookings/${encodeURIComponent(bookingId)}/checkout`,
    { method: "POST" }
  )

// Verify a Stripe Checkout session after returning from Stripe
export const verifyPayment = (sessionId: string) =>
  apiRequest<BookingData>("/bookings/verify-payment", {
    method: "POST",
    body: { sessionId },
  })

// Owner analytics
export const getOwnerAnalytics = () =>
  apiRequest<OwnerAnalytics>("/owner/analytics")

// Admin
export const getAdminAnalytics = () =>
  apiRequest<AdminAnalytics>("/admin/analytics")

export const getAdminUsers = () => apiRequest<AdminUser[]>("/admin/users")

export const updateUserRole = (userId: string, role: string) =>
  apiRequest<AdminUser>(`/admin/users/${encodeURIComponent(userId)}/role`, {
    method: "PATCH",
    body: { role },
  })

export const getAdminEquipment = () =>
  apiRequest<EquipmentData[]>("/admin/equipment")

export const updateAdminEquipmentStatus = (
  equipmentId: string,
  status: "approved" | "rejected"
) =>
  apiRequest<EquipmentData>(
    `/admin/equipment/${encodeURIComponent(equipmentId)}/status`,
    { method: "PATCH", body: { status } }
  )

export type AdminEquipmentUpdate = {
  name: string
  image: string
  category: string
  price: number
  location: string
  quantity: number
  description: string
}

export const updateAdminEquipment = (
  equipmentId: string,
  update: AdminEquipmentUpdate
) =>
  apiRequest<unknown>(`/admin/equipment/${encodeURIComponent(equipmentId)}`, {
    method: "PUT",
    body: update,
  })

export const deleteAdminEquipment = (equipmentId: string) =>
  apiRequest<unknown>(`/admin/equipment/${encodeURIComponent(equipmentId)}`, {
    method: "DELETE",
  })

export const getAdminRentals = () =>
  apiRequest<BookingData[]>("/admin/rentals")
