import Link from "next/link"
import { PackageSearch } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function EquipmentDetailsNotFound() {
  return (
    <main className="bg-background">
      <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB]">
          <PackageSearch className="size-7" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          Equipment not found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This equipment listing may have been removed, or the link is invalid.
        </p>
        <Link
          href="/all-equipment"
          className={cn(
            buttonVariants(),
            "mt-6 h-11 rounded-xl bg-[#2563EB] px-6 font-semibold text-white hover:bg-[#1D4ED8]"
          )}
        >
          Browse Equipment
        </Link>
      </div>
    </main>
  )
}
