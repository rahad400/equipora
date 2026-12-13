
import Link from "next/link"
import { Plus, Package } from "lucide-react"

import { getAllEquipment } from "@/app/lib/actions/actions"
import { Button } from "@/components/ui/button"
import MyEquipmentList from "./my-equipment/components/MyEquipmentList"



export const metadata = {
  title: "My Equipment | Equipora",
  description: "Manage your equipment listings on Equipora.",
}

export default async function MyEquipmentPage() {
  const equipment = await getAllEquipment()

  const totalEquipment = equipment.length

  const availableEquipment = equipment.filter(
    (item) => item.availability?.toLowerCase() === "available"
  ).length

  const rentedEquipment = equipment.filter(
    (item) => item.availability?.toLowerCase() === "rented"
  ).length

  const handleDeleteEquipment = async (equipmentId: string) => {
    "use server"

    if (!equipmentId) {
      throw new Error("Equipment ID not found.")
    }

    throw new Error("Delete functionality is not available yet.")
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            My Equipment
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track all your equipment listings.
          </p>
        </div>

        <Button render={<Link href="/dashboard/owner/new" />}>
          <Plus className="mr-2 size-4" />
          Add Equipment
        </Button>
      </div>

      {/* Equipment Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border/70 bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Total Equipment
            </p>
            <Package className="size-5 text-primary" />
          </div>

          <p className="mt-3 text-2xl font-bold text-foreground">
            {totalEquipment}
          </p>
        </div>

        <div className="rounded-xl border border-border/70 bg-card p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">
            Available Equipment
          </p>

          <p className="mt-3 text-2xl font-bold text-foreground">
            {availableEquipment}
          </p>
        </div>

        <div className="rounded-xl border border-border/70 bg-card p-5 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">
            Rented Equipment
          </p>

          <p className="mt-3 text-2xl font-bold text-foreground">
            {rentedEquipment}
          </p>
        </div>
      </div>

      {/* Equipment List */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Equipment List
          </h2>

          <p className="text-sm text-muted-foreground">
            You have {totalEquipment} equipment listings.
          </p>
        </div>

        <MyEquipmentList
          equipment={equipment}
          onDelete={handleDeleteEquipment}
        />
      </section>
    </div>
  )
}
