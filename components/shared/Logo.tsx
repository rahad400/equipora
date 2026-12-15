import { cn } from "@/lib/utils"

// Equipora logo as inline SVG. The wordmark uses currentColor, so it
// automatically matches the background in light and dark mode —
// no white box behind it when toggling themes.
export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 100"
      fill="none"
      role="img"
      aria-label="Equipora"
      className={cn("h-auto text-foreground", className)}
    >
      <path
        d="M50 12 L55 12 L57 20 C60 21 63 22 65 24 L72 19 L77 24 L72 31 C74 33 75 36 76 39 L84 41 L84 46 L72 46 C70 35 61 27 50 27 C39 27 30 35 28 46 L16 46 L16 41 L24 39 C25 36 26 33 28 31 L23 24 L28 19 L35 24 C37 22 40 21 43 20 L45 12 Z"
        fill="#2563EB"
      />
      <path
        d="M50 88 L45 88 L43 80 C40 79 37 78 35 76 L28 81 L23 76 L28 69 C26 67 25 64 24 61 L16 59 L16 54 L28 54 C30 65 39 73 50 73 C61 73 70 65 72 54 L84 54 L84 59 L76 61 C75 64 74 67 72 69 L77 76 L72 81 L65 76 C63 78 60 79 57 80 L55 88 Z"
        fill="#60A5FA"
      />
      <path
        d="M18 46 H66 V37 L84 50 L66 63 V54 H18 C14 54 14 46 18 46 Z"
        fill="currentColor"
      />
      <rect x="34" y="42" width="18" height="16" rx="3" fill="#2563EB" />
      <text
        x="104"
        y="64"
        fontFamily="'Segoe UI', Inter, Roboto, Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="42"
        letterSpacing="2"
        fill="currentColor"
      >
        EQUIPORA
      </text>
    </svg>
  )
}
