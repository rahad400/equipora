import { Cog } from "lucide-react"

import { cn } from "@/lib/utils"

// Equipora logo built with HTML so it always matches the theme:
// blue gear badge + wordmark in the current text color.
// Light mode shows dark text, dark mode shows white text —
// no background box behind the logo in either mode.
export default function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Equipora"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#60A5FA] shadow-sm">
        <Cog aria-hidden="true" className="size-6 text-white" />
      </span>
      <span className="text-xl font-extrabold tracking-wide text-foreground">
        EQUIPORA
      </span>
    </span>
  )
}
