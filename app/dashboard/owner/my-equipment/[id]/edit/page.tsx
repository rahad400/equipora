import type { Metadata } from "next"

import EditEquipmentForm from "./components/EditEquipmentForm"

export const metadata: Metadata = {
  title: "Edit Equipment | Equipora",
  description: "Update your equipment details, pricing, and availability.",
}

type EditEquipmentPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditEquipmentPage({
  params,
}: EditEquipmentPageProps) {
  const { id } = await params

  return <EditEquipmentForm equipmentId={id} />
}
