export type BookingPaymentStatus = "pending" | "paid" | "cancelled"

export interface CreateBookingInput {
  equipmentId: string
  startDate: string
  endDate: string
  quantity: number
  customerName: string
  phoneNumber: string
  deliveryAddress: string
  notes: string
}

export interface BookingData {
  _id: string
  equipmentId: string
  equipmentName?: string
  customerName?: string
  customerEmail?: string
  ownerName?: string
  ownerEmail?: string
  phoneNumber?: string
  deliveryAddress?: string
  notes?: string
  startDate: string
  endDate: string
  quantity: number
  rentalType: string
  dayCount: number
  billingUnits: number
  unitPrice: number
  totalAmount: number
  paymentStatus: BookingPaymentStatus
  status: string
  createdAt?: string
  // Present on the create-booking response when Stripe Checkout is ready.
  checkoutUrl?: string | null
  stripeConfigured?: boolean
}

export interface BookingApiResponse {
  success: boolean
  message: string
  data: BookingData | null
}
