"use client"

import { useEffect } from "react"
import { toast } from "sonner"

// Shows one toast when the cancelled-payment page opens.
export default function PaymentCancelToast() {
  useEffect(() => {
    toast.info("Payment cancelled. No charge was made.")
  }, [])

  return null
}
