import type { Metadata } from "next"

import MyEquipmentHeader from "./components/MyEquipmentHeader"
import MyEquipmentList from "./components/MyEquipmentList"

export const metadata: Metadata = {
  title: "My Equipment | Equipora",
  description: "Manage, monitor, and organize all your listed equipment.",
}

export default function MyEquipmentPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <MyEquipmentHeader />

      {/* Owner Equipment Dashboard */}
      <MyEquipmentList />
    </div>
  )
}
