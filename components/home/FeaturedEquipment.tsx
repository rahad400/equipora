import Link from "next/link"
import { ArrowRight, PackageSearch } from "lucide-react"

import EquipmentCard from "@/app/(public)/all-equipment/components/EquipmentCard"
import { getAllEquipment } from "@/app/lib/actions/public-equipment"
import type { EquipmentData } from "@/app/Types/equipment"
import MotionFade from "@/components/home/MotionFade"

export default async function FeaturedEquipment() {
  let equipment: EquipmentData[] = []
  let loadFailed = false

  try {
    // Newest approved equipment first (the API sorts by newest by default).
    equipment = (await getAllEquipment({ limit: 6 })).slice(0, 6)
  } catch {
    loadFailed = true
  }

  return (
    <section
      aria-labelledby="featured-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2563EB]" />
            FEATURED EQUIPMENT
          </span>
          <h2
            id="featured-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Featured Equipment
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            The latest approved equipment, ready to rent for your next project.
          </p>
        </MotionFade>

        {equipment.length > 0 ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item, index) => (
              <MotionFade
                key={item._id ?? `${item.name}-${index}`}
                delay={index * 0.08}
                className="h-full"
              >
                <EquipmentCard equipment={item} />
              </MotionFade>
            ))}
          </div>
        ) : (
          <div className="mt-14 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-[#2563EB] dark:text-[#93C5FD]">
              <PackageSearch className="size-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              {loadFailed
                ? "Featured equipment could not be loaded"
                : "No featured equipment yet"}
            </h3>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {loadFailed
                ? "Please check back in a moment, or browse all equipment instead."
                : "Approved equipment will appear here once owners list it."}
            </p>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/all-equipment"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
          >
            View All Equipment
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
