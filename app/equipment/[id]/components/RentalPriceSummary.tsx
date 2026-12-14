import { formatPrice } from "@/app/dashboard/owner/my-equipment/components/equipmentFormatters"

type RentalPriceSummaryProps = {
  unitPrice: number
  unitLabel: string
  dayCount: number
  billingUnits: number
  quantity: number
  totalAmount: number
}

export default function RentalPriceSummary({
  unitPrice,
  unitLabel,
  dayCount,
  billingUnits,
  quantity,
  totalAmount,
}: RentalPriceSummaryProps) {
  const billedLabel = billingUnits === 1 ? unitLabel : `${unitLabel}s`

  return (
    <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Price per {unitLabel}</span>
        <span className="font-medium text-foreground">
          ${formatPrice(unitPrice)}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Rental duration</span>
        <span className="font-medium text-foreground">
          {dayCount} {dayCount === 1 ? "day" : "days"}
          {unitLabel !== "day" ? ` (${billingUnits} ${billedLabel})` : ""}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Selected quantity</span>
        <span className="font-medium text-foreground">{quantity}</span>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-2 text-sm text-muted-foreground">
        <span>Subtotal</span>
        <span className="font-medium text-foreground">
          ${formatPrice(totalAmount)}
        </span>
      </div>
      <div className="flex items-center justify-between pt-1">
        <span className="text-sm font-semibold text-foreground">
          Total rental amount
        </span>
        <span className="text-lg font-bold text-[#2563EB] dark:text-[#60A5FA]">
          ${formatPrice(totalAmount)}
        </span>
      </div>
    </div>
  )
}
