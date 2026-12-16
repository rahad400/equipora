import AdminEquipmentTable from "@/app/dashboard/components/AdminEquipmentTable"

export const metadata = {
  title: "All Equipment",
  description: "Approve, reject, or delete Equipora equipment listings.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <AdminEquipmentTable />
    </div>
  )
}
