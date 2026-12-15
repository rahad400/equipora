import Link from "next/link"
import { Plus } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function MyEquipmentHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          My Equipment
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage, monitor, and organize all your listed equipment.
        </p>
      </div>

      <Link
        href="/dashboard/owner/equipment/new"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-10 w-full rounded-xl bg-[#FF8A00] px-4 font-semibold text-[#0B1F3A] shadow-sm hover:bg-[#E67A00] sm:w-auto"
        )}
      >
        <Plus aria-hidden="true" className="size-4" />
        Add Equipment
      </Link>
    </div>
  )
}
