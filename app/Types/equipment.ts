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
  createdAt?: string
}

export interface EquipmentApiResponse {
  success: boolean
  message: string
  data: EquipmentData[]
}


export type EquipmentFilters = {
  search?: string
  category?: string
  availability?: string
  sort?: string
}