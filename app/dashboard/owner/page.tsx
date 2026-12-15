import Link from "next/link"
import { Plus } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import MyEquipmentList from "./my-equipment/components/MyEquipmentList"
import OwnerAnalyticsSection from "@/app/dashboard/components/OwnerAnalyticsSection"

export const metadata = {
  title: "Owner Dashboard",
  description: "Manage your equipment listings and rentals on Equipora.",
}

export default function OwnerDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Owner Overview
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and monitor all of your equipment listings.
          </p>
        </div>

        <Link
          href="/dashboard/owner/equipment/new"
          className={cn(
            buttonVariants(),
            "h-10 gap-2 rounded-xl bg-[#2563EB] px-4 font-semibold text-white hover:bg-[#1D4ED8]"
          )}
        >
          <Plus aria-hidden="true" className="size-4" />
          Add Equipment
        </Link>
      </div>

      <OwnerAnalyticsSection />

      <MyEquipmentList />
    </div>
  )
}
