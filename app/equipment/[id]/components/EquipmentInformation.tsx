import {
  FileText,
  Layers,
  MapPin,
  ShieldCheck,
  Tag,
  Wallet,
} from "lucide-react"

import type { EquipmentData } from "@/app/Types/equipment"
import {
  formatCategory,
  formatCondition,
  formatPrice,
  getStatusInfo,
} from "@/app/dashboard/owner/my-equipment/components/equipmentFormatters"
import {
  getRentalType,
  getRentalTypeLabel,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import { cn } from "@/lib/utils"

type EquipmentInformationProps = {
  equipment: EquipmentData
}

export default function EquipmentInformation({
  equipment,
}: EquipmentInformationProps) {
  const statusInfo = getStatusInfo(equipment.availability)
  const rentalType = getRentalType(equipment.rentalType)
  const unitLabel = getRentalUnitLabel(rentalType)
  const rentalTerms =
    equipment.rentalTerms?.trim() ||
    "The renter is responsible for using the equipment safely, returning it on time, and covering damage beyond normal wear. Pickup or delivery details are confirmed after payment."

  const details = [
    {
      label: "Category",
      value: formatCategory(equipment.category),
      icon: Tag,
    },
    {
      label: "Location",
      value: equipment.location || "Not provided",
      icon: MapPin,
    },
    {
      label: "Brand",
      value: equipment.brand || "Not provided",
      icon: Layers,
    },
    {
      label: "Model",
      value: equipment.model || "Not provided",
      icon: Layers,
    },
    {
      label: "Condition",
      value: formatCondition(equipment.condition),
      icon: ShieldCheck,
    },
    {
      label: "Rental type",
      value: getRentalTypeLabel(rentalType),
      icon: Wallet,
    },
  ]

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
            statusInfo.badgeClass
          )}
        >
          <span className={cn("size-1.5 rounded-full", statusInfo.dotClass)} />
          {statusInfo.label}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
          {equipment.quantity} available
        </span>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {equipment.name}
        </h1>
        <p className="mt-3 text-3xl font-bold text-[#2563EB] dark:text-[#60A5FA]">
          ${formatPrice(equipment.price)}
          <span className="ml-2 text-sm font-medium text-muted-foreground">
            / {unitLabel}
          </span>
        </p>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-foreground">Description</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
          {equipment.description || "No description was provided for this equipment."}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {details.map((detail) => {
          const Icon = detail.icon

          return (
            <div
              key={detail.label}
              className="rounded-xl border border-border bg-card p-4"
            >
              <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Icon aria-hidden="true" className="size-3.5" />
                {detail.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {detail.value}
              </p>
            </div>
          )
        })}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FileText aria-hidden="true" className="size-4" />
          Rental terms
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {rentalTerms}
        </p>
      </div>
    </section>
  )
}
