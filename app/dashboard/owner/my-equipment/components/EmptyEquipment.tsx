import Link from "next/link"
import { PackageSearch, Plus } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function EmptyEquipment() {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-sm">
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#142D4E]/10 text-[#142D4E] dark:bg-white/10 dark:text-white">
        <PackageSearch aria-hidden="true" className="size-8" />
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        No Equipment Listed Yet
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        Start growing your rental business by adding your first equipment.
      </p>

      <Link
        href="/dashboard/owner/equipment/new"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-6 h-10 rounded-xl bg-[#FF8A00] px-5 font-semibold text-[#0B1F3A] shadow-sm hover:bg-[#E67A00]"
        )}
      >
        <Plus aria-hidden="true" className="size-4" />
        Add Equipment
      </Link>
    </div>
  )
}
