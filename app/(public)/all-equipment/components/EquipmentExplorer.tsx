"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronDown, Package, PackageSearch, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { EquipmentData } from "@/app/Types/equipment"
import EquipmentCard from "./EquipmentCard"

type SortOption = "newest" | "oldest" | "price-asc" | "price-desc"
type AvailabilityOption = "all" | "available" | "unavailable"

const categories = [
  { value: "all", label: "All Categories" },
  { value: "construction", label: "Construction" },
  { value: "agriculture", label: "Agriculture" },
  { value: "landscaping", label: "Landscaping" },
  { value: "material-handling", label: "Material Handling" },
  { value: "other", label: "Other" },
]

const availabilityOptions: {
  value: AvailabilityOption
  label: string
}[] = [
  { value: "all", label: "All Availability" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
]

const sortOptions: {
  value: SortOption
  label: string
}[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
]

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"

const selectClass = cn(inputClass, "appearance-none pr-9 pl-3.5")

function getTimestamp(value?: string) {
  if (!value) return 0

  const timestamp = new Date(value).getTime()

  return Number.isNaN(timestamp) ? 0 : timestamp
}

const EquipmentExplorer = ({ equipment }: { equipment: EquipmentData[] }) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get initial filter values from URL
  const [search, setSearch] = useState(searchParams.get("search") || "")

  const [category, setCategory] = useState(
    searchParams.get("category") || "all"
  )

  const [availability, setAvailability] = useState<AvailabilityOption>(
    (searchParams.get("availability") as AvailabilityOption) || "all"
  )

  const [sort, setSort] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "newest"
  )

  // Update URL when search or filters change
  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())

      if (search.trim()) {
        params.set("search", search.trim())
      } else {
        params.delete("search")
      }

      if (category !== "all") {
        params.set("category", category)
      } else {
        params.delete("category")
      }

      if (availability !== "all") {
        params.set("availability", availability)
      } else {
        params.delete("availability")
      }

      if (sort !== "newest") {
        params.set("sort", sort)
      } else {
        params.delete("sort")
      }

      const queryString = params.toString()
      const currentQueryString = searchParams.toString()

      // Avoid updating the URL if nothing has changed
      if (queryString === currentQueryString) {
        return
      }

      router.replace(
        queryString ? `/all-equipment?${queryString}` : "/all-equipment",
        { scroll: false }
      )
    }, 400)

    return () => clearTimeout(timeout)
  }, [search, category, availability, sort, searchParams, router])

  // Keep filter values updated when browser back/forward is used
  useEffect(() => {
    setSearch(searchParams.get("search") || "")
    setCategory(searchParams.get("category") || "all")
    setAvailability(
      (searchParams.get("availability") as AvailabilityOption) || "all"
    )
    setSort((searchParams.get("sort") as SortOption) || "newest")
  }, [searchParams])

  // Count all available equipment
  const availableCount = useMemo(() => {
    return equipment.filter(
      (item) => item.availability?.toLowerCase() === "available"
    ).length
  }, [equipment])

  // Check whether any filter is active
  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "all" ||
    availability !== "all" ||
    sort !== "newest"

  // Filter and sort equipment
  const filteredEquipment = useMemo(() => {
    const query = search.trim().toLowerCase()

    const filtered = equipment.filter((item) => {
      const matchesSearch =
        query === "" ||
        [item.name, item.brand, item.model].some((value) =>
          (value ?? "").toLowerCase().includes(query)
        )

      const matchesCategory =
        category === "all" || item.category?.toLowerCase() === category

      const matchesAvailability =
        availability === "all" ||
        item.availability?.toLowerCase() === availability

      return matchesSearch && matchesCategory && matchesAvailability
    })

    const sorted = [...filtered]

    switch (sort) {
      case "oldest":
        sorted.sort(
          (a, b) => getTimestamp(a.createdAt) - getTimestamp(b.createdAt)
        )
        break

      case "price-asc":
        sorted.sort((a, b) => Number(a.price) - Number(b.price))
        break

      case "price-desc":
        sorted.sort((a, b) => Number(b.price) - Number(a.price))
        break

      default:
        sorted.sort(
          (a, b) => getTimestamp(b.createdAt) - getTimestamp(a.createdAt)
        )
    }

    return sorted
  }, [equipment, search, category, availability, sort])

  // Clear all filters
  function clearFilters() {
    setSearch("")
    setCategory("all")
    setAvailability("all")
    setSort("newest")
  }

  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Header */}
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
              <Package className="size-3.5" aria-hidden="true" />
              Equipora Marketplace
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Explore All Equipment
            </h1>

            <p className="mt-3 text-base text-muted-foreground">
              Find the right equipment for your next project.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <Package className="size-3.5" aria-hidden="true" />
              {equipment.length} equipment listed
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {availableCount} available now
            </span>
          </div>
        </header>

        {/* Search and Filters */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, brand, or model..."
                aria-label="Search equipment by name, brand, or model"
                className={cn(inputClass, "pr-4 pl-10")}
              />
            </div>

            {/* Category, Availability and Sorting */}
            <div className="grid gap-3 sm:grid-cols-3 lg:w-[560px]">
              {/* Category */}
              <div className="relative">
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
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
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>

              {/* Availability */}
              <div className="relative">
                <select
                  value={availability}
                  onChange={(event) =>
                    setAvailability(event.target.value as AvailabilityOption)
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
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>

              {/* Sorting */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value as SortOption)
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
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Meta */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredEquipment.length}
            </span>{" "}
            results
          </p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className="gap-1.5 text-muted-foreground hover:text-[#2563EB]"
          >
            <X className="size-4" aria-hidden="true" />
            Clear Filters
          </Button>
        </div>

        {/* Equipment Grid / Empty State */}
        {filteredEquipment.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEquipment.map((item, index) => (
              <EquipmentCard
                key={item._id ?? `${item.name}-${index}`}
                equipment={item}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-[#2563EB] dark:text-[#93C5FD]">
              <PackageSearch className="size-7" aria-hidden="true" />
            </span>

            <h2 className="mt-4 text-lg font-semibold text-foreground">
              {equipment.length === 0
                ? "No equipment available yet"
                : "No equipment matches your filters"}
            </h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {equipment.length === 0
                ? "Owners have not listed any equipment yet. Please check back soon."
                : "Try a different search term or clear the filters to see everything."}
            </p>

            {hasActiveFilters && (
              <Button
                type="button"
                onClick={clearFilters}
                className="mt-5 h-10 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Clear Filters
              </Button>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

export default EquipmentExplorer
