import ProfileForm from "@/app/dashboard/components/ProfileForm"
import { requireDashboardRole } from "@/app/lib/require-dashboard-role"

export default async function CustomerProfilePage() {
  await requireDashboardRole(["customer"])

  return <ProfileForm />
}
