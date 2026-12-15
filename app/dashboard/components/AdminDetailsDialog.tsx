"use client"

import { useEffect, type ReactNode } from "react"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"

type AdminDetailsDialogProps = {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
}

// Read-only popup shell. The caller passes the detail rows as children,
// so equipment and rentals can share the same look.
export default function AdminDetailsDialog({
  title,
  subtitle,
  onClose,
  children,
}: AdminDetailsDialogProps) {
  // Let the admin close the popup with the Escape key.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-[#0B1F3A] dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close"
            className="size-9 shrink-0 rounded-lg p-0"
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  )
}

// One "Label: value" row inside AdminDetailsDialog.
export function AdminDetailRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/60 py-2.5 last:border-0">
      <span className="shrink-0 text-sm text-muted-foreground">{label}</span>
      <span className="min-w-0 text-right text-sm font-medium break-words text-foreground">
        {children}
      </span>
    </div>
  )
}
