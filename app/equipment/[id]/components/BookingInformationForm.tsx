type BookingInformationFormProps = {
  customerName: string
  phoneNumber: string
  deliveryAddress: string
  notes: string
  onCustomerNameChange: (value: string) => void
  onPhoneNumberChange: (value: string) => void
  onDeliveryAddressChange: (value: string) => void
  onNotesChange: (value: string) => void
}

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
const textareaClass =
  "min-h-24 w-full resize-none rounded-xl border border-input bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"

export default function BookingInformationForm({
  customerName,
  phoneNumber,
  deliveryAddress,
  notes,
  onCustomerNameChange,
  onPhoneNumberChange,
  onDeliveryAddressChange,
  onNotesChange,
}: BookingInformationFormProps) {
  return (
    <div className="space-y-3">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          Customer name
        </span>
        <input
          type="text"
          value={customerName}
          onChange={(event) => onCustomerNameChange(event.target.value)}
          placeholder="Your full name"
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          Phone number
        </span>
        <input
          type="tel"
          value={phoneNumber}
          onChange={(event) => onPhoneNumberChange(event.target.value)}
          placeholder="Your phone number"
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          Delivery address
        </span>
        <textarea
          value={deliveryAddress}
          onChange={(event) => onDeliveryAddressChange(event.target.value)}
          placeholder="Where should the equipment be delivered?"
          className={textareaClass}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          Additional notes
        </span>
        <textarea
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          placeholder="Optional notes for the owner"
          className={textareaClass}
        />
      </label>
    </div>
  )
}
