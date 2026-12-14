"use client"

import Image from "next/image"
import Link from "next/link"
import { memo, useState } from "react"
import { ImageOff, MapPin, Tag } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { EquipmentData } from "@/app/Types/equipment"
import {
  getRentalType,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"

const categoryLabels: Record<string, string> = {
  construction: "Construction",
  agriculture: "Agriculture",
  landscaping: "Landscaping",
  "material-handling": "Material Handling",
  other: "Other",
}

function formatLabel(value: string, labels: Record<string, string>) {
  const key = value?.toLowerCase() ?? ""

  if (labels[key]) return labels[key]

  return key
    ? key.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Not specified"
}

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

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-background/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm">
          <Tag className="size-3" aria-hidden="true" />
          {formatLabel(equipment.category, categoryLabels)}
        </span>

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
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div>
          <h3
            className="line-clamp-1 text-base font-semibold text-foreground"
            title={equipment.name}
          >
            {equipment.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
            {[equipment.brand, equipment.model].filter(Boolean).join(" · ") ||
              "Brand and model not provided"}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3">
          <p className="shrink-0 text-lg font-bold text-[#2563EB] dark:text-[#60A5FA]">
            $ {formatPrice(equipment.price)}
            <span className="ml-1 text-xs font-medium text-muted-foreground">
              / {rentalUnit}
            </span>
          </p>

          <span className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate" title={equipment.location}>
              {equipment.location || "Location not provided"}
            </span>
          </span>
        </div>

        {equipment._id ? (
          <Link
            href={`/equipment/${equipment._id}`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "mt-auto h-10 w-full rounded-xl border-[#2563EB]/30 text-[#2563EB] hover:bg-accent hover:text-[#1D4ED8] dark:border-[#2563EB]/50 dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            )}
          >
            View Details
          </Link>
        ) : (
          <Button
            type="button"
            disabled
            variant="outline"
            className="mt-auto h-10 w-full rounded-xl"
          >
            View Details
          </Button>
        )}
      </div>
    </article>
  )
})

export default EquipmentCard
