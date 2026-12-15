export interface EquipmentOwnerInfo {
  name: string
  email?: string
}

export type EquipmentStatus = "pending" | "approved" | "rejected"

export interface EquipmentData {
  _id?: string
  name: string
  description: string
  brand: string
  model: string
  category: string
  price: number
  location: string
  availability: string
  condition: string
  quantity: number
  image: string
  rentalType?: string
  rentalTerms?: string
  status?: EquipmentStatus
  owner?: EquipmentOwnerInfo
  createdAt?: string
  updatedAt?: string
}

export interface EquipmentApiResponse {
  success: boolean
  message: string
  data: EquipmentData[]
  total?: number
  page?: number
  limit?: number
}

export interface SingleEquipmentApiResponse {
  success: boolean
  message: string
  data: EquipmentData | null
}


export type EquipmentFilters = {
  search?: string
  category?: string
  availability?: string
  rentalType?: string
  minPrice?: string
  maxPrice?: string
  sort?: string
  limit?: number
  page?: number
}