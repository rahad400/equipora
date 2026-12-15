"use client"

import { useEffect, useRef } from "react"
import { toast } from "sonner"

// Shows one toast when the cancelled-payment page opens. The ref
// guard stops a double toast if the effect runs twice.
export default function PaymentCancelToast() {
  const toastShown = useRef(false)

  useEffect(() => {
    if (toastShown.current) {
      return
    }
    toastShown.current = true
    toast.info("Payment cancelled. No charge was made.")
  }, [])

  return null
}
