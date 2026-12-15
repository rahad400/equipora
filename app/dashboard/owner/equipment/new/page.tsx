"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import {
  ArrowLeft,
  ClipboardList,
  Clock3,
  Image as ImageIcon,
  ImagePlus,
  Info,
  Link as LinkIcon,
  Loader2,
  Upload,
  Wallet,
  X,
} from "lucide-react"

import { createEquipment } from "@/app/lib/actions/actions"
import { isImageUploadAvailable, uploadImageToImgbb } from "@/app/lib/actions/image-upload"
import { isValidImageUrl } from "@/app/lib/actions/image"
import type { EquipmentData } from "@/app/Types/equipment"
import { equipmentCategories } from "@/app/lib/categories"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const textareaClass =
  "min-h-28 w-full resize-none rounded-xl border border-input bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const labelClass = "mb-2 block text-sm font-medium text-foreground"
const cardClass = "rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
const sectionIconClass =
  "flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]"

const EquipmentPage = () => {
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [imageType, setImageType] = useState<"upload" | "url">("upload")

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState("")
  const [previewImage, setPreviewImage] = useState("")
  const previewUrlRef = useRef<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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

  // Release the temporary preview URL when the page closes.
  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current)
      }
    }
  }, [])

  function clearPreviewUrl() {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
  }

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle device image selection
  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]

    if (!file) return

    const canUploadImage = await isImageUploadAvailable()

    if (!canUploadImage) {
      toast.error(
        "Image upload is unavailable right now. Please switch to Image URL."
      )
      e.target.value = ""
      return
    }

    const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"]

    if (!allowedImageTypes.includes(file.type)) {
      toast.error("Please select a JPG, PNG, or WEBP image.")
      e.target.value = ""
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.")
      e.target.value = ""
      return
    }

    clearPreviewUrl()
    const previewUrl = URL.createObjectURL(file)
    previewUrlRef.current = previewUrl

    setPreviewImage(previewUrl)
    setImageFile(file)
    setImageUrl("")
    e.target.value = ""
  }

  // Handle image URL
  const handleImageUrl = (value: string) => {
    clearPreviewUrl()
    setImageUrl(value)
    setImageFile(null)
    setPreviewImage(value)
  }

  // Remove selected image
  const handleRemoveImage = () => {
    clearPreviewUrl()
    setImageFile(null)
    setImageUrl("")
    setPreviewImage("")
  }

  // Submit equipment
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    if (loading) return

    if (!formData.name.trim()) {
      toast.error("Equipment name is required.")
      return
    }

    if (!formData.category) {
      toast.error("Please select a category.")
      return
    }

    if (!formData.price || Number(formData.price) <= 0) {
      toast.error("Please enter a valid price.")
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
      setLoading(true)

      let finalImageUrl = imageUrl.trim()

      // Upload image to ImgBB if a file is selected
      if (imageFile) {
        finalImageUrl = await uploadImageToImgbb(imageFile)
      }

      const equipmentData: EquipmentData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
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

      await createEquipment(equipmentData)

      toast.success("Equipment added! It will appear after admin approval.")

      router.push("/dashboard/owner/my-equipment")
      router.refresh()
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong."

      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => router.push("/dashboard/owner/my-equipment")}
        className="-ml-2 gap-2 text-muted-foreground hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back
      </Button>

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
        <Link
          href="/dashboard"
          className="text-muted-foreground transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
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
          Add your equipment details and make it available for rental.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="grid gap-6 lg:grid-cols-3"
      >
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
                  Tell customers what you are offering.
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
                  {equipmentCategories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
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
                  Set your rental rate and where the equipment is based.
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
                  Additional Information
                </h2>
                <p className="text-xs text-muted-foreground">
                  Availability, condition, and quantity.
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
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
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
                  <option value="new">New</option>
                  <option value="like-new">Like New</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                </select>
              </div>

              <div>
                <label htmlFor="quantity" className={labelClass}>
                  Quantity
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

        <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          {/* Equipment Image */}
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
                  Upload a file or paste an image URL.
                </p>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setImageType("upload")
                  handleRemoveImage()
                }}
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
                onClick={() => {
                  setImageType("url")
                  handleRemoveImage()
                }}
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
                  Click to upload an image
                </span>

                <span className="mt-1 text-xs text-muted-foreground">
                  PNG, JPG or WEBP (Maximum 5MB)
                </span>

                <input
                  ref={fileInputRef}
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
                  onChange={(e) => handleImageUrl(e.target.value)}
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

                  <span className="flex items-center gap-3">
                    {imageType === "upload" && (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-sm font-medium text-[#2563EB] transition-colors hover:text-[#9A5200] dark:text-[#93C5FD] dark:hover:text-[#FFB04D]"
                      >
                        Replace
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="inline-flex items-center gap-1 text-sm font-medium text-destructive transition-colors hover:text-destructive/80"
                    >
                      <X aria-hidden="true" className="size-4" />
                      Remove
                    </button>
                  </span>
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

                {imageFile && (
                  <p className="mt-2 truncate text-xs text-muted-foreground">
                    {imageFile.name}
                  </p>
                )}
              </div>
            )}
          </section>

          {/* New listings wait for admin approval before going live. */}
          <section className="flex gap-3 rounded-2xl border border-[#2563EB]/40 bg-[#2563EB]/10 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#9A5200] dark:text-[#93C5FD]">
              <Clock3 aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Pending approval
              </h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                New equipment starts as pending. It becomes visible to
                customers after an admin approves it.
              </p>
            </div>
          </section>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end lg:col-span-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/owner/my-equipment")}
            disabled={loading}
            className="h-11 rounded-xl px-6"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={loading}
            className="h-11 rounded-xl bg-[#2563EB] px-6 font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            {loading && (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            )}
            {loading ? "Adding Equipment..." : "Add Equipment"}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default EquipmentPage
