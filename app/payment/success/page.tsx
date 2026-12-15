"use client"

import Link from "next/link"
import { Suspense, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { CircleCheck, Loader2, TriangleAlert } from "lucide-react"

import type { BookingData } from "@/app/Types/booking"
import { verifyPayment } from "@/app/lib/actions/dashboard"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")

  const [booking, setBooking] = useState<BookingData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(Boolean(sessionId))

  const verifiedSessionId = useRef<string | null>(null)

  useEffect(() => {
    if (!sessionId || verifiedSessionId.current === sessionId) {
      return
    }
    // Verify each Stripe session only once, even if this effect
    // runs again, so the toast and API call never repeat in a loop.
    verifiedSessionId.current = sessionId

    let isActive = true

    async function verify() {
      try {
        const result = await verifyPayment(sessionId as string)

        if (isActive) {
          setBooking(result)
          toast.success("Payment successful! Your booking is confirmed.")
        }
      } catch (verifyError) {
        if (isActive) {
          toast.error("We could not verify your payment yet.")
          setError(
            verifyError instanceof Error
              ? verifyError.message
              : "We could not verify your payment yet."
          )
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    verify()

    return () => {
      isActive = false
    }
  }, [sessionId])

  return (
    <main className="bg-background">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-16 text-center sm:py-24">
        {isLoading ? (
          <>
            <Loader2
              aria-hidden="true"
              className="size-12 animate-spin text-[#2563EB]"
            />
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
              Verifying your payment...
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
              Please wait a moment while we confirm your booking.
            </p>
          </>
        ) : !sessionId ? (
          <>
            <TriangleAlert
              aria-hidden="true"
              className="size-12 text-amber-500"
            />
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
              No payment session found
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
              This page needs a Stripe session to verify. If you just paid,
              check My Rentals for your booking status.
            </p>
          </>
        ) : error ? (
          <>
            <TriangleAlert
              aria-hidden="true"
              className="size-12 text-amber-500"
            />
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
              Payment verification pending
            </h1>
            <p className="mt-3 text-base text-muted-foreground">{error}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              If Stripe charged you, your booking will update shortly. Check
              My Rentals for the latest status.
            </p>
          </>
        ) : (
          <>
            <CircleCheck
              aria-hidden="true"
              className="size-12 text-emerald-500"
            />
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
              Payment successful!
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
              {booking?.equipmentName
                ? `Your rental of ${booking.equipmentName} is confirmed.`
                : "Your rental booking is confirmed."}
            </p>
            {booking && (
              <p className="mt-2 text-sm text-muted-foreground">
                Total paid: $
                {booking.totalAmount.toLocaleString("en-US")} · Payment
                status: {booking.paymentStatus}
              </p>
            )}
          </>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/customer/rentals"
            className={cn(
              buttonVariants(),
              "h-11 rounded-xl bg-[#2563EB] px-6 font-semibold text-white hover:bg-[#1D4ED8]"
            )}
          >
            View My Rentals
          </Link>
          <Link
            href="/all-equipment"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-xl px-6 font-semibold"
            )}
          >
            Browse Equipment
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="bg-background">
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-16 text-center sm:py-24">
            <Loader2
              aria-hidden="true"
              className="size-12 animate-spin text-[#2563EB]"
            />
            <p className="mt-6 text-base text-muted-foreground">
              Verifying your payment...
            </p>
          </div>
        </main>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  )
}
