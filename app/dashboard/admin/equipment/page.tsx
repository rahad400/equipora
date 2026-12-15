import AdminEquipmentTable from "@/app/dashboard/components/AdminEquipmentTable"

export const metadata = {
  title: "All Equipment",
  description: "Approve, reject, or delete Equipora equipment listings.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          All Equipment
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Review listings and approve or reject them.</p>
      </div>

      <AdminEquipmentTable />
    </div>
  )
}
