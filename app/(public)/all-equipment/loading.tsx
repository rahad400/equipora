import { Skeleton } from "@/components/ui/skeleton"

export default function AllEquipmentLoading() {
  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Header skeleton */}
        <div className="max-w-2xl space-y-3">
          <Skeleton className="h-6 w-44 rounded-full" />
          <Skeleton className="h-10 w-80 max-w-full" />
          <Skeleton className="h-4 w-full max-w-lg" />
          <div className="flex flex-wrap gap-2 pt-2">
            <Skeleton className="h-6 w-36 rounded-full" />
            <Skeleton className="h-6 w-32 rounded-full" />
          </div>
        </div>

        {/* Filters skeleton */}
        <Skeleton className="mt-8 h-40 w-full rounded-2xl" />

        {/* Grid skeleton */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-none" />

              <div className="space-y-3 p-4 sm:p-5">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />

                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>

                <Skeleton className="h-10 w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
