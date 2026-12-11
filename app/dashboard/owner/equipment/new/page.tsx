"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import {
  ClipboardList,
  Image as ImageIcon,
  Info,
  UploadCloud,
  Wallet,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const categoryLabels: Record<string, string> = {
  construction: "Construction",
  agriculture: "Agriculture",
  landscaping: "Landscaping",
  "material-handling": "Material Handling",
  other: "Other",
}
const availabilityLabels: Record<string, string> = {
  available: "Available",
  unavailable: "Unavailable",
}
const conditionLabels: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  good: "Good",
  fair: "Fair",
}

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const textareaClass =
  "min-h-28 w-full rounded-xl border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const labelClass = "mb-2 block text-sm font-medium text-foreground"
const errorClass = "mt-1.5 text-xs text-destructive"

type FormErrors = Record<string, string>

export default function AddEquipmentPage() {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageUrlRef = useRef<string | null>(null)

  const [category, setCategory] = useState("")
  const [availability, setAvailability] = useState("")
  const [condition, setCondition] = useState("")
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Clean up the temporary preview URL when the page closes.
  useEffect(() => {
    return () => {
      if (imageUrlRef.current) {
        URL.revokeObjectURL(imageUrlRef.current)
      }
    }
  }, [])

  function clearError(field: string) {
    setErrors((current) => ({ ...current, [field]: "" }))
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""

    if (!file) {
      return
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error("Please choose a JPG, PNG, or WEBP image.")
      return
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image must be 5 MB or smaller.")
      return
    }

    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current)
    }

    const previewUrl = URL.createObjectURL(file)
    imageUrlRef.current = previewUrl
    setImagePreview(previewUrl)
    clearError("image")
  }

  function removeImage() {
    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current)
    }

    imageUrlRef.current = null
    setImagePreview(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  function validateForm(form: HTMLFormElement) {
    const data = new FormData(form)
    const nextErrors: FormErrors = {}

    const name = String(data.get("name") ?? "").trim()
    const description = String(data.get("description") ?? "").trim()
    const brand = String(data.get("brand") ?? "").trim()
    const model = String(data.get("model") ?? "").trim()
    const location = String(data.get("location") ?? "").trim()
    const priceText = String(data.get("price") ?? "").trim()
    const quantityText = String(data.get("quantity") ?? "").trim()

    if (!name) nextErrors.name = "Equipment name is required."
    if (!description) nextErrors.description = "Description is required."
    if (!category) nextErrors.category = "Please select a category."
    if (!brand) nextErrors.brand = "Brand is required."
    if (!model) nextErrors.model = "Model is required."

    const price = Number(priceText)
    if (!priceText) {
      nextErrors.price = "Rental price is required."
    } else if (Number.isNaN(price) || price <= 0) {
      nextErrors.price = "Enter a price greater than 0."
    }

    if (!location) nextErrors.location = "Location is required."
    if (!availability) nextErrors.availability = "Please select availability."

    if (!condition) nextErrors.condition = "Please select equipment condition."

    const quantity = Number(quantityText)
    if (!quantityText) {
      nextErrors.quantity = "Quantity is required."
    } else if (!Number.isInteger(quantity) || quantity < 1) {
      nextErrors.quantity = "Enter a whole number of at least 1."
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!formRef.current || isSubmitting) {
      return
    }

    if (!validateForm(formRef.current)) {
      toast.error("Please fix the highlighted fields.")
      return
    }

    setIsSubmitting(true)

    try {
      // UI only: no API call and no data is saved.
      toast.info("Form details are valid. Nothing was saved because this page is UI only.")
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleCancel() {
    router.push("/dashboard/owner")
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
        <Link
          href="/dashboard"
          className="text-muted-foreground transition-colors hover:text-[#2563EB]"
        >
          Dashboard
        </Link>
        <span className="text-muted-foreground/60">/</span>
        <span className="text-muted-foreground">Equipment</span>
        <span className="text-muted-foreground/60">/</span>
        <span className="font-medium text-foreground">Add Equipment</span>
      </nav>

      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Add New Equipment
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          List your equipment and make it available for customers to rent.
        </p>
      </header>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Information */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <Info aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Basic Information
                </h2>
                <p className="text-xs text-muted-foreground">
                  Tell customers what you are offering.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Equipment Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Excavator CAT 320"
                  className={inputClass}
                  aria-invalid={Boolean(errors.name)}
                  onChange={() => clearError("name")}
                />
                {errors.name && <p className={errorClass}>{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="brand" className={labelClass}>
                  Equipment Brand
                </label>
                <input
                  id="brand"
                  name="brand"
                  type="text"
                  placeholder="e.g. Caterpillar"
                  className={inputClass}
                  aria-invalid={Boolean(errors.brand)}
                  onChange={() => clearError("brand")}
                />
                {errors.brand && <p className={errorClass}>{errors.brand}</p>}
              </div>

              <div>
                <label htmlFor="category" className={labelClass}>
                  Category
                </label>
                <Select
                  value={category}
                  onValueChange={(value) => {
                    if (value) {
                      setCategory(value)
                      clearError("category")
                    }
                  }}
                >
                  <SelectTrigger id="category" className="h-11 w-full rounded-xl" aria-invalid={Boolean(errors.category)}>
                    <SelectValue>
                      {(value: string | null) =>
                        value ? categoryLabels[value] : "Select a category"
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="construction" label="Construction">Construction</SelectItem>
                    <SelectItem value="agriculture" label="Agriculture">Agriculture</SelectItem>
                    <SelectItem value="landscaping" label="Landscaping">Landscaping</SelectItem>
                    <SelectItem value="material-handling" label="Material Handling">Material Handling</SelectItem>
                    <SelectItem value="other" label="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.category && <p className={errorClass}>{errors.category}</p>}
              </div>

              <div>
                <label htmlFor="model" className={labelClass}>
                  Model
                </label>
                <input
                  id="model"
                  name="model"
                  type="text"
                  placeholder="e.g. 320D"
                  className={inputClass}
                  aria-invalid={Boolean(errors.model)}
                  onChange={() => clearError("model")}
                />
                {errors.model && <p className={errorClass}>{errors.model}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description" className={labelClass}>
                  Equipment Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe the equipment, its features, and how it can be used..."
                  className={textareaClass}
                  aria-invalid={Boolean(errors.description)}
                  onChange={() => clearError("description")}
                />
                {errors.description && (
                  <p className={errorClass}>{errors.description}</p>
                )}
              </div>
            </div>
          </section>

          {/* Rental Information */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <Wallet aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Rental Information
                </h2>
                <p className="text-xs text-muted-foreground">
                  Set your price, location, and availability.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="price" className={labelClass}>
                  Rental Price Per Day
                </label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className={inputClass}
                  aria-invalid={Boolean(errors.price)}
                  onChange={() => clearError("price")}
                />
                {errors.price && <p className={errorClass}>{errors.price}</p>}
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Dhaka, Bangladesh"
                  className={inputClass}
                  aria-invalid={Boolean(errors.location)}
                  onChange={() => clearError("location")}
                />
                {errors.location && <p className={errorClass}>{errors.location}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="availability" className={labelClass}>
                  Availability
                </label>
                <Select
                  value={availability}
                  onValueChange={(value) => {
                    if (value) {
                      setAvailability(value)
                      clearError("availability")
                    }
                  }}
                >
                  <SelectTrigger id="availability" className="h-11 w-full rounded-xl" aria-invalid={Boolean(errors.availability)}>
                    <SelectValue>
                      {(value: string | null) =>
                        value ? availabilityLabels[value] : "Select availability"
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available" label="Available">Available</SelectItem>
                    <SelectItem value="unavailable" label="Unavailable">Unavailable</SelectItem>
                  </SelectContent>
                </Select>
                {errors.availability && (
                  <p className={errorClass}>{errors.availability}</p>
                )}
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          {/* Equipment Image */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <ImageIcon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Equipment Image
                </h2>
                <p className="text-xs text-muted-foreground">
                  Add a clear photo of your equipment.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-4 py-7 text-center">
              {imagePreview ? (
                <div className="relative size-32 overflow-hidden rounded-xl border border-border">
                  <Image
                    src={imagePreview}
                    alt="Equipment image preview"
                    fill
                    unoptimized
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                  <UploadCloud aria-hidden="true" className="size-6" />
                </span>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                aria-label="Equipment image"
                className="hidden"
              />

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2563EB]/30 px-3 py-2 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-accent"
                >
                  <UploadCloud aria-hidden="true" className="size-4" />
                  {imagePreview ? "Change Image" : "Upload Image"}
                </button>

                {imagePreview && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <X aria-hidden="true" className="size-4" />
                    Remove
                  </button>
                )}
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                JPG, PNG, or WEBP · maximum 5 MB
              </p>
            </div>
          </section>

          {/* Additional Information */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <ClipboardList aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Additional Information
                </h2>
                <p className="text-xs text-muted-foreground">
                  Condition and available quantity.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="condition" className={labelClass}>
                  Equipment Condition
                </label>
                <Select
                  value={condition}
                  onValueChange={(value) => {
                    if (value) {
                      setCondition(value)
                      clearError("condition")
                    }
                  }}
                >
                  <SelectTrigger id="condition" className="h-11 w-full rounded-xl" aria-invalid={Boolean(errors.condition)}>
                    <SelectValue>
                      {(value: string | null) =>
                        value ? conditionLabels[value] : "Select condition"
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new" label="New">New</SelectItem>
                    <SelectItem value="like-new" label="Like New">Like New</SelectItem>
                    <SelectItem value="good" label="Good">Good</SelectItem>
                    <SelectItem value="fair" label="Fair">Fair</SelectItem>
                  </SelectContent>
                </Select>
                {errors.condition && <p className={errorClass}>{errors.condition}</p>}
              </div>

              <div>
                <label htmlFor="quantity" className={labelClass}>
                  Quantity Available
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="1"
                  className={inputClass}
                  aria-invalid={Boolean(errors.quantity)}
                  onChange={() => clearError("quantity")}
                />
                {errors.quantity && <p className={errorClass}>{errors.quantity}</p>}
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end lg:col-span-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="h-11 rounded-xl px-5"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 rounded-xl bg-[#2563EB] px-5 font-semibold text-white transition-all hover:bg-[#1D4ED8] hover:shadow-md"
          >
            {isSubmitting ? "Adding Equipment..." : "Add Equipment"}
          </Button>
        </div>
      </form>
    </div>
  )
}
