import OwnerRentalsTable from "@/app/dashboard/components/OwnerRentalsTable"

export const metadata = {
  title: "My Equipment Rentals",
  description: "Rentals of your equipment on Equipora.",
}

export default function OwnerRentalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">
          Customers who rented your equipment, with payment and booking status.
        </p>
      </div>

      <OwnerRentalsTable />
    </div>
  )
}
