import FavoritesTable from "@/app/dashboard/components/FavoritesTable"

export const metadata = {
  title: "My Favorites",
  description: "Equipment you saved on Equipora.",
}

export default function CustomerFavoritesPage() {
  return (
    <div className="space-y-6">
      <FavoritesTable />
    </div>
  )
}
