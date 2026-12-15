import type { Metadata } from "next"
import Link from "next/link"
import { CircleX } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import PaymentCancelToast from "./PaymentCancelToast"

export const metadata: Metadata = {
  title: "Payment Cancelled",
  description: "Your Equipora payment was cancelled.",
}

export default function PaymentCancelPage() {
  return (
    <main className="bg-background">
      <PaymentCancelToast />
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-16 text-center sm:py-24">
        <CircleX aria-hidden="true" className="size-12 text-rose-500" />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
          Payment cancelled
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          No charge was made. Your booking is saved as pending, and you can
          complete the payment anytime from My Rentals.
        </p>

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
