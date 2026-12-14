import { requireDashboardRole } from "@/app/lib/require-dashboard-role"

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireDashboardRole(["owner", "admin"])

  return children
}
