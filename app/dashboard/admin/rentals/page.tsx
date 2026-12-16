import AdminRentalsTable from "@/app/dashboard/components/AdminRentalsTable"

export const metadata = {
  title: "All Rentals",
  description: "Monitor all Equipora rental bookings.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <AdminRentalsTable />
    </div>
  )
}
