type RentalDateSelectorProps = {
  startDate: string
  endDate: string
  minDate: string
  onStartDateChange: (value: string) => void
  onEndDateChange: (value: string) => void
}

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground transition-colors focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"

export default function RentalDateSelector({
  startDate,
  endDate,
  minDate,
  onStartDateChange,
  onEndDateChange,
}: RentalDateSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          Start date
        </span>
        <input
          type="date"
          value={startDate}
          min={minDate}
          onChange={(event) => onStartDateChange(event.target.value)}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          End date
        </span>
        <input
          type="date"
          value={endDate}
          min={startDate || minDate}
          onChange={(event) => onEndDateChange(event.target.value)}
          className={inputClass}
        />
      </label>
    </div>
  )
}
