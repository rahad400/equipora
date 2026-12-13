import type { Metadata } from "next"

import MyEquipmentHeader from "./components/MyEquipmentHeader"
import MyEquipmentList from "./components/MyEquipmentList"

export const metadata: Metadata = {
  title: "My Equipment | Equipora",
  description: "Manage, monitor, and organize all your listed equipment.",
}

export default function MyEquipmentPage() {
  // Delete API will be connected after creating the backend route
  const handleDeleteEquipment = async (equipmentId: string) => {
    "use server"

    if (!equipmentId) {
      throw new Error("Equipment ID not found.")
    }

    throw new Error("Delete functionality is not available yet.")
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <MyEquipmentHeader />

      {/* Owner Equipment Dashboard */}
      <MyEquipmentList onDelete={handleDeleteEquipment} />
    </div>
  )
}
