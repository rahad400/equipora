import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Customer Dashboard | Equipora",
  description: "Browse equipment and follow your rental activity on Equipora.",
}

export default function CustomerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Customer Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Find equipment for your next project. Booking, favorites, and profile
          editing will appear here in a later update.
        </p>
      </div>

      <Link
        href="/all-equipment"
        className={cn(
          buttonVariants(),
          "h-10 rounded-xl bg-[#2563EB] px-4 font-semibold text-white hover:bg-[#1D4ED8]"
        )}
      >
        Browse Equipment
      </Link>
    </div>
  )
}
