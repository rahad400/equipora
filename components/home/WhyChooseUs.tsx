import Image from "next/image"
import {
  BadgeCheck,
  Check,
  LayoutGrid,
  MapPin,
  PackageCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

import bannerImage from "@/app/images/banner-3.jpeg"
import type { EquipmentData } from "@/app/Types/equipment"
import MotionFade from "@/components/home/MotionFade"
import SectionHeader from "@/components/home/SectionHeader"

const checklist = [
  "Affordable Rental Prices",
  "Verified Equipment Owners",
  "Flexible Rental Periods",
  "Secure Online Payments",
  "Easy Booking Process",
  "Reliable Customer Support",
]

type Stat = {
  value: string
  label: string
  icon: LucideIcon
}

export default function WhyChooseUs({
  equipment,
}: {
  equipment: EquipmentData[]
}) {
  // Real numbers computed from the approved listings on the platform.
  const availableCount = equipment.filter(
    (item) => item.availability?.toLowerCase() === "available"
  ).length
  const categoryCount = new Set(
    equipment.map((item) => item.category?.toLowerCase()).filter(Boolean)
  ).size
  const locationCount = new Set(
    equipment.map((item) => item.location?.trim().toLowerCase()).filter(Boolean)
  ).size

  const stats: Stat[] = [
    { value: String(equipment.length), label: "Approved Listings", icon: PackageCheck },
    { value: String(availableCount), label: "Available Now", icon: BadgeCheck },
    { value: String(categoryCount), label: "Equipment Categories", icon: LayoutGrid },
    { value: String(locationCount), label: "Locations Served", icon: MapPin },
  ]

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-b border-border bg-background py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeader
            id="why-choose-us-heading"
            title="Why Choose Equipora?"
            subtitle="Your trusted partner for equipment rental"
          />
        </MotionFade>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.4fr_1fr]">
          <MotionFade>
            <ul className="space-y-3.5">
              {checklist.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  <span className="text-sm font-medium text-foreground sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#2563EB] dark:text-[#93C5FD]"
              />
              Listings are reviewed by our admin team and payments go through
              Stripe Checkout.
            </p>
          </MotionFade>

          <MotionFade delay={0.08}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border shadow-md">
              <Image
                src={bannerImage}
                alt="Excavator, crane, and forklift ready for rental"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </MotionFade>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <MotionFade key={stat.label} delay={index * 0.06} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-card px-4 py-6 text-center shadow-sm">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <p className="mt-3 text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </MotionFade>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
