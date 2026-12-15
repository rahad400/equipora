import OwnerRentalsTable from "@/app/dashboard/components/OwnerRentalsTable"

export const metadata = {
  title: "My Equipment Rentals",
  description: "Rentals of your equipment on Equipora.",
}

export default function OwnerRentalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-[#C26200] uppercase dark:text-[#FF8A00]">
          Owner rentals
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          My Equipment Rentals
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Customers who rented your equipment, with payment and booking status.
        </p>
      </div>

      <OwnerRentalsTable />
    </div>
  )
}
