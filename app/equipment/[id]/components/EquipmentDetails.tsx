import type { EquipmentData } from "@/app/Types/equipment"
import type { AppRole } from "@/app/lib/require-dashboard-role"

import EquipmentImageGallery from "./EquipmentImageGallery"
import EquipmentInformation from "./EquipmentInformation"
import EquipmentOwnerInformation from "./EquipmentOwnerInformation"
import RentalBookingCard from "./RentalBookingCard"

type EquipmentDetailsProps = {
  equipment: EquipmentData
  role: AppRole
  customerName: string
}

export default function EquipmentDetails({
  equipment,
  role,
  customerName,
}: EquipmentDetailsProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.9fr)]">
      <div className="space-y-6">
        <EquipmentImageGallery image={equipment.image} name={equipment.name} />
        <EquipmentInformation equipment={equipment} />
        <EquipmentOwnerInformation
          ownerName={equipment.owner?.name || "Equipment Owner"}
        />
      </div>

      <RentalBookingCard
        equipment={equipment}
        role={role}
        customerName={customerName}
      />
    </div>
  )
}
