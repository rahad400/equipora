import { requireDashboardRole } from "@/app/lib/require-dashboard-role"

export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireDashboardRole(["customer", "admin"])

  return children
}
