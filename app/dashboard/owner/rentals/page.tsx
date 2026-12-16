import OwnerRentalsTable from "@/app/dashboard/components/OwnerRentalsTable"

export const metadata = {
  title: "My Equipment Rentals",
  description: "Rentals of your equipment on Equipora.",
}

export default function OwnerRentalsPage() {
  return (
    <div className="space-y-6">
      <OwnerRentalsTable />
    </div>
  )
}
