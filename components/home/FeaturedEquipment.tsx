import { PackageSearch } from "lucide-react"

import EquipmentCard from "@/app/(public)/all-equipment/components/EquipmentCard"
import { getAllEquipment } from "@/app/lib/actions/public-equipment"
import type { EquipmentData } from "@/app/Types/equipment"
import MotionFade from "@/components/home/MotionFade"
import SectionHeader from "@/components/home/SectionHeader"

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
      className="border-b border-border bg-background py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeader
            id="featured-heading"
            title="Featured Equipment"
            subtitle="Rent the best equipment for your next project"
            linkHref="/all-equipment"
            linkLabel="View All Equipment"
          />
        </MotionFade>

        {equipment.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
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

      </div>
    </section>
  )
}
