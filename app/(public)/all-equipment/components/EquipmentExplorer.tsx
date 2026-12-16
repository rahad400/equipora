"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronDown, Package, PackageSearch, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { EquipmentData } from "@/app/Types/equipment"
import EquipmentCard from "./EquipmentCard"
import { equipmentCategories } from "@/app/lib/categories"

type SortOption = "newest" | "oldest" | "price-asc" | "price-desc"
type AvailabilityOption = "all" | "available" | "unavailable"

const categories = [
  { value: "all", label: "All Categories" },
  ...equipmentCategories,
]

const rentalTypeOptions = [
  { value: "all", label: "All Rental Types" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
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

const EquipmentExplorer = ({ equipment }: { equipment: EquipmentData[] }) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const urlSearch = searchParams.get("search") || ""
  const category = searchParams.get("category") || "all"
  const availability =
    (searchParams.get("availability") as AvailabilityOption) || "all"
  const sort = (searchParams.get("sort") as SortOption) || "newest"
  const rentalType = searchParams.get("rentalType") || "all"
  const urlMinPrice = searchParams.get("minPrice") || ""
  const urlMaxPrice = searchParams.get("maxPrice") || ""

  // Keep search input synced with URL while allowing smooth typing
  const [search, setSearch] = useState(urlSearch)
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch)

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch)
    setSearch(urlSearch)
  }

  const [minPrice, setMinPrice] = useState(urlMinPrice)
  const [maxPrice, setMaxPrice] = useState(urlMaxPrice)
  const [prevUrlPrices, setPrevUrlPrices] = useState(
    `${urlMinPrice}|${urlMaxPrice}`
  )

  if (`${urlMinPrice}|${urlMaxPrice}` !== prevUrlPrices) {
    setPrevUrlPrices(`${urlMinPrice}|${urlMaxPrice}`)
    setMinPrice(urlMinPrice)
    setMaxPrice(urlMaxPrice)
  }

  // Build updated URL when search or filters change
  const updateUrlFilters = (updates: {
    search?: string
    category?: string
    availability?: AvailabilityOption
    sort?: SortOption
    rentalType?: string
    minPrice?: string
    maxPrice?: string
  }) => {
    const params = new URLSearchParams(searchParams.toString())

    const nextSearch =
      updates.search !== undefined ? updates.search : search
    const nextCategory =
      updates.category !== undefined ? updates.category : category
    const nextAvailability =
      updates.availability !== undefined ? updates.availability : availability
    const nextSort = updates.sort !== undefined ? updates.sort : sort
    const nextRentalType =
      updates.rentalType !== undefined ? updates.rentalType : rentalType
    const nextMinPrice =
      updates.minPrice !== undefined ? updates.minPrice : minPrice
    const nextMaxPrice =
      updates.maxPrice !== undefined ? updates.maxPrice : maxPrice

    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim())
    } else {
      params.delete("search")
    }

    if (nextCategory !== "all") {
      params.set("category", nextCategory)
    } else {
      params.delete("category")
    }

    if (nextAvailability !== "all") {
      params.set("availability", nextAvailability)
    } else {
      params.delete("availability")
    }

    if (nextSort !== "newest") {
      params.set("sort", nextSort)
    } else {
      params.delete("sort")
    }

    if (nextRentalType !== "all") {
      params.set("rentalType", nextRentalType)
    } else {
      params.delete("rentalType")
    }

    if (nextMinPrice.trim()) {
      params.set("minPrice", nextMinPrice.trim())
    } else {
      params.delete("minPrice")
    }

    if (nextMaxPrice.trim()) {
      params.set("maxPrice", nextMaxPrice.trim())
    } else {
      params.delete("maxPrice")
    }

    const queryString = params.toString()
    const currentQueryString = searchParams.toString()

    if (queryString === currentQueryString) {
      return
    }

    router.replace(
      queryString ? `/all-equipment?${queryString}` : "/all-equipment",
      { scroll: false }
    )
  }

  // Debounce search text updates into the URL
  useEffect(() => {
    if (search.trim() === urlSearch.trim()) {
      return
    }

    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())

      if (search.trim()) {
        params.set("search", search.trim())
      } else {
        params.delete("search")
      }

      const queryString = params.toString()
      const currentQueryString = searchParams.toString()

      if (queryString === currentQueryString) {
        return
      }

      router.replace(
        queryString ? `/all-equipment?${queryString}` : "/all-equipment",
        { scroll: false }
      )
    }, 400)

    return () => clearTimeout(timeout)
  }, [search, urlSearch, searchParams, router])

  // Debounce price inputs into the URL
  useEffect(() => {
    if (minPrice.trim() === urlMinPrice && maxPrice.trim() === urlMaxPrice) {
      return
    }

    const timeout = setTimeout(() => {
      updateUrlFilters({ minPrice, maxPrice })
    }, 600)

    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minPrice, maxPrice, urlMinPrice, urlMaxPrice])

  // Count available equipment
  const availableCount = useMemo(() => {
    return equipment.filter(
      (item) => item.availability?.toLowerCase() === "available"
    ).length
  }, [equipment])

  // Check whether any filter is active
  const hasActiveFilters =
    urlSearch.trim() !== "" ||
    search.trim() !== "" ||
    category !== "all" ||
    availability !== "all" ||
    sort !== "newest" ||
    rentalType !== "all" ||
    urlMinPrice !== "" ||
    urlMaxPrice !== ""

  // Backend already filters and sorts the equipment
  const filteredEquipment = equipment

  // Clear all filters
  function clearFilters() {
    setSearch("")
    setMinPrice("")
    setMaxPrice("")
    router.replace("/all-equipment", { scroll: false })
  }

  return (
    <main className="bg-background">
      <div className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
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

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Filters on the left (search is in the navbar) */}
        <aside className="w-full shrink-0 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5 lg:sticky lg:top-24 lg:w-72">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">Filters</h2>
            <button type="button" onClick={clearFilters} disabled={!hasActiveFilters} className="text-xs font-medium text-muted-foreground hover:text-[#2563EB] disabled:opacity-40">Clear all</button>
          </div>
          <div className="flex flex-col gap-3">
            <div className="grid w-full gap-3">
              {/* Category */}
              <label className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Equipment Category</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(event) =>
                    updateUrlFilters({ category: event.target.value })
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
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>

              {/* Availability */}
              <label className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Availability</label>
              <div className="relative">
                <select
                  value={availability}
                  onChange={(event) =>
                    updateUrlFilters({
                      availability: event.target.value as AvailabilityOption,
                    })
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
              <label className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Sort By</label>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) =>
                    updateUrlFilters({ sort: event.target.value as SortOption })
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
          <div className="mt-3 grid gap-3">
            <label className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Rental Type</label>
            <div className="relative">
              <select
                value={rentalType}
                onChange={(event) =>
                  updateUrlFilters({ rentalType: event.target.value })
                }
                aria-label="Filter by rental type"
                className={selectClass}
              >
                {rentalTypeOptions.map((option) => (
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

            <label className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Price Range</label>
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="Min price ($)"
              aria-label="Minimum price"
              className={cn(inputClass, "px-3.5")}
            />

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="Max price ($)"
              aria-label="Maximum price"
              className={cn(inputClass, "px-3.5")}
            />
          </div>
        </aside>

        <section className="min-w-0 flex-1">
        {/* Results Meta */}
        <div className="flex flex-wrap items-center justify-between gap-2">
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
        </section>
        </div>
      </div>
    </main>
  )
}

export default EquipmentExplorer
