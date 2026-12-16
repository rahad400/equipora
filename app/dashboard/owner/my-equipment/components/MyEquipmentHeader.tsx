import Link from "next/link"
import { Plus } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function MyEquipmentHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-end">

      <Link
        href="/dashboard/owner/equipment/new"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-10 w-full rounded-xl bg-[#2563EB] px-4 font-semibold text-white shadow-sm hover:bg-[#1D4ED8] sm:w-auto"
        )}
      >
        <Plus aria-hidden="true" className="size-4" />
        Add Equipment
      </Link>
    </div>
  )
}
