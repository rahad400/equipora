"use client"

import Image from "next/image"
import Link from "next/link"
import { memo, useState } from "react"
import { Heart, ImageOff, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { EquipmentData } from "@/app/Types/equipment"
import { getCategoryLabel } from "@/app/lib/categories"
import {
  getRentalType,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"


function formatPrice(price: number) {
  const safePrice = Number.isFinite(price) ? price : 0
  return new Intl.NumberFormat("en-US").format(safePrice)
}

const EquipmentCard = memo(function EquipmentCard({
  equipment,
}: {
  equipment: EquipmentData
}) {
  const [imageFailed, setImageFailed] = useState(false)

  const isAvailable = equipment.availability?.toLowerCase() === "available"
  const showImage = Boolean(equipment.image) && !imageFailed
  const rentalUnit = getRentalUnitLabel(getRentalType(equipment.rentalType))

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {showImage ? (
          <Image
            src={equipment.image}
            alt={equipment.name}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff className="size-8" aria-hidden="true" />
            <span className="text-xs font-medium">No image available</span>
          </div>
        )}

        <span
          className={cn(
            "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border bg-background/95 px-2.5 py-1 text-xs font-semibold shadow-sm",
            isAvailable
              ? "border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/30 text-rose-700 dark:text-rose-300"
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              isAvailable ? "bg-emerald-500" : "bg-rose-500"
            )}
          />
          {isAvailable ? "Available" : "Unavailable"}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h3
          className="line-clamp-1 text-base font-semibold text-foreground"
          title={equipment.name}
        >
          {equipment.name}
        </h3>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {getCategoryLabel(equipment.category)}
        </p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate" title={equipment.location}>
            {equipment.location || "Location not provided"}
          </span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">
            {equipment.quantity} available
          </span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/70 pt-3">
          <p className="shrink-0 text-base font-bold whitespace-nowrap text-foreground sm:text-lg">
            ${formatPrice(equipment.price)}
            <span className="ml-1 text-xs font-medium text-muted-foreground">
              /{rentalUnit}
            </span>
          </p>

          <span className="flex items-center gap-2">
            {equipment._id ? (
              <>
                <Link
                  href={`/equipment/${equipment._id}`}
                  className="inline-flex h-9 shrink-0 items-center rounded-full bg-[#2563EB] px-3.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                >
                  View Details
                </Link>
                <Link
                  href={`/equipment/${equipment._id}`}
                  aria-label={`Save ${equipment.name} to favorites`}
                  title="View to save to favorites"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
                >
                  <Heart aria-hidden="true" className="size-4" />
                </Link>
              </>
            ) : (
              <Button
                type="button"
                disabled
                variant="outline"
                className="h-9 shrink-0 rounded-full whitespace-nowrap"
              >
                View Details
              </Button>
            )}
          </span>
        </div>
      </div>
    </article>
  )
})

export default EquipmentCard
