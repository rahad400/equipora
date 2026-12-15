import Link from "next/link"
import { ArrowRight } from "lucide-react"

// Shared home section heading: blue accent bar, title, subtitle,
// and an optional "View All" pill link on the right.
export default function SectionHeader({
  id,
  title,
  subtitle,
  linkHref,
  linkLabel,
}: {
  id: string
  title: string
  subtitle: string
  linkHref?: string
  linkLabel?: string
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-1.5 w-10 rounded-full bg-[#2563EB]"
          />
          <h2
            id={id}
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {title}
          </h2>
        </div>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      </div>

      {linkHref && linkLabel ? (
        <Link
          href={linkHref}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-card px-4 py-2 text-sm font-semibold text-[#2563EB] shadow-sm transition-colors hover:bg-accent hover:text-[#1D4ED8] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
        >
          {linkLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </div>
  )
}
