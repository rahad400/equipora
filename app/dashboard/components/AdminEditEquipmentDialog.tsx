"use client"

import { useState } from "react"
import { Loader2, X } from "lucide-react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import { updateAdminEquipment } from "@/app/lib/actions/dashboard"
import { equipmentCategories } from "@/app/lib/categories"
import { Button } from "@/components/ui/button"

type AdminEditEquipmentDialogProps = {
  equipment: EquipmentData
  onClose: () => void
  onSaved: (updated: EquipmentData) => void
}

const inputClass =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/25"
const labelClass = "text-sm font-medium text-foreground"

// Small edit form so an admin can fix a listing (name, photo, price, ...)
// without needing the owner's account.
export default function AdminEditEquipmentDialog({
  equipment,
  onClose,
  onSaved,
}: AdminEditEquipmentDialogProps) {
  const [name, setName] = useState(equipment.name)
  const [image, setImage] = useState(equipment.image || "")
  const [category, setCategory] = useState(equipment.category)
  const [price, setPrice] = useState(String(equipment.price))
  const [location, setLocation] = useState(equipment.location)
  const [quantity, setQuantity] = useState(String(equipment.quantity))
  const [description, setDescription] = useState(equipment.description || "")
  const [isSaving, setIsSaving] = useState(false)

  // Keep the current category selectable even if it is a legacy value.
  const categoryOptions = equipmentCategories.some(
    (item) => item.value === category
  )
    ? equipmentCategories
    : [...equipmentCategories, { value: category, label: category }]

  async function handleSave() {
    if (!equipment._id) return

    const priceNumber = Number(price)
    const quantityNumber = Number(quantity)

    if (!name.trim() || !location.trim()) {
      toast.error("Name and location are required.")
      return
    }
    if (!Number.isFinite(priceNumber) || priceNumber <= 0) {
      toast.error("Enter a valid price.")
      return
    }
    if (!Number.isInteger(quantityNumber) || quantityNumber < 1) {
      toast.error("Enter a valid quantity.")
      return
    }

    try {
      setIsSaving(true)
      await updateAdminEquipment(equipment._id, {
        name: name.trim(),
        image: image.trim(),
        category,
        price: priceNumber,
        location: location.trim(),
        quantity: quantityNumber,
        description: description.trim(),
      })
      toast.success(`${name.trim()} updated.`)
      onSaved({
        ...equipment,
        name: name.trim(),
        image: image.trim(),
        category,
        price: priceNumber,
        location: location.trim(),
        quantity: quantityNumber,
        description: description.trim(),
      })
      onClose()
    } catch (saveError) {
      toast.error(
        saveError instanceof Error
          ? saveError.message
          : "Unable to update this equipment."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${equipment.name}`}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
              Edit Equipment
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Update this listing&apos;s details.
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close"
            className="size-9 rounded-lg p-0"
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-edit-name" className={labelClass}>
              Name
            </label>
            <input
              id="admin-edit-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-edit-image" className={labelClass}>
              Image URL
            </label>
            <input
              id="admin-edit-image"
              value={image}
              onChange={(event) => setImage(event.target.value)}
              placeholder="https://..."
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-edit-category" className={labelClass}>
                Category
              </label>
              <select
                id="admin-edit-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className={inputClass}
              >
                {categoryOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-edit-price" className={labelClass}>
                Price
              </label>
              <input
                id="admin-edit-price"
                type="number"
                min="1"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-edit-location" className={labelClass}>
                Location
              </label>
              <input
                id="admin-edit-location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-edit-quantity" className={labelClass}>
                Quantity
              </label>
              <input
                id="admin-edit-quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-edit-description" className={labelClass}>
              Description
            </label>
            <textarea
              id="admin-edit-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/25"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
            className="h-10 rounded-lg px-4"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="h-10 gap-2 rounded-lg bg-[#FF8A00] px-4 font-semibold text-[#0B1F3A] hover:bg-[#E67C00]"
          >
            {isSaving && (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            )}
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  )
}
