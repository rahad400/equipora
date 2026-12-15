import { Users } from "lucide-react"

import AdminUsersTable from "@/app/dashboard/components/AdminUsersTable"

export const metadata = {
  title: "All Users",
  description: "Manage Equipora user roles.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 border-l-4 border-[#2563EB] pl-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
          <Users aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Users
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every registered user. Search, filter by role, or change a role with
            the dropdown.
          </p>
        </div>
      </div>

      <AdminUsersTable />
    </div>
  )
}
