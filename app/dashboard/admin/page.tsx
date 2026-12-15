import AdminOverview from "@/app/dashboard/components/AdminOverview"
import { getCurrentSession } from "@/app/lib/require-dashboard-role"

export const metadata = {
  title: "Admin Dashboard",
  description: "Review Equipora users, equipment, and rentals.",
}

export default async function AdminPage() {
  const session = await getCurrentSession()

  return <AdminOverview userName={session?.user.name ?? "Admin"} />
}
