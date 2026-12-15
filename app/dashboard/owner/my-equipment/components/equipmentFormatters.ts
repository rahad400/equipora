import { getCategoryLabel } from "@/app/lib/categories"

const conditionLabels: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  good: "Good",
  fair: "Fair",
}

const statusStyles: Record<
  string,
  { label: string; badgeClass: string; dotClass: string }
> = {
  available: {
    label: "Available",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dotClass: "bg-emerald-500",
  },
  rented: {
    label: "Rented",
    badgeClass:
      "border-[#142D4E]/30 bg-[#142D4E]/10 text-[#142D4E] dark:border-white/30 dark:bg-white/10 dark:text-white",
    dotClass: "bg-[#FF8A00]",
  },
  maintenance: {
    label: "Maintenance",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dotClass: "bg-amber-500",
  },
  unavailable: {
    label: "Unavailable",
    badgeClass:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    dotClass: "bg-rose-500",
  },
}

function formatSlug(value: string, labels: Record<string, string>, fallback: string) {
  const key = value?.toLowerCase() ?? ""

  if (labels[key]) {
    return labels[key]
  }

  return key
    ? key.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
    : fallback
}

export function formatCategory(category: string) {
  return category ? getCategoryLabel(category) : "Uncategorized"
}

// Approval status badge. Older listings have no status and count as approved.
export function getApprovalStatusInfo(status?: string) {
  const key = status?.toLowerCase() || "approved"

  if (key === "pending") {
    return {
      label: "Pending",
      badgeClass:
        "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      dotClass: "bg-amber-500",
    }
  }

  if (key === "rejected") {
    return {
      label: "Rejected",
      badgeClass:
        "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
      dotClass: "bg-rose-500",
    }
  }

  return {
    label: "Approved",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dotClass: "bg-emerald-500",
  }
}

export function formatCondition(condition: string) {
  return formatSlug(condition, conditionLabels, "Not specified")
}

export function getStatusInfo(availability: string) {
  const key = availability?.toLowerCase() ?? ""

  if (statusStyles[key]) {
    return statusStyles[key]
  }

  return {
    label: availability || "Unknown",
    badgeClass: "border-border bg-muted text-muted-foreground",
    dotClass: "bg-muted-foreground",
  }
}

export function formatPrice(price: number) {
  const safePrice = Number.isFinite(price) ? price : 0
  return new Intl.NumberFormat("en-US").format(safePrice)
}

export function formatCreatedDate(createdAt?: string) {
  if (!createdAt) return "Not available"

  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return "Not available"

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date)
}
