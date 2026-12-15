import type {
  EquipmentApiResponse,
  EquipmentData,
  EquipmentFilters,
  SingleEquipmentApiResponse,
} from "@/app/Types/equipment"

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, "") || ""

if (!BASE_URL) {
  throw new Error("Missing NEXT_PUBLIC_SERVER_URL environment variable.")
}

// Public equipment list. This file does not import the auth client so
// server pages can call it without pulling in browser-only auth code.
export const getAllEquipment = async ({
  search = "",
  category = "all",
  availability = "all",
  rentalType = "all",
  minPrice = "",
  maxPrice = "",
  sort = "newest",
  limit,
  page,
}: EquipmentFilters = {}): Promise<EquipmentData[]> => {
  const params = new URLSearchParams({
    search,
    category,
    availability,
    sort,
  })

  if (rentalType && rentalType !== "all") {
    params.set("rentalType", rentalType)
  }

  if (minPrice) {
    params.set("minPrice", minPrice)
  }

  if (maxPrice) {
    params.set("maxPrice", maxPrice)
  }

  if (limit) {
    params.set("limit", String(limit))
  }

  if (page) {
    params.set("page", String(page))
  }

  const res = await fetch(`${BASE_URL}/equipment?${params.toString()}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Unable to load equipment right now.")
  }

  const result: EquipmentApiResponse = await res.json()

  if (!result.success) {
    throw new Error(result.message || "Unable to load equipment right now.")
  }

  return result.data ?? []
}

export const getEquipmentById = async (
  equipmentId: string
): Promise<EquipmentData | null> => {
  const res = await fetch(
    `${BASE_URL}/equipment/${encodeURIComponent(equipmentId)}`,
    {
      cache: "no-store",
    }
  )

  if (res.status === 404) {
    return null
  }

  if (res.status === 400) {
    return null
  }

  if (!res.ok) {
    throw new Error("Unable to load equipment details right now.")
  }

  const result: SingleEquipmentApiResponse = await res.json()

  if (!result.success) {
    throw new Error(
      result.message || "Unable to load equipment details right now."
    )
  }

  return result.data ?? null
}
