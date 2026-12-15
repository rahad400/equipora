import AdminUsersTable from "@/app/dashboard/components/AdminUsersTable"

export const metadata = {
  title: "All Users",
  description: "Manage Equipora user roles.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          All Users
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Every registered user. Change a role with the dropdown.</p>
      </div>

      <AdminUsersTable />
    </div>
  )
}
