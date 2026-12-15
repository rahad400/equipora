"use client"

import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"
import {
  Check,
  Eye,
  ExternalLink,
  ImageOff,
  Loader2,
  Pencil,
  Search,
  Trash2,
  X,
} from "lucide-react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import {
  DashboardEmpty,
  DashboardError,
  DashboardLoading,
  StatusBadge,
  formatDate,
  formatMoney,
  tableCellClass,
  tableClass,
  tableHeadClass,
  tableWrapClass,
} from "@/app/dashboard/components/dashboard-ui"
import AdminConfirmDialog from "@/app/dashboard/components/AdminConfirmDialog"
import AdminDetailsDialog, {
  AdminDetailRow,
} from "@/app/dashboard/components/AdminDetailsDialog"
import {
  deleteAdminEquipment,
  getAdminEquipment,
  updateAdminEquipmentStatus,
} from "@/app/lib/actions/dashboard"
import { equipmentCategories, getCategoryLabel } from "@/app/lib/categories"
import {
  getRentalType,
  getRentalTypeLabel,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"
import AdminEditEquipmentDialog from "@/app/dashboard/components/AdminEditEquipmentDialog"
import DeleteEquipmentDialog from "@/app/dashboard/owner/my-equipment/components/DeleteEquipmentDialog"
import { Button } from "@/components/ui/button"

const searchInputClass =
  "h-10 w-full rounded-xl border border-border bg-background pr-3 pl-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25"
const filterSelectClass =
  "h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25 sm:w-auto"

// Older listings have no status and count as approved.
function getStatus(item: EquipmentData) {
  return item.status || "approved"
}

export default function AdminEquipmentTable() {
  const [equipment, setEquipment] = useState<EquipmentData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState<EquipmentData | null>(null)
  const [deletingItem, setDeletingItem] = useState<EquipmentData | null>(null)
  const [viewingItem, setViewingItem] = useState<EquipmentData | null>(null)
  // Listing waiting for the admin to confirm the rejection.
  const [rejectingItem, setRejectingItem] = useState<EquipmentData | null>(null)
  // Ids whose photo link is broken, so we show a placeholder instead.
  const [brokenImageIds, setBrokenImageIds] = useState<string[]>([])

  const searchParams = useSearchParams()
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  // The notification bell links here with ?status=pending.
  const initialStatus = searchParams.get("status")
  const [statusFilter, setStatusFilter] = useState(
    initialStatus === "pending" ||
      initialStatus === "approved" ||
      initialStatus === "rejected"
      ? initialStatus
      : "all"
  )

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

  // Category choices: the shared list, plus any older value still in use.
  const categoryOptions = useMemo(() => {
    const options = [...equipmentCategories]
    for (const item of equipment) {
      if (
        item.category &&
        !options.some((option) => option.value === item.category)
      ) {
        options.push({
          value: item.category,
          label: getCategoryLabel(item.category),
        })
      }
    }
    return options
  }, [equipment])

  const statusCounts = useMemo(() => {
    const counts = { pending: 0, approved: 0, rejected: 0 }
    for (const item of equipment) {
      const status = getStatus(item)
      if (status === "pending") counts.pending += 1
      else if (status === "rejected") counts.rejected += 1
      else counts.approved += 1
    }
    return counts
  }, [equipment])

  const visibleEquipment = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return equipment.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false
      }
      if (statusFilter !== "all" && getStatus(item) !== statusFilter) {
        return false
      }
      if (!searchText) return true
      return (
        item.name.toLowerCase().includes(searchText) ||
        (item.owner?.name || "").toLowerCase().includes(searchText) ||
        getCategoryLabel(item.category).toLowerCase().includes(searchText)
      )
    })
  }, [equipment, search, categoryFilter, statusFilter])

  function clearFilters() {
    setSearch("")
    setCategoryFilter("all")
    setStatusFilter("all")
  }

  async function handleStatusChange(
    item: EquipmentData,
    status: "approved" | "rejected"
  ) {
    // One change at a time, so double clicks cannot send duplicates.
    if (!item._id || busyId) return

    try {
      setBusyId(item._id)
      await updateAdminEquipmentStatus(item._id, status)
      setEquipment((current) =>
        current.map((entry) =>
          entry._id === item._id ? { ...entry, status } : entry
        )
      )
      // Keep an open details popup in sync with the new status.
      setViewingItem((current) =>
        current && current._id === item._id ? { ...current, status } : current
      )
      toast.success(
        status === "approved"
          ? `${item.name} approved.`
          : `${item.name} rejected.`
      )
      setRejectingItem(null)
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
    if (!item?._id || busyId) return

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

  const viewingId = viewingItem?._id

  const statusChips = [
    { value: "all", label: `All (${equipment.length})` },
    { value: "pending", label: `Pending (${statusCounts.pending})` },
    { value: "approved", label: `Approved (${statusCounts.approved})` },
    { value: "rejected", label: `Rejected (${statusCounts.rejected})` },
  ]

  return (
    <div className="space-y-4">
      {/* Search and filter bar. Stacks on mobile. */}
      <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative min-w-0 flex-1 sm:min-w-56">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, owner or category..."
              aria-label="Search equipment by name, owner or category"
              className={searchInputClass}
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            aria-label="Filter equipment by category"
            className={filterSelectClass}
          >
            <option value="all">All categories</option>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter equipment by status"
            className={filterSelectClass}
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {statusChips.map((chip) => (
            <button
              key={chip.value}
              type="button"
              onClick={() => setStatusFilter(chip.value)}
              aria-pressed={statusFilter === chip.value}
              className={
                statusFilter === chip.value
                  ? "rounded-full bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white"
                  : "rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
              }
            >
              {chip.label}
            </button>
          ))}
          <span className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {visibleEquipment.length}
            </span>{" "}
            of {equipment.length} listings
          </span>
        </div>
      </div>

      {visibleEquipment.length === 0 ? (
        <div className="space-y-3">
          <DashboardEmpty message="No equipment matches your search or filters." />
          <div className="text-center">
            <Button
              type="button"
              variant="outline"
              onClick={clearFilters}
              className="h-10 rounded-lg px-4"
            >
              Clear search and filters
            </Button>
          </div>
        </div>
      ) : (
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
              {visibleEquipment.map((item) => {
                const status = getStatus(item)
                const itemId = item._id
                const isBusy = busyId === item._id
                const showImage =
                  Boolean(item.image) &&
                  !(item._id && brokenImageIds.includes(item._id))

                return (
                  <tr
                    key={item._id ?? item.name}
                    className="border-b border-border/60 last:border-0"
                  >
                    <td className={tableCellClass}>
                      <div className="flex items-center gap-3">
                        <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted text-muted-foreground">
                          {showImage ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                              onError={() => {
                                if (itemId) {
                                  setBrokenImageIds((current) =>
                                    current.includes(itemId)
                                      ? current
                                      : [...current, itemId]
                                  )
                                }
                              }}
                            />
                          ) : (
                            <ImageOff aria-hidden="true" className="size-5" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-medium text-foreground">
                            {item.name}
                          </span>
                          {(item.brand || item.model) && (
                            <span className="block text-xs text-muted-foreground">
                              {[item.brand, item.model]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className={tableCellClass}>
                      <p>{item.owner?.name || "—"}</p>
                      {item.owner?.email && (
                        <p className="text-xs text-muted-foreground">
                          {item.owner.email}
                        </p>
                      )}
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
                          onClick={() => setViewingItem(item)}
                          disabled={isBusy}
                          className="h-9 gap-1.5 rounded-lg px-3 text-xs"
                        >
                          <Eye aria-hidden="true" className="size-3.5" />
                          View
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingItem(item)}
                          disabled={isBusy}
                          className="h-9 gap-1.5 rounded-lg px-3 text-xs"
                        >
                          <Pencil aria-hidden="true" className="size-3.5" />
                          Edit
                        </Button>
                        {status !== "approved" && (
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => handleStatusChange(item, "approved")}
                            disabled={isBusy}
                            className="h-9 gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            <Check aria-hidden="true" className="size-3.5" />
                            Approve
                          </Button>
                        )}
                        {status !== "rejected" && (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => setRejectingItem(item)}
                            disabled={isBusy}
                            className="h-9 gap-1.5 rounded-lg px-3 text-xs"
                          >
                            <X aria-hidden="true" className="size-3.5" />
                            Reject
                          </Button>
                        )}
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          onClick={() => setDeletingItem(item)}
                          disabled={isBusy}
                          className="h-9 gap-1.5 rounded-lg px-3 text-xs"
                        >
                          <Trash2 aria-hidden="true" className="size-3.5" />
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
        </div>
      )}

      {viewingItem && (
        <AdminDetailsDialog
          title={viewingItem.name}
          subtitle={getCategoryLabel(viewingItem.category)}
          onClose={() => setViewingItem(null)}
        >
          <span className="relative mb-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-muted text-muted-foreground">
            {viewingItem.image &&
            !(viewingItem._id && brokenImageIds.includes(viewingItem._id)) ? (
              <Image
                src={viewingItem.image}
                alt={viewingItem.name}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
                onError={() => {
                  if (viewingId) {
                    setBrokenImageIds((current) =>
                    current.includes(viewingId)
                      ? current
                      : [...current, viewingId]
                  )
                  }
                }}
              />
            ) : (
              <ImageOff aria-hidden="true" className="size-8" />
            )}
          </span>

          {viewingItem.description && (
            <p className="mb-3 text-sm text-muted-foreground">
              {viewingItem.description}
            </p>
          )}

          <AdminDetailRow label="Status">
            <StatusBadge value={getStatus(viewingItem)} />
          </AdminDetailRow>
          <AdminDetailRow label="Owner">
            {viewingItem.owner?.name || "—"}
            {viewingItem.owner?.email ? ` (${viewingItem.owner.email})` : ""}
          </AdminDetailRow>
          <AdminDetailRow label="Brand">
            {viewingItem.brand || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Model">
            {viewingItem.model || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Price">
            {formatMoney(viewingItem.price)} /{" "}
            {getRentalUnitLabel(getRentalType(viewingItem.rentalType))} (
            {getRentalTypeLabel(getRentalType(viewingItem.rentalType))})
          </AdminDetailRow>
          <AdminDetailRow label="Location">
            {viewingItem.location || "—"}
          </AdminDetailRow>
          <AdminDetailRow label="Availability">
            <span className="capitalize">
              {viewingItem.availability || "—"}
            </span>
          </AdminDetailRow>
          <AdminDetailRow label="Condition">
            <span className="capitalize">{viewingItem.condition || "—"}</span>
          </AdminDetailRow>
          <AdminDetailRow label="Quantity">
            {viewingItem.quantity}
          </AdminDetailRow>
          <AdminDetailRow label="Listed on">
            {formatDate(viewingItem.createdAt)}
          </AdminDetailRow>

          {/* Only approved listings are on the public site. */}
          {getStatus(viewingItem) === "approved" && viewingItem._id && (
            <Link
              href={`/equipment/${viewingItem._id}`}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Open public page
              <ExternalLink aria-hidden="true" className="size-4" />
            </Link>
          )}
        </AdminDetailsDialog>
      )}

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

      <AdminConfirmDialog
        open={rejectingItem !== null}
        title="Reject this listing?"
        description={
          rejectingItem
            ? `${rejectingItem.name} will be marked as rejected and hidden from customers. You can approve it again later.`
            : ""
        }
        confirmLabel="Yes, reject"
        busyLabel="Rejecting..."
        isBusy={busyId !== null && busyId === rejectingItem?._id}
        tone="danger"
        onCancel={() => setRejectingItem(null)}
        onConfirm={() => {
          if (rejectingItem) handleStatusChange(rejectingItem, "rejected")
        }}
      />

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
