import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"

import { getEquipmentById } from "@/app/lib/actions/public-equipment"
import { getCurrentSession, readRole } from "@/app/lib/require-dashboard-role"

import EquipmentDetails from "./components/EquipmentDetails"

type EquipmentDetailsPageProps = {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata({
  params,
}: EquipmentDetailsPageProps): Promise<Metadata> {
  const { id } = await params
  const equipment = await getEquipmentById(id).catch(() => null)

  if (!equipment) {
    return {
      title: "Equipment Details",
    }
  }

  return {
    title: equipment.name,
    description: equipment.description || "View equipment details on Equipora.",
  }
}

export default async function EquipmentDetailsPage({
  params,
}: EquipmentDetailsPageProps) {
  const { id } = await params
  const requestedPath = `/equipment/${id}`

  // Load the session and the equipment at the same time so the page
  // does not wait for one request to finish before starting the next.
  const [session, equipment] = await Promise.all([
    getCurrentSession(),
    getEquipmentById(id),
  ])

  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(requestedPath)}`)
  }

  if (!equipment) {
    notFound()
  }

  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <EquipmentDetails
          equipment={equipment}
          role={readRole(session.user.role)}
          customerName={session.user.name ?? ""}
        />
      </div>
    </main>
  )
}
