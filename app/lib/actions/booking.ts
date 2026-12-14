import type {
  BookingApiResponse,
  BookingData,
  CreateBookingInput,
} from "@/app/Types/booking"
import { authClient } from "@/app/lib/client-auth"

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, "") || ""

if (!BASE_URL) {
  throw new Error("Missing NEXT_PUBLIC_SERVER_URL environment variable.")
}

const getAuthToken = async () => {
  const { data, error } = await authClient.token()

  if (error || !data?.token) {
    throw new Error("Authentication token not found. Please sign in again.")
  }

  return data.token
}

export const createBooking = async (
  bookingInput: CreateBookingInput
): Promise<BookingData> => {
  const token = await getAuthToken()

  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(bookingInput),
  })

  const result: BookingApiResponse = await res.json()

  if (!res.ok || !result.success || !result.data) {
    throw new Error(result.message || "Unable to create this booking.")
  }

  return result.data
}