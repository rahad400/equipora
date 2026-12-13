"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import { getMyEquipment } from "@/app/lib/actions/actions"
import { useSession } from "@/app/lib/client-auth"

import MyEquipmentCard from "./MyEquipmentCard"
import DeleteEquipmentDialog from "./DeleteEquipmentDialog"

type MyEquipmentListProps = {
  onDelete: (id: string) => Promise<void>
}

export default function MyEquipmentList({ onDelete }: MyEquipmentListProps) {
  const { data: session, isPending } = useSession()

  const [equipment, setEquipment] = useState<EquipmentData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedEquipment, setSelectedEquipment] =
    useState<EquipmentData | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const ownerId = session?.user?.id

  // Fetch equipment when the logged-in owner's session is ready
  useEffect(() => {
    let isActive = true

    const fetchMyEquipment = async () => {
      if (isPending) return

      if (!ownerId) {
        setIsLoading(false)
        setEquipment([])
        return
      }

      try {
        setIsLoading(true)

        const result = await getMyEquipment()

        if (isActive) {
          setEquipment(result)
        }
      } catch (error) {
        if (isActive) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load your equipment."
          )
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    fetchMyEquipment()

    return () => {
      isActive = false
    }
  }, [ownerId, isPending])

  // Open delete confirmation dialog
  const handleDeleteClick = (item: EquipmentData) => {
    setSelectedEquipment(item)
  }

  // Delete equipment after confirmation
  const handleConfirmDelete = async () => {
    if (!selectedEquipment?._id) {
      toast.error("Equipment ID not found")
      return
    }

    try {
      setIsDeleting(true)

      await onDelete(selectedEquipment._id)

      setEquipment((previousEquipment) =>
        previousEquipment.filter((item) => item._id !== selectedEquipment._id)
      )

      toast.success("Equipment deleted successfully")
      setSelectedEquipment(null)
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete equipment"
      )
    } finally {
      setIsDeleting(false)
    }
  }

  // Loading state
  if (isPending || isLoading) {
    return (
      <div className="rounded-xl border border-border p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Loading your equipment...
        </p>
      </div>
    )
  }

  // Authentication state
  if (!ownerId) {
    return (
      <div className="rounded-xl border border-border p-10 text-center">
        <h3 className="font-semibold text-foreground">Please sign in</h3>

        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to view your equipment.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Equipment Cards */}
      {equipment.length > 0 ? (
        equipment.map((item) => (
          <MyEquipmentCard
            key={item._id}
            equipment={item}
            onDelete={handleDeleteClick}
          />
        ))
      ) : (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <h3 className="font-semibold text-foreground">No Equipment Found</h3>

          <p className="mt-2 text-sm text-muted-foreground">
            You have not added any equipment yet.
          </p>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteEquipmentDialog
        equipment={selectedEquipment}
        open={Boolean(selectedEquipment)}
        isDeleting={isDeleting}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setSelectedEquipment(null)
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
