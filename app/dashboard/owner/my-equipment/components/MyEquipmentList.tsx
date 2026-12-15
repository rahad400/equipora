"use client"

import { useEffect, useMemo, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Package,
  PackageSearch,
  RotateCcw,
  Search,
  X,
} from "lucide-react"

import type { EquipmentData, EquipmentFilters } from "@/app/Types/equipment"
import { deleteEquipment, getMyEquipment } from "@/app/lib/actions/actions"
import { equipmentCategories } from "@/app/lib/categories"
import { useSession } from "@/app/lib/client-auth"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

import DeleteEquipmentDialog from "./DeleteEquipmentDialog"
import EmptyEquipment from "./EmptyEquipment"
import MyEquipmentCard from "./MyEquipmentCard"

type SortOption = "newest" | "oldest" | "price-asc" | "price-desc"

const categories = [
  { value: "all", label: "All Categories" },
  ...equipmentCategories,
]

const availabilityOptions = [
  { value: "all", label: "All Availability" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
]

// Approval is filtered on the client because the API has no status filter.
const approvalOptions = [
  { value: "all", label: "All Approval" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
]

type FilterUpdates = EquipmentFilters & { status?: string }

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
]

const inputClass =
  "h-10 w-full rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"

const selectClass = cn(inputClass, "appearance-none pr-9 pl-3.5")

function parseSortOption(value: string | null): SortOption {
  if (value === "oldest" || value === "price-asc" || value === "price-desc") {
    return value
  }

  return "newest"
}

export default function MyEquipmentList() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { data: session, isPending } = useSession()

  const urlSearch = searchParams.get("search") ?? ""
  const category = searchParams.get("category") ?? "all"
  const availability = searchParams.get("availability") ?? "all"
  const approvalParam = searchParams.get("status") ?? "all"
  const approvalStatus = approvalOptions.some(
    (option) => option.value === approvalParam
  )
    ? approvalParam
    : "all"
  const sort = parseSortOption(searchParams.get("sort"))

  const [searchInput, setSearchInput] = useState(urlSearch)
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch)

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch)
    setSearchInput(urlSearch)
  }

  const [equipment, setEquipment] = useState<EquipmentData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false)
  const [fetchError, setFetchError] = useState<string | null>(null)

  const [selectedEquipment, setSelectedEquipment] =
    useState<EquipmentData | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const ownerId = session?.user?.id

  // Build updated URL preserving unrelated query parameters
  const buildFilterUrl = (updates: FilterUpdates) => {
    const params = new URLSearchParams(searchParams.toString())

    const nextSearch =
      updates.search !== undefined ? updates.search : searchInput
    const nextCategory =
      updates.category !== undefined ? updates.category : category
    const nextAvailability =
      updates.availability !== undefined ? updates.availability : availability
    const nextSort = updates.sort !== undefined ? updates.sort : sort
    const nextStatus =
      updates.status !== undefined ? updates.status : approvalStatus

    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim())
    } else {
      params.delete("search")
    }

    if (nextCategory && nextCategory !== "all") {
      params.set("category", nextCategory)
    } else {
      params.delete("category")
    }

    if (nextAvailability && nextAvailability !== "all") {
      params.set("availability", nextAvailability)
    } else {
      params.delete("availability")
    }

    if (nextSort && nextSort !== "newest") {
      params.set("sort", nextSort)
    } else {
      params.delete("sort")
    }

    if (nextStatus && nextStatus !== "all") {
      params.set("status", nextStatus)
    } else {
      params.delete("status")
    }

    const nextQuery = params.toString()
    const currentQuery = searchParams.toString()

    if (nextQuery === currentQuery) {
      return null
    }

    return nextQuery ? `${pathname}?${nextQuery}` : pathname
  }

  // Debounce search input updates into the URL
  useEffect(() => {
    if (searchInput.trim() === urlSearch.trim()) {
      return
    }

    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())

      if (searchInput.trim()) {
        params.set("search", searchInput.trim())
      } else {
        params.delete("search")
      }

      const nextQuery = params.toString()
      const currentQuery = searchParams.toString()

      if (nextQuery === currentQuery) {
        return
      }

      const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname

      router.replace(nextUrl, { scroll: false })
    }, 400)

    return () => clearTimeout(timeout)
  }, [searchInput, urlSearch, searchParams, pathname, router])

  // Fetch owner's equipment whenever session or filters change
  useEffect(() => {
    let isActive = true

    const fetchMyEquipment = async () => {
      if (isPending) return

      if (!ownerId) {
        setIsLoading(false)
        setHasLoadedOnce(true)
        setFetchError(null)
        setEquipment([])
        return
      }

      try {
        setIsLoading(true)
        setFetchError(null)

        const filters: EquipmentFilters = {
          search: urlSearch,
          category,
          availability,
          sort,
        }

        const result = await getMyEquipment(filters)

        if (isActive) {
          setEquipment(result)
          setHasLoadedOnce(true)
        }
      } catch (error) {
        if (isActive) {
          const message =
            error instanceof Error
              ? error.message
              : "Unable to load your equipment right now."

          setFetchError(message)
          setHasLoadedOnce(true)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    fetchMyEquipment()

    return () => {
      isActive = false
    }
  }, [ownerId, isPending, urlSearch, category, availability, sort])

  // Update URL when a dropdown filter changes
  const handleFilterChange = (updates: FilterUpdates) => {
    const nextUrl = buildFilterUrl(updates)

    if (nextUrl) {
      router.push(nextUrl, { scroll: false })
    }
  }

  // Clear all active filters
  const clearFilters = () => {
    setSearchInput("")

    const params = new URLSearchParams(searchParams.toString())

    params.delete("search")
    params.delete("category")
    params.delete("availability")
    params.delete("status")
    params.delete("sort")

    const nextQuery = params.toString()
    const currentQuery = searchParams.toString()

    if (nextQuery === currentQuery) {
      return
    }

    router.push(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
      scroll: false,
    })
  }

  // Retry fetching equipment on error
  const handleRetry = async () => {
    if (!ownerId) return

    try {
      setIsLoading(true)
      setFetchError(null)

      const result = await getMyEquipment({
        search: urlSearch,
        category,
        availability,
        sort,
      })

      setEquipment(result)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to load your equipment right now."

      setFetchError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  // Calculate equipment statistics
  const stats = useMemo(() => {
    let available = 0
    let pending = 0

    for (const item of equipment) {
      if (item.availability?.toLowerCase() === "available") {
        available += 1
      }
      if (item.status?.toLowerCase() === "pending") {
        pending += 1
      }
    }

    return [
      {
        label: "Total Equipment",
        value: equipment.length,
        icon: Package,
        iconBoxClass: "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]",
      },
      {
        label: "Available Equipment",
        value: available,
        icon: CheckCircle2,
        iconBoxClass:
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Pending Approval",
        value: pending,
        icon: Clock3,
        iconBoxClass: "bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]",
      },
    ]
  }, [equipment])

  const hasActiveFilters =
    urlSearch.trim() !== "" ||
    searchInput.trim() !== "" ||
    category !== "all" ||
    availability !== "all" ||
    approvalStatus !== "all" ||
    sort !== "newest"

  const displayedEquipment =
    approvalStatus === "all"
      ? equipment
      : equipment.filter(
          (item) => (item.status?.toLowerCase() || "approved") === approvalStatus
        )

  // Open delete confirmation dialog
  const handleDeleteClick = (item: EquipmentData) => {
    setSelectedEquipment(item)
  }

  // Delete equipment after confirmation
  const handleConfirmDelete = async () => {
    if (!selectedEquipment?._id) {
      toast.error("Equipment ID not found.")
      return
    }

    try {
      setIsDeleting(true)

      await deleteEquipment(selectedEquipment._id)

      setEquipment((previousEquipment) =>
        previousEquipment.filter((item) => item._id !== selectedEquipment._id)
      )

      toast.success("Equipment deleted successfully.")
      setSelectedEquipment(null)
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete equipment."
      )
    } finally {
      setIsDeleting(false)
    }
  }

  // Initial skeleton loading state
  if (isPending || (isLoading && !hasLoadedOnce)) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="size-10 rounded-xl" />
              </div>
              <Skeleton className="mt-4 h-8 w-16" />
            </div>
          ))}
        </div>

        <Skeleton className="h-20 w-full rounded-2xl" />

        <div className="grid grid-cols-1 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:flex-row"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none sm:aspect-auto sm:h-48 sm:w-56 md:w-64" />
              <div className="flex-1 space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <Skeleton className="h-6 w-36 rounded-full" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
                <div className="flex gap-2 border-t border-border/70 pt-3">
                  <Skeleton className="h-9 w-24 rounded-lg" />
                  <Skeleton className="h-9 w-20 rounded-lg" />
                  <Skeleton className="h-9 w-20 rounded-lg sm:ml-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Authentication state
  if (!ownerId) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-foreground">
          Please sign in
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to view and manage your listed equipment.
        </p>
      </div>
    )
  }

  // Error state
  if (fetchError) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-sm">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle aria-hidden="true" className="size-7" />
        </span>

        <h2 className="mt-4 text-lg font-semibold text-foreground">
          Failed to Load Equipment
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {fetchError}
        </p>

        <Button
          type="button"
          onClick={handleRetry}
          className="mt-6 h-10 gap-2 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Try Again
        </Button>
      </div>
    )
  }

  // Empty state
  if (equipment.length === 0 && !hasActiveFilters && !isLoading) {
    return <EmptyEquipment />
  }

  return (
    <div className="space-y-6">
      {/* Equipment Statistics */}
      <section aria-label="Equipment statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>

                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-xl",
                      stat.iconBoxClass
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                </div>

                <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Search and Filter Toolbar */}
      <section
        aria-label="Search and filter equipment"
        className="rounded-2xl border border-border bg-card p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name, brand, or model..."
              aria-label="Search your equipment by name, brand, or model"
              className={cn(inputClass, "pr-4 pl-10")}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:w-[640px] xl:grid-cols-4">
            <div className="relative">
              <select
                value={category}
                onChange={(event) =>
                  handleFilterChange({ category: event.target.value })
                }
                aria-label="Filter by category"
                className={selectClass}
              >
                {categories.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>

            <div className="relative">
              <select
                value={availability}
                onChange={(event) =>
                  handleFilterChange({ availability: event.target.value })
                }
                aria-label="Filter by availability"
                className={selectClass}
              >
                {availabilityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>

            <div className="relative">
              <select
                value={approvalStatus}
                onChange={(event) =>
                  handleFilterChange({ status: event.target.value })
                }
                aria-label="Filter by approval status"
                className={selectClass}
              >
                {approvalOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>

            <div className="relative">
              <select
                value={sort}
                onChange={(event) =>
                  handleFilterChange({ sort: event.target.value })
                }
                aria-label="Sort equipment"
                className={selectClass}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-10 shrink-0 gap-1.5 rounded-xl px-3 text-muted-foreground hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
            >
              <X aria-hidden="true" className="size-4" />
              Clear Filters
            </Button>
          )}
        </div>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <p>
          Showing{" "}
          <span className="font-semibold text-foreground">
            {displayedEquipment.length}
          </span>{" "}
          equipment {displayedEquipment.length === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Equipment List */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:flex-row"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none sm:aspect-auto sm:h-48 sm:w-56 md:w-64" />

              <div className="flex-1 space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <Skeleton className="h-6 w-36 rounded-full" />
                  <Skeleton className="h-6 w-20" />
                </div>

                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/3" />

                <div className="flex gap-2 border-t border-border/70 pt-3">
                  <Skeleton className="h-9 w-24 rounded-lg" />
                  <Skeleton className="h-9 w-20 rounded-lg" />
                  <Skeleton className="h-9 w-20 rounded-lg sm:ml-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : displayedEquipment.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {displayedEquipment.map((item, index) => (
            <MyEquipmentCard
              key={item._id ?? `${item.name}-${index}`}
              equipment={item}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
            <PackageSearch aria-hidden="true" className="size-7" />
          </span>

          <h2 className="mt-4 text-lg font-semibold text-foreground">
            No Equipment Matches Your Filters
          </h2>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Try another search term or clear your active filters to view all of
            your equipment.
          </p>

          <Button
            type="button"
            onClick={clearFilters}
            className="mt-5 h-10 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteEquipmentDialog
        equipment={selectedEquipment}
        open={Boolean(selectedEquipment)}
        isDeleting={isDeleting}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setSelectedEquipment(null)
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
