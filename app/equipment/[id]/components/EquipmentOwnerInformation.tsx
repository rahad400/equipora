import { UserRound } from "lucide-react"

type EquipmentOwnerInformationProps = {
  ownerName: string
}

export default function EquipmentOwnerInformation({
  ownerName,
}: EquipmentOwnerInformationProps) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <UserRound aria-hidden="true" className="size-4" />
        Owner information
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Listed by{" "}
        <span className="font-semibold text-foreground">
          {ownerName || "Equipment Owner"}
        </span>
      </p>
    </section>
  )
}
