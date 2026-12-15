"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ImageOff, Loader2 } from "lucide-react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import {
  DashboardEmpty,
  DashboardError,
  DashboardLoading,
  formatMoney,
  tableCellClass,
  tableClass,
  tableHeadClass,
  tableWrapClass,
} from "@/app/dashboard/components/dashboard-ui"
import { getFavorites, removeFavorite } from "@/app/lib/actions/dashboard"
import { getCategoryLabel } from "@/app/lib/categories"
import {
  getRentalType,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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
    if (!equipmentId) return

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
      <div className="space-y-4">
        <DashboardEmpty message="You have not saved any favorite equipment yet." />
        <div className="text-center">
          <Link
            href="/all-equipment"
            className={cn(
              buttonVariants(),
              "h-10 rounded-xl bg-[#2563EB] px-4 font-semibold text-white hover:bg-[#1D4ED8]"
            )}
          >
            Browse Equipment
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={tableWrapClass}>
      <table className={tableClass}>
        <thead className={tableHeadClass}>
          <tr>
            <th className={tableCellClass}>Equipment</th>
            <th className={tableCellClass}>Category</th>
            <th className={tableCellClass}>Price</th>
            <th className={tableCellClass}>Location</th>
            <th className={tableCellClass}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {favorites.map((item) => (
            <tr
              key={item._id ?? item.name}
              className="border-b border-border/60 last:border-0"
            >
              <td className={tableCellClass}>
                <div className="flex items-center gap-3">
                  <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted text-muted-foreground">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <ImageOff aria-hidden="true" className="size-5" />
                    )}
                  </span>
                  <span className="font-medium text-foreground">
                    {item.name}
                  </span>
                </div>
              </td>
              <td className={tableCellClass}>
                {getCategoryLabel(item.category)}
              </td>
              <td className={`${tableCellClass} font-semibold`}>
                {formatMoney(item.price)}
                <span className="ml-1 text-xs font-medium text-muted-foreground">
                  / {getRentalUnitLabel(getRentalType(item.rentalType))}
                </span>
              </td>
              <td className={tableCellClass}>{item.location || "—"}</td>
              <td className={tableCellClass}>
                <div className="flex flex-wrap gap-2">
                  {item._id && (
                    <Link
                      href={`/equipment/${item._id}`}
                      className={cn(
                        buttonVariants({ size: "sm", variant: "outline" }),
                        "h-9 rounded-lg px-3 text-xs"
                      )}
                    >
                      View Details
                    </Link>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => handleRemove(item._id)}
                    disabled={removingId === item._id}
                    className="h-9 rounded-lg px-3 text-xs"
                  >
                    {removingId === item._id && (
                      <Loader2
                        aria-hidden="true"
                        className="size-3.5 animate-spin"
                      />
                    )}
                    Remove
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
