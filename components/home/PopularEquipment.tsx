import EquipmentCard from "@/app/(public)/all-equipment/components/EquipmentCard"
import type { EquipmentData } from "@/app/Types/equipment"
import MotionFade from "@/components/home/MotionFade"
import SectionHeader from "@/components/home/SectionHeader"

// More approved equipment beyond the featured six, available items first.
export default function PopularEquipment({
  equipment,
}: {
  equipment: EquipmentData[]
}) {
  const featuredIds = new Set(
    equipment.slice(0, 6).map((item) => item._id).filter(Boolean)
  )
  const popular = equipment
    .filter((item) => !item._id || !featuredIds.has(item._id))
    .sort((a, b) => {
      const aAvailable = a.availability?.toLowerCase() === "available" ? 0 : 1
      const bAvailable = b.availability?.toLowerCase() === "available" ? 0 : 1
      return aAvailable - bAvailable
    })
    .slice(0, 4)

  if (popular.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby="popular-heading"
      className="border-b border-border bg-muted/30 py-14 sm:py-16 lg:py-20 dark:bg-[#0f1d31]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade>
          <SectionHeader
            id="popular-heading"
            title="Popular Equipment"
            subtitle="More approved equipment ready to rent"
            linkHref="/all-equipment"
            linkLabel="View All Equipment"
          />
        </MotionFade>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {popular.map((item, index) => (
            <MotionFade
              key={item._id ?? `${item.name}-${index}`}
              delay={index * 0.06}
              className="h-full"
            >
              <EquipmentCard equipment={item} />
            </MotionFade>
          ))}
        </div>
      </div>
    </section>
  )
}
