"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import {
  AlertTriangle,
  ArrowLeft,
  ClipboardList,
  Image as ImageIcon,
  ImagePlus,
  Info,
  Link as LinkIcon,
  Loader2,
  PackageSearch,
  RotateCcw,
  Save,
  Upload,
  Wallet,
  X,
} from "lucide-react"

import { getMyEquipmentById, updateEquipment } from "@/app/lib/actions/actions"
import {
  isImageUploadAvailable,
  uploadImageToImgbb,
} from "@/app/lib/actions/image-upload"
import { isValidImageUrl } from "@/app/lib/actions/image"
import { useSession } from "@/app/lib/client-auth"
import type { EquipmentData } from "@/app/Types/equipment"
import { equipmentCategories } from "@/app/lib/categories"
import { Button, buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

type EditEquipmentFormProps = {
  equipmentId: string
}

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const textareaClass =
  "min-h-28 w-full resize-none rounded-xl border border-input bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const labelClass = "mb-2 block text-sm font-medium text-foreground"
const cardClass = "rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
const sectionIconClass =
  "flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]"

const categoryOptions = equipmentCategories

const availabilityOptions = [
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
]

const conditionOptions = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
]

export default function EditEquipmentForm({
  equipmentId,
}: EditEquipmentFormProps) {
  const router = useRouter()
  const { data: session, isPending } = useSession()

  const [isFetching, setIsFetching] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [imageType, setImageType] = useState<"upload" | "url">("url")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState("")
  const [previewImage, setPreviewImage] = useState("")
  const previewUrlRef = useRef<string | null>(null)

  const [existingEquipment, setExistingEquipment] =
    useState<EquipmentData | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    brand: "",
    model: "",
    category: "",
    price: "",
    location: "",
    availability: "available",
    condition: "good",
    quantity: "1",
    rentalType: "daily",
    rentalTerms: "",
  })

  const ownerId = session?.user?.id

  const clearPreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
  }, [])

  // Release temporary object URL on unmount
  useEffect(() => {
    return () => {
      clearPreviewUrl()
    }
  }, [clearPreviewUrl])

  // Populate form state from fetched equipment
  const populateForm = useCallback(
    (item: EquipmentData) => {
      setExistingEquipment(item)
      setFormData({
        name: item.name ?? "",
        description: item.description ?? "",
        brand: item.brand ?? "",
        model: item.model ?? "",
        category: item.category ?? "",
        price: item.price !== undefined ? String(item.price) : "",
        location: item.location ?? "",
        availability: item.availability || "available",
        condition: item.condition || "good",
        quantity: item.quantity !== undefined ? String(item.quantity) : "1",
        rentalType: item.rentalType || "daily",
        rentalTerms: item.rentalTerms ?? "",
      })

      clearPreviewUrl()
      setImageFile(null)
      setImageUrl(item.image ?? "")
      setPreviewImage(item.image ?? "")
      setImageType(item.image ? "url" : "upload")
    },
    [clearPreviewUrl]
  )

  // Fetch existing equipment belonging to the authenticated owner
  useEffect(() => {
    let isActive = true

    const loadEquipment = async () => {
      if (isPending) return

      if (!ownerId) {
        setIsFetching(false)
        setFetchError(null)
        setNotFound(false)
        return
      }

      try {
        setIsFetching(true)
        setFetchError(null)
        setNotFound(false)

        const result = await getMyEquipmentById(equipmentId)

        if (!isActive) return

        if (!result) {
          setNotFound(true)
          setExistingEquipment(null)
          return
        }

        populateForm(result)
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
          setIsFetching(false)
        }
      }
    }

    loadEquipment()

    return () => {
      isActive = false
    }
  }, [equipmentId, ownerId, isPending, populateForm])

  // Retry loading equipment on error
  const handleRetry = async () => {
    if (!ownerId) return

    try {
      setIsFetching(true)
      setFetchError(null)
      setNotFound(false)

      const result = await getMyEquipmentById(equipmentId)

      if (!result) {
        setNotFound(true)
        setExistingEquipment(null)
        return
      }

      populateForm(result)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to load equipment details right now."
      setFetchError(message)
      toast.error(message)
    } finally {
      setIsFetching(false)
    }
  }

  // Handle text/select input changes
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle device image selection
  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]

    if (!file) return

    const canUploadImage = await isImageUploadAvailable()

    if (!canUploadImage) {
      toast.error(
        "Image upload is unavailable right now. Please switch to Image URL."
      )
      event.target.value = ""
      return
    }

    const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"]

    if (!allowedImageTypes.includes(file.type)) {
      toast.error("Please select a JPG, PNG, or WEBP image.")
      event.target.value = ""
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.")
      event.target.value = ""
      return
    }

    clearPreviewUrl()
    const previewUrl = URL.createObjectURL(file)
    previewUrlRef.current = previewUrl

    setPreviewImage(previewUrl)
    setImageFile(file)
    setImageUrl("")
    event.target.value = ""
  }

  // Handle image URL change
  const handleImageUrl = (value: string) => {
    clearPreviewUrl()
    setImageUrl(value)
    setImageFile(null)
    setPreviewImage(value)
  }

  // Remove selected or existing image
  const handleRemoveImage = () => {
    clearPreviewUrl()
    setImageFile(null)
    setImageUrl("")
    setPreviewImage("")
  }

  // Submit updated equipment
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSaving) return

    if (!formData.name.trim()) {
      toast.error("Equipment name is required.")
      return
    }

    if (!formData.category) {
      toast.error("Please select a category.")
      return
    }

    if (!formData.price || Number(formData.price) <= 0) {
      toast.error("Please enter a valid rental price.")
      return
    }

    if (!formData.location.trim()) {
      toast.error("Location is required.")
      return
    }

    if (!formData.quantity || Number(formData.quantity) < 1) {
      toast.error("Quantity must be at least 1.")
      return
    }

    if (!imageFile && !imageUrl.trim()) {
      toast.error("Please upload an image or provide an image URL.")
      return
    }

    if (!imageFile && !isValidImageUrl(imageUrl)) {
      toast.error("Please enter a valid http or https image URL.")
      return
    }

    try {
      setIsSaving(true)

      let finalImageUrl = imageUrl.trim()

      // Upload replacement image to ImgBB if a new file was chosen
      if (imageFile) {
        finalImageUrl = await uploadImageToImgbb(imageFile)
      }

      const updatedData: Partial<EquipmentData> = {
        name: formData.name.trim(),
        description:
          formData.description.trim() || existingEquipment?.description || "",
        brand: formData.brand.trim(),
        model: formData.model.trim(),
        category: formData.category,
        price: Number(formData.price),
        location: formData.location.trim(),
        availability: formData.availability,
        condition: formData.condition,
        quantity: Number(formData.quantity),
        rentalType: formData.rentalType,
        rentalTerms: formData.rentalTerms.trim(),
        image: finalImageUrl,
      }

      await updateEquipment(equipmentId, updatedData)

      toast.success("Equipment updated successfully!")
      router.push(`/dashboard/owner/my-equipment/${equipmentId}`)
      router.refresh()
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to update equipment right now."
      toast.error(message)
    } finally {
      setIsSaving(false)
    }
  }

  const backToDetailsLink = (
    <Link
      href={`/dashboard/owner/my-equipment/${equipmentId}`}
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "-ml-2 w-fit gap-2 rounded-xl text-muted-foreground hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
      )}
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      Back to Equipment Details
    </Link>
  )

  // Loading skeleton while fetching existing equipment
  if (isPending || isFetching) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <Skeleton className="h-9 w-48 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Skeleton className="h-80 w-full rounded-2xl" />
            <Skeleton className="h-44 w-full rounded-2xl" />
            <Skeleton className="h-44 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      </div>
    )
  }

  // Authentication state
  if (!ownerId) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        {backToDetailsLink}
        <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-foreground">
            Please sign in
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to edit your equipment listing.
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
        {backToDetailsLink}
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-sm">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertTriangle aria-hidden="true" className="size-7" />
          </span>

          <h1 className="mt-4 text-lg font-semibold text-foreground">
            Failed to Load Equipment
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
              href={`/dashboard/owner/my-equipment/${equipmentId}`}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 rounded-xl px-5"
              )}
            >
              Back to Details
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Not found or unauthorized state
  if (notFound) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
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

        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-sm">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
            <PackageSearch aria-hidden="true" className="size-8" />
          </span>

          <h1 className="mt-5 text-xl font-semibold text-foreground">
            Equipment Not Found
          </h1>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            This equipment could not be found or you do not have permission to
            edit it.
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

  const hasCustomCategory =
    Boolean(formData.category) &&
    !categoryOptions.some((option) => option.value === formData.category)

  const hasCustomAvailability =
    Boolean(formData.availability) &&
    !availabilityOptions.some(
      (option) => option.value === formData.availability
    )

  const hasCustomCondition =
    Boolean(formData.condition) &&
    !conditionOptions.some((option) => option.value === formData.condition)

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {backToDetailsLink}

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm"
      >
        <Link
          href="/dashboard/owner/my-equipment"
          className="text-muted-foreground transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
        >
          My Equipment
        </Link>
        <span className="text-muted-foreground/60">/</span>
        <Link
          href={`/dashboard/owner/my-equipment/${equipmentId}`}
          className="text-muted-foreground transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
        >
          {existingEquipment?.name || "Equipment Details"}
        </Link>
        <span className="text-muted-foreground/60">/</span>
        <span className="font-medium text-foreground">Edit</span>
      </nav>

      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Edit Equipment
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Update your equipment details, pricing, availability, or photo.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Information */}
          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className={sectionIconClass}>
                <Info aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Basic Information
                </h2>
                <p className="text-xs text-muted-foreground">
                  Keep your equipment details accurate for customers.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Equipment Name *
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Excavator Machine"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="brand" className={labelClass}>
                  Brand
                </label>
                <input
                  id="brand"
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="e.g. Caterpillar"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="model" className={labelClass}>
                  Model
                </label>
                <input
                  id="model"
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="e.g. CAT 320D"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="category" className={labelClass}>
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select category</option>
                  {categoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                  {hasCustomCategory && (
                    <option value={formData.category}>
                      {formData.category}
                    </option>
                  )}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your equipment..."
                  className={textareaClass}
                />
              </div>
            </div>
          </section>

          {/* Pricing and Location */}
          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className={sectionIconClass}>
                <Wallet aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Pricing &amp; Location
                </h2>
                <p className="text-xs text-muted-foreground">
                  Adjust your rental rate or where the equipment is based.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="price" className={labelClass}>
                  Rental Price ($) *
                </label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="1"
                  placeholder="e.g. 2500"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="rentalType" className={labelClass}>
                  Rental Type *
                </label>
                <select
                  id="rentalType"
                  name="rentalType"
                  value={formData.rentalType}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Location *
                </label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Dhaka, Bangladesh"
                  required
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Additional Information */}
          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className={sectionIconClass}>
                <ClipboardList aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Availability &amp; Condition
                </h2>
                <p className="text-xs text-muted-foreground">
                  Update rental availability, condition, and stock quantity.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="availability" className={labelClass}>
                  Availability
                </label>
                <select
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {availabilityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                  {hasCustomAvailability && (
                    <option value={formData.availability}>
                      {formData.availability}
                    </option>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="condition" className={labelClass}>
                  Equipment Condition
                </label>
                <select
                  id="condition"
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {conditionOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                  {hasCustomCondition && (
                    <option value={formData.condition}>
                      {formData.condition}
                    </option>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="quantity" className={labelClass}>
                  Quantity *
                </label>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="rentalTerms" className={labelClass}>
                Rental Terms and Conditions
              </label>
              <textarea
                id="rentalTerms"
                name="rentalTerms"
                value={formData.rentalTerms}
                onChange={handleChange}
                rows={4}
                placeholder="e.g. Renter must return the equipment on time and cover damage beyond normal wear."
                className={textareaClass}
              />
            </div>
          </section>
        </div>

        {/* Equipment Image */}
        <div className="space-y-6">
          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className={sectionIconClass}>
                <ImageIcon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Equipment Image *
                </h2>
                <p className="text-xs text-muted-foreground">
                  Upload a replacement photo or paste an image URL.
                </p>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setImageType("upload")}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                  imageType === "upload"
                    ? "border-[#2563EB] bg-[#2563EB]/10 text-[#9A5200] dark:text-[#93C5FD]"
                    : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Upload aria-hidden="true" className="size-4" />
                Upload Image
              </button>

              <button
                type="button"
                onClick={() => setImageType("url")}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                  imageType === "url"
                    ? "border-[#2563EB] bg-[#2563EB]/10 text-[#9A5200] dark:text-[#93C5FD]"
                    : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <LinkIcon aria-hidden="true" className="size-4" />
                Image URL
              </button>
            </div>

            {imageType === "upload" && (
              <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center transition-colors hover:border-[#2563EB]/60 hover:bg-accent">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
                  <ImagePlus aria-hidden="true" className="size-6" />
                </span>

                <span className="mt-3 text-sm font-semibold text-foreground">
                  Click to upload a new image
                </span>

                <span className="mt-1 text-xs text-muted-foreground">
                  PNG, JPG or WEBP (Maximum 5MB)
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}

            {imageType === "url" && (
              <div>
                <label htmlFor="imageUrl" className={labelClass}>
                  Image URL
                </label>
                <input
                  id="imageUrl"
                  type="url"
                  value={imageUrl}
                  onChange={(event) => handleImageUrl(event.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className={inputClass}
                />
              </div>
            )}

            {previewImage && (
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">
                    Image Preview
                  </p>

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="inline-flex items-center gap-1 text-sm font-medium text-destructive transition-colors hover:text-destructive/80"
                  >
                    <X aria-hidden="true" className="size-4" />
                    Remove
                  </button>
                </div>

                <div className="relative h-56 w-full overflow-hidden rounded-xl border border-border bg-muted/30">
                  <Image
                    src={previewImage}
                    alt="Equipment preview"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-contain"
                    onError={() => {
                      if (imageType === "url") {
                        setPreviewImage("")
                        toast.error("Unable to load this image URL.")
                      }
                    }}
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end lg:col-span-3">
          <Button
            type="button"
            variant="outline"
            disabled={isSaving}
            onClick={() =>
              router.push(`/dashboard/owner/my-equipment/${equipmentId}`)
            }
            className="h-11 rounded-xl px-6"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isSaving}
            className="h-11 gap-2 rounded-xl bg-[#2563EB] px-6 font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            {isSaving ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <Save aria-hidden="true" className="size-4" />
            )}
            {isSaving ? "Saving Changes..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  )
}
