import FavoritesTable from "@/app/dashboard/components/FavoritesTable"

export const metadata = {
  title: "My Favorites",
  description: "Equipment you saved on Equipora.",
}

export default function CustomerFavoritesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#93C5FD]">
          Saved equipment
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          My Favorites
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Equipment you saved for later.
        </p>
      </div>

      <FavoritesTable />
    </div>
  )
}
