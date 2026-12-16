import AdminUsersTable from "@/app/dashboard/components/AdminUsersTable"

export const metadata = {
  title: "All Users",
  description: "Manage Equipora user roles.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <AdminUsersTable />
    </div>
  )
}
