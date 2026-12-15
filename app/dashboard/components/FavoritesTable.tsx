"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { Eye, Heart, ImageOff, Loader2, MapPin, Tag, Trash2 } from "lucide-react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import {
  DashboardError,
  DashboardLoading,
  formatMoney,
} from "@/app/dashboard/components/dashboard-ui"
import { getFavorites, removeFavorite } from "@/app/lib/actions/dashboard"
import { getCategoryLabel } from "@/app/lib/categories"
import {
  getRentalType,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Availability badge colors, matching the owner equipment cards.
function getAvailabilityInfo(availability: string) {
  const key = availability?.toLowerCase() ?? ""

  if (key === "available") {
    return {
      label: "Available",
      badgeClass:
        "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      dotClass: "bg-emerald-500",
    }
  }

  if (key === "rented") {
    return {
      label: "Rented",
      badgeClass:
        "border-[#142D4E]/30 bg-[#142D4E]/10 text-[#142D4E] dark:border-white/30 dark:bg-white/10 dark:text-white",
      dotClass: "bg-[#FF8A00]",
    }
  }

  if (key === "maintenance") {
    return {
      label: "Maintenance",
      badgeClass:
        "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      dotClass: "bg-amber-500",
    }
  }

  return {
    label: availability || "Unavailable",
    badgeClass:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    dotClass: "bg-rose-500",
  }
}

export default function FavoritesTable() {
  const [favorites, setFavorites] = useState<EquipmentData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [removingId, setRemovingId] = useState<string | null>(null)

  const loadFavorites = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setFavorites(await getFavorites())
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your favorites right now."
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      await loadFavorites()
    }

    load()
  }, [loadFavorites])

  async function handleRemove(equipmentId?: string) {
    if (!equipmentId || removingId) return

    try {
      setRemovingId(equipmentId)
      await removeFavorite(equipmentId)
      setFavorites((current) =>
        current.filter((item) => item._id !== equipmentId)
      )
      toast.success("Removed from your favorites.")
    } catch (removeError) {
      toast.error(
        removeError instanceof Error
          ? removeError.message
          : "Unable to remove this favorite."
      )
    } finally {
      setRemovingId(null)
    }
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadFavorites} />
  }

  if (favorites.length === 0) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-sm">
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#FF8A00]/10 text-[#C26200] dark:text-[#FF8A00]">
          <Heart aria-hidden="true" className="size-8" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          No Favorites Yet
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          You have not saved any favorite equipment yet. Browse equipment and
          tap the heart to save it here.
        </p>

        <Link
          href="/all-equipment"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-6 h-10 rounded-xl bg-[#FF8A00] px-5 font-semibold text-[#0B1F3A] shadow-sm hover:bg-[#E67A00]"
          )}
        >
          Browse Equipment
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">
          {favorites.length}
        </span>{" "}
        saved {favorites.length === 1 ? "item" : "items"}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {favorites.map((item) => (
          <FavoriteCard
            key={item._id ?? item.name}
            equipment={item}
            isRemoving={removingId === item._id}
            isRemoveDisabled={removingId !== null}
            onRemove={() => handleRemove(item._id)}
          />
        ))}
      </div>
    </div>
  )
}

function FavoriteCard({
  equipment,
  isRemoving,
  isRemoveDisabled,
  onRemove,
}: {
  equipment: EquipmentData
  isRemoving: boolean
  isRemoveDisabled: boolean
  onRemove: () => void
}) {
  const [imageFailed, setImageFailed] = useState(false)

  const showImage = Boolean(equipment.image) && !imageFailed
  const availabilityInfo = getAvailabilityInfo(equipment.availability)
  const rentalUnit = getRentalUnitLabel(getRentalType(equipment.rentalType))

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8A00]/50 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {showImage ? (
          <Image
            src={equipment.image}
            alt={equipment.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff aria-hidden="true" className="size-8" />
            <span className="text-xs font-medium">No image available</span>
          </div>
        )}

        <span
          className={cn(
            "absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border bg-card/90 px-2.5 py-1 text-xs font-semibold backdrop-blur",
            availabilityInfo.badgeClass
          )}
        >
          <span className={cn("size-1.5 rounded-full", availabilityInfo.dotClass)} />
          {availabilityInfo.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <Badge variant="secondary" className="px-2.5 py-1 text-xs">
            <Tag aria-hidden="true" className="size-3" />
            {getCategoryLabel(equipment.category)}
          </Badge>

          <p className="shrink-0 text-lg font-bold text-[#C26200] dark:text-[#FF8A00]">
            {formatMoney(equipment.price)}
            <span className="ml-1 text-xs font-medium text-muted-foreground">
              / {rentalUnit}
            </span>
          </p>
        </div>

        <div className="min-w-0">
          <h3
            className="truncate text-base font-semibold text-foreground"
            title={equipment.name}
          >
            {equipment.name}
          </h3>
          <p className="mt-1 flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate" title={equipment.location}>
              {equipment.location || "Location not specified"}
            </span>
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
          {equipment._id ? (
            <Link
              href={`/equipment/${equipment._id}`}
              className={cn(
                buttonVariants({ size: "sm" }),
                "h-9 gap-1.5 rounded-lg bg-[#0B1F3A] px-3 text-xs font-semibold text-white hover:bg-[#142D4E] dark:bg-[#142D4E] dark:hover:bg-[#1E3A5F]"
              )}
            >
              <Eye aria-hidden="true" className="size-3.5" />
              View Details
            </Link>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled
              className="h-9 gap-1.5 rounded-lg px-3 text-xs"
            >
              <Eye aria-hidden="true" className="size-3.5" />
              View Details
            </Button>
          )}

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onRemove}
            disabled={isRemoveDisabled}
            className="ml-auto h-9 gap-1.5 rounded-lg px-3 text-xs text-destructive hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive"
          >
            {isRemoving ? (
              <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
            ) : (
              <Trash2 aria-hidden="true" className="size-3.5" />
            )}
            {isRemoving ? "Removing..." : "Remove"}
          </Button>
        </div>
      </div>
    </article>
  )
}
