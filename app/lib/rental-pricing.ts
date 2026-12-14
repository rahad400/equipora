export type RentalType = "daily" | "weekly" | "monthly"

const MS_PER_DAY = 24 * 60 * 60 * 1000

export function getRentalType(value: string | undefined): RentalType {
  const rentalType = value?.trim().toLowerCase() ?? ""

  if (rentalType === "weekly" || rentalType === "monthly") {
    return rentalType
  }

  return "daily"
}

export function getInclusiveDayCount(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00.000Z`)
  const end = new Date(`${endDate}T00:00:00.000Z`)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0
  }

  const dayCount =
    Math.floor((end.getTime() - start.getTime()) / MS_PER_DAY) + 1

  return dayCount > 0 ? dayCount : 0
}

export function getBillingUnits(rentalType: RentalType, dayCount: number) {
  if (dayCount < 1) {
    return 0
  }

  if (rentalType === "weekly") {
    return Math.ceil(dayCount / 7)
  }

  if (rentalType === "monthly") {
    return Math.ceil(dayCount / 30)
  }

  return dayCount
}

export function getRentalUnitLabel(rentalType: RentalType) {
  if (rentalType === "weekly") {
    return "week"
  }

  if (rentalType === "monthly") {
    return "month"
  }

  return "day"
}

export function getRentalTypeLabel(rentalType: RentalType) {
  if (rentalType === "weekly") {
    return "Weekly"
  }

  if (rentalType === "monthly") {
    return "Monthly"
  }

  return "Daily"
}

export function calculateRentalTotal({
  price,
  rentalType,
  startDate,
  endDate,
  quantity,
}: {
  price: number
  rentalType?: string
  startDate: string
  endDate: string
  quantity: number
}) {
  const normalizedType = getRentalType(rentalType)
  const dayCount = getInclusiveDayCount(startDate, endDate)
  const billingUnits = getBillingUnits(normalizedType, dayCount)
  const unitPrice = Number(price)
  const selectedQuantity = Number(quantity)

  if (
    dayCount < 1 ||
    billingUnits < 1 ||
    !Number.isFinite(unitPrice) ||
    unitPrice <= 0 ||
    !Number.isInteger(selectedQuantity) ||
    selectedQuantity < 1
  ) {
    return {
      rentalType: normalizedType,
      dayCount,
      billingUnits: 0,
      unitLabel: getRentalUnitLabel(normalizedType),
      unitPrice: Number.isFinite(unitPrice) ? unitPrice : 0,
      quantity: selectedQuantity,
      totalAmount: 0,
    }
  }

  return {
    rentalType: normalizedType,
    dayCount,
    billingUnits,
    unitLabel: getRentalUnitLabel(normalizedType),
    unitPrice,
    quantity: selectedQuantity,
    totalAmount: unitPrice * billingUnits * selectedQuantity,
  }
}

export function getTodayDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}
