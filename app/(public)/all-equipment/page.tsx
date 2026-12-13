import type { Metadata } from "next"

import { getAllEquipment } from "@/app/lib/actions/actions"
import EquipmentExplorer from "./components/EquipmentExplorer"

export const metadata: Metadata = {
  title: "All Equipment | Equipora",
  description:
    "Browse construction, agriculture, landscaping, and material handling equipment available for rent on Equipora.",
}

type AllEquipmentPageProps = {
  searchParams: Promise<{
    search?: string
  }>
}

const AllEquipmentPage = async ({ searchParams }: AllEquipmentPageProps) => {
  const { search = "" } = await searchParams

  const equipment = await getAllEquipment(search)

  return <EquipmentExplorer equipment={equipment} />
}

export default AllEquipmentPage
