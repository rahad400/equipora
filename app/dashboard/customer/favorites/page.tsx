import FavoritesTable from "@/app/dashboard/components/FavoritesTable"

export const metadata = {
  title: "My Favorites",
  description: "Equipment you saved on Equipora.",
}

export default function CustomerFavoritesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">
          Equipment you saved for later.
        </p>
      </div>

      <FavoritesTable />
    </div>
  )
}
