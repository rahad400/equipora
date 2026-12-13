
import type { Metadata } from "next"

import { getAllEquipment } from "@/app/lib/actions/actions"

import MyEquipmentHeader from "./components/MyEquipmentHeader"
import MyEquipmentList from "./components/MyEquipmentList"
import EmptyEquipment from "./components/EmptyEquipment"

export const metadata: Metadata = {
  title: "My Equipment | Equipora",
  description: "Manage your listed equipment on Equipora.",
}

export default async function MyEquipmentPage() {
  // Fetch all equipment from the backend
  const equipment = await getAllEquipment()

  // Delete API will be connected after creating the backend route
  const handleDeleteEquipment = async (equipmentId: string) => {
    "use server"

    if (!equipmentId) {
      throw new Error("Equipment ID not found.")
    }

    throw new Error("Delete functionality is not available yet.")
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <MyEquipmentHeader />

      {/* Equipment List */}
      {equipment.length > 0 ? (
        <MyEquipmentList
          equipment={equipment}
          onDelete={handleDeleteEquipment}
        />
      ) : (
        <EmptyEquipment />
      )}
    </div>
  )
}
