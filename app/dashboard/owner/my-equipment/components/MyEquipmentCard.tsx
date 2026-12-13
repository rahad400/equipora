"use client"

import Image from "next/image"
import Link from "next/link"
import { Eye, MapPin, Pencil, Trash2 } from "lucide-react"

import type { EquipmentData } from "@/app/Types/equipment"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type MyEquipmentCardProps = {
  equipment: EquipmentData
  onDelete: (equipment: EquipmentData) => void
}

export default function MyEquipmentCard({
  equipment,
  onDelete,
}: MyEquipmentCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/70 bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md">
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row">
          {/* Equipment Image */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted sm:aspect-square sm:w-40">
            {equipment.image ? (
              <Image
                src={equipment.image}
                alt={equipment.name}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, 160px"
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                No Image
              </div>
            )}
          </div>

          {/* Equipment Information */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="secondary">{equipment.category}</Badge>

                <Badge
                  variant={
                    equipment.availability.toLowerCase() === "available"
                      ? "default"
                      : "outline"
                  }
                >
                  {equipment.availability}
                </Badge>
              </div>

              <div>
                <h3 className="truncate text-lg font-semibold text-foreground">
                  {equipment.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {equipment.brand} · {equipment.model}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="size-4" />
                  {equipment.location}
                </span>

                <span>Quantity: {equipment.quantity}</span>
              </div>

              <p className="text-lg font-bold text-foreground">
                ${equipment.price}
                <span className="ml-1 text-sm font-normal text-muted-foreground">
                  / day
                </span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
              <Button
                render={
                  <Link href={`/dashboard/owner/equipment/${equipment._id}`} />
                }
                size="sm"
                variant="outline"
              >
                <Eye className="mr-2 size-4" />
                View Details
              </Button>

              <Button
                render={
                  <Link
                    href={`/dashboard/owner/equipment/${equipment._id}/edit`}
                  />
                }
                size="sm"
                variant="outline"
              >
                <Pencil className="mr-2 size-4" />
                Edit
              </Button>

              <Button
                size="sm"
                variant="destructive"
                onClick={() => onDelete(equipment)}
              >
                <Trash2 className="mr-2 size-4" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
