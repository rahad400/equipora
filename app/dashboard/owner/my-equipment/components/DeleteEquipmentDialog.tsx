"use client"

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"

import type { EquipmentData } from "@/app/Types/equipment"

import { Button } from "@/components/ui/button"

type DeleteEquipmentDialogProps = {
  equipment: EquipmentData | null
  open: boolean
  isDeleting: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export default function DeleteEquipmentDialog({
  equipment,
  open,
  isDeleting,
  onOpenChange,
  onConfirm,
}: DeleteEquipmentDialogProps) {
  return (
    <AlertDialogPrimitive.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isDeleting) {
          onOpenChange(nextOpen)
        }
      }}
    >
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/40" />

        <AlertDialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <AlertDialogPrimitive.Popup className="w-full max-w-lg rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg outline-none">
            <div className="space-y-2">
              <AlertDialogPrimitive.Title className="text-lg font-semibold text-foreground">
                Delete Equipment?
              </AlertDialogPrimitive.Title>

              <AlertDialogPrimitive.Description className="text-sm text-muted-foreground">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-foreground">
                  {equipment?.name}
                </span>
                ? This action cannot be undone.
              </AlertDialogPrimitive.Description>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <AlertDialogPrimitive.Close
                disabled={isDeleting}
                render={
                  <Button
                    variant="outline"
                    disabled={isDeleting}
                    className="border-border"
                  />
                }
              >
                Cancel
              </AlertDialogPrimitive.Close>

              <Button
                variant="destructive"
                onClick={onConfirm}
                disabled={isDeleting}
                className="text-destructive-foreground bg-destructive hover:bg-destructive/90"
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </Button>
            </div>
          </AlertDialogPrimitive.Popup>
        </AlertDialogPrimitive.Viewport>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  )
}
