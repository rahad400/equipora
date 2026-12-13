import type { Metadata } from "next"

import { getAllEquipment } from "@/app/lib/actions/actions"
import EquipmentExplorer from "./components/EquipmentExplorer"

export const metadata: Metadata = {
  title: "All Equipment | Equipora",
  description:
    "Browse construction, agriculture, landscaping, and material handling equipment available for rent on Equipora.",
}

const AllEquipmentPage = async () => {
  const equipment = await getAllEquipment()

  return <EquipmentExplorer equipment={equipment} />
}

export default AllEquipmentPage
