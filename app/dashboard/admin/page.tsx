export const metadata = {
  title: "Admin Dashboard | Equipora",
  description: "Review Equipora users, equipment, and rentals.",
}

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Admin Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          User, equipment, and rental management tools are planned and are not
          connected yet.
        </p>
      </div>
    </div>
  )
}
