"use client"

import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { ImageOff, Loader2 } from "lucide-react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import {
  DashboardEmpty,
  DashboardError,
  DashboardLoading,
  StatusBadge,
  formatMoney,
  tableCellClass,
  tableClass,
  tableHeadClass,
  tableWrapClass,
} from "@/app/dashboard/components/dashboard-ui"
import {
  deleteAdminEquipment,
  getAdminEquipment,
  updateAdminEquipmentStatus,
} from "@/app/lib/actions/dashboard"
import { getCategoryLabel } from "@/app/lib/categories"
import {
  getRentalType,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import AdminEditEquipmentDialog from "@/app/dashboard/components/AdminEditEquipmentDialog"
import DeleteEquipmentDialog from "@/app/dashboard/owner/my-equipment/components/DeleteEquipmentDialog"
import { Button } from "@/components/ui/button"

export default function AdminEquipmentTable() {
  const [equipment, setEquipment] = useState<EquipmentData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState<EquipmentData | null>(null)
  const [deletingItem, setDeletingItem] = useState<EquipmentData | null>(null)

  const loadEquipment = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setEquipment(await getAdminEquipment())
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load equipment right now."
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      await loadEquipment()
    }

    load()
  }, [loadEquipment])

  async function handleStatusChange(
    item: EquipmentData,
    status: "approved" | "rejected"
  ) {
    if (!item._id) return

    try {
      setBusyId(item._id)
      await updateAdminEquipmentStatus(item._id, status)
      setEquipment((current) =>
        current.map((entry) =>
          entry._id === item._id ? { ...entry, status } : entry
        )
      )
      toast.success(
        status === "approved"
          ? `${item.name} approved.`
          : `${item.name} rejected.`
      )
    } catch (updateError) {
      toast.error(
        updateError instanceof Error
          ? updateError.message
          : "Unable to update this equipment."
      )
    } finally {
      setBusyId(null)
    }
  }

  async function handleDelete() {
    const item = deletingItem
    if (!item?._id) return

    try {
      setBusyId(item._id)
      await deleteAdminEquipment(item._id)
      setEquipment((current) =>
        current.filter((entry) => entry._id !== item._id)
      )
      toast.success(`${item.name} deleted.`)
      setDeletingItem(null)
    } catch (deleteError) {
      toast.error(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete this equipment."
      )
    } finally {
      setBusyId(null)
    }
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadEquipment} />
  }

  if (equipment.length === 0) {
    return <DashboardEmpty message="No equipment has been listed yet." />
  }

  return (
    <div className={tableWrapClass}>
      <table className={tableClass}>
        <thead className={tableHeadClass}>
          <tr>
            <th className={tableCellClass}>Equipment</th>
            <th className={tableCellClass}>Owner</th>
            <th className={tableCellClass}>Category</th>
            <th className={tableCellClass}>Price</th>
            <th className={tableCellClass}>Status</th>
            <th className={tableCellClass}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((item) => {
            // Older listings have no status and count as approved.
            const status = item.status || "approved"
            const isBusy = busyId === item._id

            return (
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
                  {item.owner?.name || "—"}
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
                <td className={tableCellClass}>
                  <StatusBadge value={status} />
                </td>
                <td className={tableCellClass}>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingItem(item)}
                      disabled={isBusy}
                      className="h-9 rounded-lg px-3 text-xs"
                    >
                      Edit
                    </Button>
                    {status !== "approved" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => handleStatusChange(item, "approved")}
                        disabled={isBusy}
                        className="h-9 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        Approve
                      </Button>
                    )}
                    {status !== "rejected" && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusChange(item, "rejected")}
                        disabled={isBusy}
                        className="h-9 rounded-lg px-3 text-xs"
                      >
                        Reject
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => setDeletingItem(item)}
                      disabled={isBusy}
                      className="h-9 rounded-lg px-3 text-xs"
                    >
                      Delete
                    </Button>
                    {isBusy && (
                      <Loader2
                        aria-hidden="true"
                        className="size-4 animate-spin text-muted-foreground"
                      />
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {editingItem && (
        <AdminEditEquipmentDialog
          equipment={editingItem}
          onClose={() => setEditingItem(null)}
          onSaved={(updated) =>
            setEquipment((current) =>
              current.map((entry) =>
                entry._id === updated._id ? updated : entry
              )
            )
          }
        />
      )}

      <DeleteEquipmentDialog
        equipment={deletingItem}
        open={deletingItem !== null}
        isDeleting={busyId !== null && busyId === deletingItem?._id}
        onOpenChange={(open) => {
          if (!open) setDeletingItem(null)
        }}
        onConfirm={handleDelete}
      />
    </div>
  )
}
