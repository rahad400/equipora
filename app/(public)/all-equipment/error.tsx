"use client"

import { AlertTriangle, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function AllEquipmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="bg-background">
      <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="size-7" aria-hidden="true" />
        </span>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          Something went wrong
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          We could not load the equipment list. Please check your connection and
          try again.
        </p>

        {error.message ? (
          <p className="mt-3 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
            {error.message}
          </p>
        ) : null}

        <Button
          type="button"
          onClick={reset}
          className="mt-6 h-11 gap-2 rounded-xl bg-[#2563EB] px-6 font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try Again
        </Button>
      </div>
    </main>
  )
}
