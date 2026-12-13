import Link from "next/link"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function MyEquipmentHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Page Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          My Equipment
        </h1>

        <p className="text-sm text-muted-foreground">
          Manage and track all your listed equipment.
        </p>
      </div>

      {/* Add Equipment Button */}
      <Button
        render={<Link href="/dashboard/owner/new" />}
        className="w-full sm:w-auto"
      >
        <Plus className="mr-2 size-4" />
        Add Equipment
      </Button>
    </div>
  )
}
