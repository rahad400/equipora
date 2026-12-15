import type { Metadata } from "next"

import { getAllEquipment } from "@/app/lib/actions/public-equipment"
import EquipmentExplorer from "./components/EquipmentExplorer"

export const metadata: Metadata = {
  title: "All Equipment",
  description:
    "Browse construction, agriculture, landscaping, and material handling equipment available for rent on Equipora.",
}

type AllEquipmentPageProps = {
  searchParams: Promise<{
    search?: string
    category?: string
    availability?: string
    rentalType?: string
    minPrice?: string
    maxPrice?: string
    sort?: string
  }>
}

const AllEquipmentPage = async ({ searchParams }: AllEquipmentPageProps) => {
  const {
    search = "",
    category = "all",
    availability = "all",
    rentalType = "all",
    minPrice = "",
    maxPrice = "",
    sort = "newest",
  } = await searchParams

  // Fetch equipment using URL search and filter values
  const equipment = await getAllEquipment({
    search,
    category,
    availability,
    rentalType,
    minPrice,
    maxPrice,
    sort,
  })

  return <EquipmentExplorer equipment={equipment} />
}

export default AllEquipmentPage
