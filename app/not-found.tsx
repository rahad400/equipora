import Link from "next/link"
import { ArrowLeft, Compass, PackageSearch } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]">
          <PackageSearch aria-hidden="true" className="size-8" />
        </span>

        <p className="mt-5 text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
          404 — Page Not Found
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          We couldn&apos;t find that page
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page you are looking for may have been moved, removed, or the link
          might be incorrect.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants(),
              "h-10 gap-2 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
            )}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Go Home
          </Link>

          <Link
            href="/all-equipment"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-10 gap-2 rounded-xl px-5"
            )}
          >
            <Compass aria-hidden="true" className="size-4" />
            Browse Equipment
          </Link>
        </div>
      </div>
    </main>
  )
}
