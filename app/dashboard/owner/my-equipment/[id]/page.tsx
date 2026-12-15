import type { Metadata } from "next"

import MyEquipmentDetails from "./components/MyEquipmentDetails"

export const metadata: Metadata = {
  title: "Equipment Details",
  description: "View details and specifications for your listed equipment.",
}

type EquipmentDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function EquipmentDetailsPage({
  params,
}: EquipmentDetailsPageProps) {
  const { id } = await params

  return <MyEquipmentDetails equipmentId={id} />
}
