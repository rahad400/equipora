import AdminRentalsTable from "@/app/dashboard/components/AdminRentalsTable"

export const metadata = {
  title: "All Rentals",
  description: "Monitor all Equipora rental bookings.",
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          All Rentals
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Every rental booking on the platform.</p>
      </div>

      <AdminRentalsTable />
    </div>
  )
}
