"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Heart, Loader2, Wallet, X } from "lucide-react"
import { toast } from "sonner"

import type { EquipmentData } from "@/app/Types/equipment"
import type { AppRole } from "@/app/lib/require-dashboard-role"
import { createBooking } from "@/app/lib/actions/booking"
import { addFavorite } from "@/app/lib/actions/dashboard"
import {
  calculateRentalTotal,
  getTodayDate,
} from "@/app/lib/rental-pricing"
import { Button } from "@/components/ui/button"

import BookingInformationForm from "./BookingInformationForm"
import RentalDateSelector from "./RentalDateSelector"
import RentalPriceSummary from "./RentalPriceSummary"
import RentalQuantitySelector from "./RentalQuantitySelector"

type RentalBookingCardProps = {
  equipment: EquipmentData
  role: AppRole
  customerName: string
}

export default function RentalBookingCard({
  equipment,
  role,
  customerName,
}: RentalBookingCardProps) {
  const router = useRouter()
  const todayDate = getTodayDate()
  const maxQuantity = Number.isInteger(equipment.quantity)
    ? equipment.quantity
    : 1
  const isAvailable = equipment.availability?.toLowerCase() === "available"

  const [startDate, setStartDate] = useState(todayDate)
  const [endDate, setEndDate] = useState(todayDate)
  const [quantity, setQuantity] = useState(1)
  const [name, setName] = useState(customerName)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAddingFavorite, setIsAddingFavorite] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  // Close the booking modal with the Escape key.
  useEffect(() => {
    if (!isModalOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsModalOpen(false)
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [isModalOpen])

  const pricing = calculateRentalTotal({
    price: equipment.price,
    rentalType: equipment.rentalType,
    startDate,
    endDate,
    quantity,
  })

  function handleStartDateChange(value: string) {
    setStartDate(value)

    if (endDate && value && endDate < value) {
      setEndDate(value)
    }
  }

  function handleQuantityChange(value: number) {
    if (value < 1) {
      setQuantity(1)
      return
    }

    if (value > maxQuantity) {
      setQuantity(maxQuantity)
      return
    }

    setQuantity(value)
  }

  async function handlePaymentClick() {
    if (role === "owner") {
      toast.error("Owners cannot book or rent equipment.")
      return
    }

    if (role === "admin") {
      toast.error("Admins cannot book or rent equipment.")
      return
    }

    if (!isAvailable || maxQuantity < 1) {
      toast.error("This equipment is not available for booking.")
      return
    }

    if (!startDate || !endDate) {
      toast.error("Please select rental start and end dates.")
      return
    }

    if (startDate < todayDate) {
      toast.error("The rental start date cannot be in the past.")
      return
    }

    if (endDate < startDate) {
      toast.error("The rental end date cannot be earlier than the start date.")
      return
    }

    if (!name.trim()) {
      toast.error("Please enter your name.")
      return
    }

    const phoneDigits = phoneNumber.replace(/\D/g, "")

    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      toast.error("Please enter a valid phone number.")
      return
    }

    if (!deliveryAddress.trim()) {
      toast.error("Please enter a delivery address.")
      return
    }

    if (!equipment._id) {
      toast.error("Equipment ID not found.")
      return
    }

    try {
      setIsSubmitting(true)

      const booking = await createBooking({
        equipmentId: equipment._id,
        startDate,
        endDate,
        quantity,
        customerName: name.trim(),
        phoneNumber: phoneNumber.trim(),
        deliveryAddress: deliveryAddress.trim(),
        notes: notes.trim(),
      })

      if (booking.checkoutUrl) {
        toast.success("Booking created. Redirecting to secure payment...")
        window.location.assign(booking.checkoutUrl)
        return
      }

      setIsModalOpen(false)
      toast.success(
        `Booking saved for $${booking.totalAmount.toLocaleString("en-US")}. Payment is pending — you can pay from My Rentals.`,
        {
          action: {
            label: "My Rentals",
            onClick: () => router.push("/dashboard/customer/rentals"),
          },
        }
      )
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to create this booking."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleAddFavorite() {
    if (role !== "customer") {
      toast.error("Only customers can save favorites.")
      return
    }

    if (!equipment._id) {
      toast.error("Equipment ID not found.")
      return
    }

    if (isFavorite) {
      toast.success("This equipment is already in your favorites.")
      return
    }

    try {
      setIsAddingFavorite(true)
      await addFavorite(equipment._id)
      setIsFavorite(true)
      toast.success("Added to your favorites.")
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to add favorite."

      if (message.toLowerCase().includes("already")) {
        setIsFavorite(true)
        toast.success("This equipment is already in your favorites.")
      } else {
        toast.error(message)
      }
    } finally {
      setIsAddingFavorite(false)
    }
  }

  const isBlockedRole = role === "owner" || role === "admin"
  const canCustomerPay = role === "customer" && isAvailable && maxQuantity > 0

  return (
    <>
      <aside className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-24">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Wallet aria-hidden="true" className="size-5 text-[#2563EB]" />
          Rental booking
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Book this equipment for your project and pay securely online.
        </p>

        <div className="mt-5 space-y-4">
          <RentalQuantitySelector
            quantity={quantity}
            maxQuantity={maxQuantity}
            onQuantityChange={handleQuantityChange}
          />

          <RentalPriceSummary
            unitPrice={pricing.unitPrice}
            unitLabel={pricing.unitLabel}
            dayCount={pricing.dayCount}
            billingUnits={pricing.billingUnits}
            quantity={pricing.quantity}
            totalAmount={pricing.totalAmount}
          />

          {!isAvailable && (
            <p className="text-sm text-rose-600 dark:text-rose-300">
              This equipment is currently unavailable.
            </p>
          )}

          <Button
            type="button"
            onClick={() => {
              if (isBlockedRole) {
                toast.error(
                  role === "owner"
                    ? "Owners cannot book or rent equipment."
                    : "Admins cannot book or rent equipment."
                )
                return
              }
              setIsModalOpen(true)
            }}
            disabled={!isBlockedRole && !canCustomerPay}
            aria-disabled={isBlockedRole || !canCustomerPay}
            className={`h-11 w-full rounded-xl bg-[#2563EB] font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 ${
              isBlockedRole ? "opacity-60" : ""
            }`}
          >
            Book Now
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleAddFavorite}
            disabled={isAddingFavorite}
            aria-disabled={role !== "customer"}
            className={`h-11 w-full rounded-xl font-semibold ${
              role !== "customer" ? "opacity-60" : ""
            }`}
          >
            {isAddingFavorite ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <Heart
                aria-hidden="true"
                className={`size-4 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`}
              />
            )}
            {isFavorite ? "Saved to Favorites" : "Add to Favorites"}
          </Button>

          <p className="text-xs leading-relaxed text-muted-foreground">
            You will be redirected to Stripe Checkout to complete your
            payment securely.
          </p>
        </div>
      </aside>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Book ${equipment.name}`}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-5 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Book {equipment.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Choose dates and quantity to see the total before payment.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close booking form"
                className="shrink-0 rounded-xl"
              >
                <X aria-hidden="true" className="size-5" />
              </Button>
            </div>

            <div className="mt-5 space-y-5">
              <RentalDateSelector
                startDate={startDate}
                endDate={endDate}
                minDate={todayDate}
                onStartDateChange={handleStartDateChange}
                onEndDateChange={setEndDate}
              />

              <RentalQuantitySelector
                quantity={quantity}
                maxQuantity={maxQuantity}
                onQuantityChange={handleQuantityChange}
              />

              <RentalPriceSummary
                unitPrice={pricing.unitPrice}
                unitLabel={pricing.unitLabel}
                dayCount={pricing.dayCount}
                billingUnits={pricing.billingUnits}
                quantity={pricing.quantity}
                totalAmount={pricing.totalAmount}
              />

              <BookingInformationForm
                customerName={name}
                phoneNumber={phoneNumber}
                deliveryAddress={deliveryAddress}
                notes={notes}
                onCustomerNameChange={setName}
                onPhoneNumberChange={setPhoneNumber}
                onDeliveryAddressChange={setDeliveryAddress}
                onNotesChange={setNotes}
              />

              <Button
                type="button"
                onClick={handlePaymentClick}
                disabled={isSubmitting || !canCustomerPay}
                className="h-11 w-full rounded-xl bg-[#2563EB] font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      aria-hidden="true"
                      className="size-4 animate-spin"
                    />
                    Creating booking...
                  </>
                ) : (
                  "Confirm Booking & Pay"
                )}
              </Button>

              <p className="text-xs leading-relaxed text-muted-foreground">
                After confirmation you will be redirected to Stripe Checkout
                to complete your payment securely.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
