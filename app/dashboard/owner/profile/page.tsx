import ProfileForm from "@/app/dashboard/components/ProfileForm"
import { requireDashboardRole } from "@/app/lib/require-dashboard-role"

export default async function OwnerProfilePage() {
  await requireDashboardRole(["owner"])

  return <ProfileForm />
}
