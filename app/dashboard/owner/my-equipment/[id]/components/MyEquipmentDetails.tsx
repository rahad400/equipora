"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Calendar,
  Clock3,
  ScrollText,
  Cpu,
  FileText,
  ImageOff,
  Layers,
  MapPin,
  PackageSearch,
  Pencil,
  RotateCcw,
  ShieldCheck,
  Tag,
  Trash2,
} from "lucide-react"

import type { EquipmentData } from "@/app/Types/equipment"
import { deleteEquipment, getMyEquipmentById } from "@/app/lib/actions/actions"
import { useSession } from "@/app/lib/client-auth"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

import DeleteEquipmentDialog from "../../components/DeleteEquipmentDialog"
import {
  formatCategory,
  formatCondition,
  formatCreatedDate,
  formatPrice,
  getApprovalStatusInfo,
  getStatusInfo,
} from "../../components/equipmentFormatters"
import {
  getRentalType,
  getRentalTypeLabel,
  getRentalUnitLabel,
} from "@/app/lib/rental-pricing"

type MyEquipmentDetailsProps = {
  equipmentId: string
}

export default function MyEquipmentDetails({
  equipmentId,
}: MyEquipmentDetailsProps) {
  const router = useRouter()
  const { data: session, isPending } = useSession()

  const [equipment, setEquipment] = useState<EquipmentData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [imageFailed, setImageFailed] = useState(false)

  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const ownerId = session?.user?.id

  // Fetch single equipment details belonging to the authenticated owner
  useEffect(() => {
    let isActive = true

    const fetchDetails = async () => {
      if (isPending) return

      if (!ownerId) {
        setIsLoading(false)
        setFetchError(null)
        setEquipment(null)
        return
      }

      try {
        setIsLoading(true)
        setFetchError(null)
        setImageFailed(false)

        const result = await getMyEquipmentById(equipmentId)

        if (isActive) {
          setEquipment(result)
        }
      } catch (error) {
        if (isActive) {
          const message =
            error instanceof Error
              ? error.message
              : "Unable to load equipment details right now."
          setFetchError(message)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    fetchDetails()

    return () => {
      isActive = false
    }
  }, [equipmentId, ownerId, isPending])

  // Retry loading details on error
  const handleRetry = async () => {
    if (!ownerId) return

    try {
      setIsLoading(true)
      setFetchError(null)
      setImageFailed(false)

      const result = await getMyEquipmentById(equipmentId)
      setEquipment(result)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to load equipment details right now."
      setFetchError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  // Delete equipment after confirmation
  const handleConfirmDelete = async () => {
    if (!equipment?._id) {
      toast.error("Equipment ID not found")
      return
    }

    try {
      setIsDeleting(true)

      await deleteEquipment(equipment._id)

      toast.success("Equipment deleted successfully")
      setIsDeleteOpen(false)
      router.push("/dashboard/owner/my-equipment")
      router.refresh()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete equipment"
      )
    } finally {
      setIsDeleting(false)
    }
  }

  const backButton = (
    <Link
      href="/dashboard/owner/my-equipment"
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "-ml-2 w-fit gap-2 rounded-xl text-muted-foreground hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
      )}
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      Back to My Equipment
    </Link>
  )

  // Loading skeleton state
  if (isPending || isLoading) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <Skeleton className="h-9 w-44 rounded-xl" />

        <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-6 w-44 rounded-full" />
            <Skeleton className="h-9 w-72 max-w-full" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-36 rounded-xl" />
            <Skeleton className="h-10 w-36 rounded-xl" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
            <Skeleton className="h-44 w-full rounded-2xl" />
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-96 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  // Authentication state
  if (!ownerId) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        {backButton}
        <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-foreground">
            Please sign in
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to view your equipment details.
          </p>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-10 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
            )}
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  // Error state
  if (fetchError) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        {backButton}
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-sm">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertTriangle aria-hidden="true" className="size-7" />
          </span>

          <h1 className="mt-4 text-lg font-semibold text-foreground">
            Failed to Load Equipment Details
          </h1>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {fetchError}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              onClick={handleRetry}
              className="h-10 gap-2 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Try Again
            </Button>

            <Link
              href="/dashboard/owner/my-equipment"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 rounded-xl px-5"
              )}
            >
              Back to My Equipment
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Not found or unauthorized equipment state
  if (!equipment) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        {backButton}
        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-sm">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
            <PackageSearch aria-hidden="true" className="size-8" />
          </span>

          <h1 className="mt-5 text-xl font-semibold text-foreground">
            Equipment Not Found
          </h1>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            This equipment could not be found or you do not have permission to
            view it.
          </p>

          <Link
            href="/dashboard/owner/my-equipment"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-10 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
            )}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to My Equipment
          </Link>
        </div>
      </div>
    )
  }

  const showImage = Boolean(equipment.image) && !imageFailed
  const statusInfo = getStatusInfo(equipment.availability)
  const approvalInfo = getApprovalStatusInfo(equipment.status)
  const rentalUnit = getRentalUnitLabel(getRentalType(equipment.rentalType))
  const rentalTypeLabel = getRentalTypeLabel(getRentalType(equipment.rentalType))
  const approvalKey = equipment.status?.toLowerCase() || "approved"

  const specificationItems = [
    {
      label: "Category",
      value: formatCategory(equipment.category),
      icon: Tag,
    },
    {
      label: "Brand",
      value: equipment.brand || "Not specified",
      icon: BadgeCheck,
    },
    {
      label: "Model",
      value: equipment.model || "Not specified",
      icon: Cpu,
    },
    {
      label: "Condition",
      value: formatCondition(equipment.condition),
      icon: ShieldCheck,
    },
    {
      label: "Quantity",
      value: `${equipment.quantity ?? 1} ${
        (equipment.quantity ?? 1) === 1 ? "unit" : "units"
      }`,
      icon: Layers,
    },
    {
      label: "Location",
      value: equipment.location || "Not specified",
      icon: MapPin,
    },
    {
      label: "Listed Date",
      value: formatCreatedDate(equipment.createdAt),
      icon: Calendar,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {backButton}
      </div>

      {/* Header & Actions */}
      <header className="flex flex-col gap-4 border-b border-border/60 pb-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="px-2.5 py-1 text-xs">
              <Tag aria-hidden="true" className="size-3" />
              {formatCategory(equipment.category)}
            </Badge>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                statusInfo.badgeClass
              )}
            >
              <span
                className={cn("size-1.5 rounded-full", statusInfo.dotClass)}
              />
              {statusInfo.label}
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                approvalInfo.badgeClass
              )}
            >
              <span
                className={cn("size-1.5 rounded-full", approvalInfo.dotClass)}
              />
              {approvalInfo.label}
            </span>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {equipment.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Listed on {formatCreatedDate(equipment.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {equipment._id ? (
            <Link
              href={`/dashboard/owner/my-equipment/${equipment._id}/edit`}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 gap-2 rounded-xl px-4"
              )}
            >
              <Pencil aria-hidden="true" className="size-4" />
              Edit Equipment
            </Link>
          ) : (
            <Button
              type="button"
              variant="outline"
              disabled
              className="h-10 gap-2 rounded-xl px-4"
            >
              <Pencil aria-hidden="true" className="size-4" />
              Edit Equipment
            </Button>
          )}

          <Button
            type="button"
            variant="destructive"
            onClick={() => setIsDeleteOpen(true)}
            className="h-10 gap-2 rounded-xl px-4"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            Delete Equipment
          </Button>
        </div>
      </header>

      {approvalKey !== "approved" && (
        <div className="flex gap-3 rounded-2xl border border-[#2563EB]/40 bg-[#2563EB]/10 p-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#9A5200] dark:text-[#93C5FD]">
            <Clock3 aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {approvalKey === "pending"
                ? "Waiting for admin approval"
                : "This listing was rejected"}
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {approvalKey === "pending"
                ? "Customers cannot see or rent this equipment until an admin approves it."
                : "Customers cannot see or rent this equipment. Edit the details and contact support if you think this was a mistake."}
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Image + Description */}
        <div className="space-y-6 lg:col-span-7">
          <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="relative aspect-[16/10] w-full bg-muted">
              {showImage ? (
                <Image
                  src={equipment.image}
                  alt={equipment.name}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <ImageOff aria-hidden="true" className="size-10" />
                  <span className="text-sm font-medium">
                    No image available
                  </span>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
                <FileText aria-hidden="true" className="size-4" />
              </span>
              <h2 className="text-lg font-semibold text-foreground">
                Description
              </h2>
            </div>

            <Separator className="my-4" />

            <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground sm:text-base">
              {equipment.description?.trim()
                ? equipment.description
                : "No description has been provided for this equipment."}
            </p>
          </section>

          {equipment.rentalTerms?.trim() && (
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
                  <ScrollText aria-hidden="true" className="size-4" />
                </span>
                <h2 className="text-lg font-semibold text-foreground">
                  Rental Terms
                </h2>
              </div>

              <Separator className="my-4" />

              <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground sm:text-base">
                {equipment.rentalTerms}
              </p>
            </section>
          )}
        </div>

        {/* Right Column: Pricing + Specifications */}
        <aside className="lg:col-span-5">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {rentalTypeLabel} Rental Price
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-[#2563EB] dark:text-[#93C5FD]">
                  ${formatPrice(equipment.price)}
                  <span className="ml-1.5 text-sm font-medium text-muted-foreground">
                    / {rentalUnit}
                  </span>
                </p>
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
                  statusInfo.badgeClass
                )}
              >
                <span
                  className={cn("size-1.5 rounded-full", statusInfo.dotClass)}
                />
                {statusInfo.label}
              </span>
            </div>

            <Separator className="my-5" />

            <h2 className="text-base font-semibold text-foreground">
              Equipment Specifications
            </h2>

            <dl className="mt-4 divide-y divide-border/70">
              {specificationItems.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Icon aria-hidden="true" className="size-4 shrink-0" />
                      {item.label}
                    </dt>
                    <dd className="text-right font-medium text-foreground">
                      {item.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </section>
        </aside>
      </div>

      {/* Delete Confirmation Dialog */}
      <DeleteEquipmentDialog
        equipment={equipment}
        open={isDeleteOpen}
        isDeleting={isDeleting}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setIsDeleteOpen(false)
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
