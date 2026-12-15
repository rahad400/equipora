"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import {
  Eye,
  ImageOff,
  Layers,
  MapPin,
  Pencil,
  Tag,
  Trash2,
} from "lucide-react"

import type { EquipmentData } from "@/app/Types/equipment"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import {
  formatCategory,
  formatPrice,
  getApprovalStatusInfo,
  getStatusInfo,
} from "./equipmentFormatters"
import {
  getRentalType,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"

type MyEquipmentCardProps = {
  equipment: EquipmentData
  onDelete: (equipment: EquipmentData) => void
}

export default function MyEquipmentCard({
  equipment,
  onDelete,
}: MyEquipmentCardProps) {
  const [imageFailed, setImageFailed] = useState(false)

  const showImage = Boolean(equipment.image) && !imageFailed
  const statusInfo = getStatusInfo(equipment.availability)
  const approvalInfo = getApprovalStatusInfo(equipment.status)
  const rentalUnit = getRentalUnitLabel(getRentalType(equipment.rentalType))
  const brandAndModel = [equipment.brand, equipment.model]
    .filter(Boolean)
    .join(" · ")

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-200 hover:border-[#2563EB]/40 hover:shadow-md">
      <div className="flex flex-col sm:flex-row">
        {/* Equipment Image */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted sm:aspect-auto sm:w-56 md:w-64">
          {showImage ? (
            <Image
              src={equipment.image}
              alt={equipment.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 256px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="flex h-full min-h-44 w-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImageOff aria-hidden="true" className="size-8" />
              <span className="text-xs font-medium">No image available</span>
            </div>
          )}
        </div>

        {/* Equipment Information */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="px-2.5 py-1 text-xs">
                  <Tag aria-hidden="true" className="size-3" />
                  {formatCategory(equipment.category)}
                </Badge>

                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                    statusInfo.badgeClass
                  )}
                >
                  <span
                    className={cn("size-1.5 rounded-full", statusInfo.dotClass)}
                  />
                  {statusInfo.label}
                </span>

                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                    approvalInfo.badgeClass
                  )}
                >
                  <span
                    className={cn("size-1.5 rounded-full", approvalInfo.dotClass)}
                  />
                  {approvalInfo.label}
                </span>
              </div>

              <p className="text-lg font-bold text-[#2563EB] dark:text-[#60A5FA]">
                ${formatPrice(equipment.price)}
                <span className="ml-1 text-xs font-medium text-muted-foreground">
                  / {rentalUnit}
                </span>
              </p>
            </div>

            <div>
              <h3
                className="truncate text-lg font-semibold text-foreground"
                title={equipment.name}
              >
                {equipment.name}
              </h3>

              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {brandAndModel || "Brand & model not specified"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground sm:text-sm">
              <span className="flex min-w-0 items-center gap-1.5">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                <span className="truncate" title={equipment.location}>
                  {equipment.location || "Location not specified"}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 font-medium">
                <Layers aria-hidden="true" className="size-4 shrink-0" />
                Qty: {equipment.quantity ?? 1}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
            {equipment._id ? (
              <Link
                href={`/dashboard/owner/my-equipment/${equipment._id}`}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "h-9 rounded-lg px-3 text-xs"
                )}
              >
                <Eye aria-hidden="true" className="size-3.5" />
                View Details
              </Link>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled
                className="h-9 rounded-lg px-3 text-xs"
              >
                <Eye aria-hidden="true" className="size-3.5" />
                View Details
              </Button>
            )}

            {equipment._id ? (
              <Link
                href={`/dashboard/owner/my-equipment/${equipment._id}/edit`}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "h-9 rounded-lg px-3 text-xs"
                )}
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                Edit
              </Link>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled
                className="h-9 rounded-lg px-3 text-xs"
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                Edit
              </Button>
            )}

            <Button
              type="button"
              size="sm"
              variant="destructive"
              onClick={() => onDelete(equipment)}
              className="h-9 rounded-lg px-3 text-xs sm:ml-auto"
            >
              <Trash2 aria-hidden="true" className="size-3.5" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}
