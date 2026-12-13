import Link from "next/link"
import { PackageSearch, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function EmptyEquipment() {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-5 py-10 text-center">
      {/* Empty Icon */}
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-muted">
        <PackageSearch className="size-8 text-muted-foreground" />
      </div>

      {/* Empty Message */}
      <h3 className="text-lg font-semibold text-foreground">
        No Equipment Listed Yet
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        You haven't added any equipment yet. Start listing your equipment and
        make it available for customers to rent.
      </p>

      {/* Add Equipment Button */}
      <Button render={<Link href="/dashboard/owner/new" />} className="mt-6">
        <Plus className="mr-2 size-4" />
        Add Your First Equipment
      </Button>
    </div>
  )
}
