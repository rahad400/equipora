import Link from "next/link"
import { Plus } from "lucide-react"

import OwnerAnalyticsSection from "@/app/dashboard/components/OwnerAnalyticsSection"
import { getCurrentSession } from "@/app/lib/require-dashboard-role"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import MyEquipmentList from "./my-equipment/components/MyEquipmentList"

export const metadata = {
  title: "Owner Dashboard",
  description: "Manage your equipment listings and rentals on Equipora.",
}

export default async function OwnerDashboardPage() {
  const session = await getCurrentSession()

  return (
    <div className="space-y-6">
      <OwnerAnalyticsSection userName={session?.user.name ?? "Owner"}>
        <Link
          href="/dashboard/owner/equipment/new"
          className={cn(
            buttonVariants(),
            "h-10 gap-2 rounded-full bg-[#FF8A00] px-4 font-semibold text-[#0B1F3A] hover:bg-[#FF9A26]"
          )}
        >
          <Plus aria-hidden="true" className="size-4" />
          Add Equipment
        </Link>
      </OwnerAnalyticsSection>

      <MyEquipmentList />
    </div>
  )
}
