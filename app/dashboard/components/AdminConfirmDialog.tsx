"use client"

import { useEffect } from "react"
import { Loader2, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"

type AdminConfirmDialogProps = {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  busyLabel: string
  isBusy: boolean
  // "danger" paints the confirm button red, otherwise it is orange.
  tone?: "danger" | "default"
  onCancel: () => void
  onConfirm: () => void
}

// Small confirmation popup for admin actions that should not happen by
// accident (changing a role, rejecting a listing, ...).
export default function AdminConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  busyLabel,
  isBusy,
  tone = "default",
  onCancel,
  onConfirm,
}: AdminConfirmDialogProps) {
  // Let the admin close the popup with the Escape key.
  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isBusy) onCancel()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, isBusy, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={() => {
        if (!isBusy) onCancel()
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/15 text-[#FF8A00]">
            <TriangleAlert aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isBusy}
            className="h-10 rounded-lg px-4"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={isBusy}
            className={
              tone === "danger"
                ? "h-10 gap-2 rounded-lg bg-rose-600 px-4 font-semibold text-white hover:bg-rose-700"
                : "h-10 gap-2 rounded-lg bg-[#FF8A00] px-4 font-semibold text-[#0B1F3A] hover:bg-[#E67C00]"
            }
          >
            {isBusy && (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            )}
            {isBusy ? busyLabel : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
