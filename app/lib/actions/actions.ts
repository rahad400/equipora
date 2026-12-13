import type {
  EquipmentApiResponse,
  EquipmentData,
  EquipmentFilters,
  SingleEquipmentApiResponse,
} from "@/app/Types/equipment"

import { authClient } from "@/app/lib/client-auth"

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000"

// Get JWT token from Better Auth
const getAuthToken = async () => {
  const { data, error } = await authClient.token()

  if (error || !data?.token) {
    throw new Error("Authentication token not found. Please sign in again.")
  }

  return data.token
}

// Create new equipment
export const createEquipment = async (equipmentData: EquipmentData) => {
  const token = await getAuthToken()

  const res = await fetch(`${BASE_URL}/owner/create/equipment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(equipmentData),
  })

  if (!res.ok) {
    throw new Error("Unable to create equipment.")
  }

  return res.json()
}

// Get all equipment with search and filters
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

// Get equipment posted by the logged-in owner with search and filters
export const getMyEquipment = async ({
  search = "",
  category = "all",
  availability = "all",
  sort = "newest",
}: EquipmentFilters = {}): Promise<EquipmentData[]> => {
  const token = await getAuthToken()

  const params = new URLSearchParams({
    search,
    category,
    availability,
    sort,
  })

  const res = await fetch(
    `${BASE_URL}/owner/create/equipment/my-equipment?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  )

  if (!res.ok) {
    throw new Error("Unable to load your equipment right now.")
  }

  const result: EquipmentApiResponse = await res.json()

  if (!result.success) {
    throw new Error(
      result.message || "Unable to load your equipment right now."
    )
  }

  return result.data ?? []
}

// Get a single equipment item posted by the logged-in owner
export const getMyEquipmentById = async (
  equipmentId: string
): Promise<EquipmentData | null> => {
  const token = await getAuthToken()

  const res = await fetch(
    `${BASE_URL}/owner/create/equipment/my-equipment/${encodeURIComponent(equipmentId)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  )

  if (res.status === 404) {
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

// Update equipment belonging to the logged-in owner
export const updateEquipment = async (
  equipmentId: string,
  equipmentData: Partial<EquipmentData>
) => {
  const token = await getAuthToken()

  const res = await fetch(
    `${BASE_URL}/owner/create/equipment/${encodeURIComponent(equipmentId)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(equipmentData),
    }
  )

  const result = await res.json()

  if (!res.ok || !result.success) {
    throw new Error(result.message || "Unable to update equipment.")
  }

  return result
}
