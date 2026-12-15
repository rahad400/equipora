import Link from "next/link"
import {
  Camera,
  Construction,
  Cpu,
  PartyPopper,
  Tractor,
  Truck,
  type LucideIcon,
} from "lucide-react"

import MotionFade from "@/components/home/MotionFade"

type CategoryCard = {
  value: string
  label: string
  description: string
  icon: LucideIcon
}

const categoryCards: CategoryCard[] = [
  {
    value: "construction",
    label: "Construction Equipment",
    description: "Excavators, cranes, and tools for building sites.",
    icon: Construction,
  },
  {
    value: "photography",
    label: "Photography Equipment",
    description: "Cameras, lenses, and lighting for shoots and events.",
    icon: Camera,
  },
  {
    value: "vehicles-transportation",
    label: "Vehicles & Transportation",
    description: "Trucks and vehicles to move people and materials.",
    icon: Truck,
  },
  {
    value: "agriculture",
    label: "Agriculture Equipment",
    description: "Tractors and farm machinery for every season.",
    icon: Tractor,
  },
  {
    value: "electronics",
    label: "Electronics",
    description: "Generators, projectors, and everyday electronics.",
    icon: Cpu,
  },
  {
    value: "event",
    label: "Event Equipment",
    description: "Sound, staging, and seating for gatherings of any size.",
    icon: PartyPopper,
  },
]

export default function CategoriesSection() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2563EB]" />
            CATEGORIES
          </span>
          <h2
            id="categories-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Browse by Category
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pick a category to see the equipment owners are offering.
          </p>
        </MotionFade>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map((category, index) => {
            const Icon = category.icon

            return (
              <MotionFade key={category.value} delay={index * 0.08} className="h-full">
                <Link
                  href={`/all-equipment?category=${category.value}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] transition-transform duration-300 group-hover:scale-110 dark:text-[#93C5FD]">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {category.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                </Link>
              </MotionFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
