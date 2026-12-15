import CustomerOverview from "@/app/dashboard/components/CustomerOverview"
import { getCurrentSession } from "@/app/lib/require-dashboard-role"

export const metadata = {
  title: "Customer Dashboard",
  description: "Browse equipment and follow your rental activity on Equipora.",
}

export default async function CustomerPage() {
  const session = await getCurrentSession()

  return <CustomerOverview userName={session?.user.name ?? "Customer"} />
}
