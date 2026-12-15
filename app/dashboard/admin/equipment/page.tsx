import { Package } from "lucide-react"

import AdminEquipmentTable from "@/app/dashboard/components/AdminEquipmentTable"

export const metadata = {
  title: "All Equipment",
  description: "Approve, reject, or delete Equipora equipment listings.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 border-l-4 border-[#2563EB] pl-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
          <Package aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Equipment
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review listings and approve, reject, edit, or delete them.
          </p>
        </div>
      </div>

      <AdminEquipmentTable />
    </div>
  )
}
