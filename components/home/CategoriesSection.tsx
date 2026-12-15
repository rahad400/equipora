import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Camera,
  Construction,
  Cpu,
  PartyPopper,
  Tractor,
  Truck,
  type LucideIcon,
} from "lucide-react"

import type { EquipmentData } from "@/app/Types/equipment"
import MotionFade from "@/components/home/MotionFade"
import SectionHeader from "@/components/home/SectionHeader"

type CategoryCard = {
  value: string
  label: string
  icon: LucideIcon
}

const categoryCards: CategoryCard[] = [
  { value: "construction", label: "Construction Equipment", icon: Construction },
  { value: "photography", label: "Photography Equipment", icon: Camera },
  { value: "vehicles-transportation", label: "Vehicles & Transportation", icon: Truck },
  { value: "agriculture", label: "Agriculture Equipment", icon: Tractor },
  { value: "electronics", label: "Electronics", icon: Cpu },
  { value: "event", label: "Event Equipment", icon: PartyPopper },
]

export default function CategoriesSection({
  equipment,
}: {
  equipment: EquipmentData[]
}) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="border-b border-border bg-muted/30 py-14 sm:py-16 lg:py-20 dark:bg-[#0f1d31]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeader
            id="categories-heading"
            title="Browse Equipment Categories"
            subtitle="Find exactly what you need"
            linkHref="/all-equipment"
            linkLabel="View All Categories"
          />
        </MotionFade>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {categoryCards.map((category, index) => {
            const Icon = category.icon
            // Use a real listing photo from this category when one exists.
            const photo = equipment.find(
              (item) =>
                item.category?.toLowerCase() === category.value && item.image
            )?.image

            return (
              <MotionFade key={category.value} delay={index * 0.06} className="h-full">
                <Link
                  href={`/all-equipment?category=${category.value}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-accent">
                    {photo ? (
                      <Image
                        src={photo}
                        alt={category.label}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 16vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-[#2563EB] dark:text-[#93C5FD]">
                        <Icon aria-hidden="true" className="size-10" />
                      </span>
                    )}
                  </span>
                  <span className="flex flex-1 items-center justify-between gap-2 p-4">
                    <span className="text-sm font-semibold text-foreground">
                      {category.label}
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                  </span>
                </Link>
              </MotionFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
