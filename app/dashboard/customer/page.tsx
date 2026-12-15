import CustomerOverview from "@/app/dashboard/components/CustomerOverview"

export const metadata = {
  title: "Customer Dashboard",
  description: "Browse equipment and follow your rental activity on Equipora.",
}

export default function CustomerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Customer Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your rentals, favorites, and spending in one place.
        </p>
      </div>

      <CustomerOverview />
    </div>
  )
}
