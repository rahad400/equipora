import { ClipboardList } from "lucide-react"

import AdminRentalsTable from "@/app/dashboard/components/AdminRentalsTable"

export const metadata = {
  title: "All Rentals",
  description: "Monitor all Equipora rental bookings.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 border-l-4 border-[#2563EB] pl-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
          <ClipboardList aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Rentals
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every rental booking on the platform. Open a booking to see full
            details.
          </p>
        </div>
      </div>

      <AdminRentalsTable />
    </div>
  )
}
