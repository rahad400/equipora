import CustomerRentalsTable from "@/app/dashboard/components/CustomerRentalsTable"

export const metadata = {
  title: "My Rentals",
  description: "Your Equipora rental bookings and payment status.",
}

export default function CustomerRentalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">
          All of your rental bookings. Pay for pending bookings here.
        </p>
      </div>

      <CustomerRentalsTable />
    </div>
  )
}
