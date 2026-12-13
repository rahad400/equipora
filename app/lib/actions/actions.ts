import type {
  EquipmentApiResponse,
  EquipmentData,
  EquipmentFilters,
} from "@/app/Types/equipment"

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000"

export const createEquipment = async (equipmentData: EquipmentData) => {
  // Implementation for creating equipment
  const res = await fetch(`${BASE_URL}/owner/create/equipment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(equipmentData),
  })

  return res.json()
}

export const getAllEquipment = async ({
  search = "",
  category = "all",
  availability = "all",
  sort = "newest",
}: EquipmentFilters = {}): Promise<EquipmentData[]> => {
  const params = new URLSearchParams({
    search,
    category,
    availability,
    sort,
  })

  const res = await fetch(
    `${BASE_URL}/owner/create/equipment?${params.toString()}`,
    {
      cache: "no-store",
    }
  )

  if (!res.ok) {
    throw new Error("Unable to load equipment right now.")
  }

  const result: EquipmentApiResponse = await res.json()

  if (!result.success) {
    throw new Error(result.message || "Unable to load equipment right now.")
  }

  return result.data ?? []
}
