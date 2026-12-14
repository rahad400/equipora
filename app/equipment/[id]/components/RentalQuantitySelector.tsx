import { Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

type RentalQuantitySelectorProps = {
  quantity: number
  maxQuantity: number
  onQuantityChange: (value: number) => void
}

export default function RentalQuantitySelector({
  quantity,
  maxQuantity,
  onQuantityChange,
}: RentalQuantitySelectorProps) {
  const safeMax = maxQuantity < 1 ? 1 : maxQuantity

  function decrease() {
    if (quantity > 1) {
      onQuantityChange(quantity - 1)
    }
  }

  function increase() {
    if (quantity < safeMax) {
      onQuantityChange(quantity + 1)
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-foreground">Quantity</p>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={decrease}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="size-10 rounded-xl"
        >
          <Minus aria-hidden="true" className="size-4" />
        </Button>

        <span className="min-w-10 text-center text-lg font-semibold text-foreground">
          {quantity}
        </span>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={increase}
          disabled={quantity >= safeMax}
          aria-label="Increase quantity"
          className="size-10 rounded-xl"
        >
          <Plus aria-hidden="true" className="size-4" />
        </Button>

        <span className="text-xs text-muted-foreground">
          Max {safeMax}
        </span>
      </div>
    </div>
  )
}
