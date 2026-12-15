"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

type UserAvatarProps = {
  name: string
  image?: string | null
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeClasses = {
  sm: "size-8 text-xs",
  md: "size-9 text-xs",
  lg: "size-11 text-sm",
}

// Shows the profile photo when there is one. If there is no photo (or the
// photo link is broken), shows the first two letters of the name instead.
export default function UserAvatar({
  name,
  image,
  size = "md",
  className,
}: UserAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const displayName = name?.trim() || "User"
  const initials = displayName.replace(/\s+/g, "").slice(0, 2).toUpperCase()
  const photoUrl = image?.trim()

  if (photoUrl && !imageFailed) {
    return (
      // Plain img so a broken photo URL can fall back to the initials.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt={displayName}
        onError={() => setImageFailed(true)}
        className={cn(
          "shrink-0 rounded-full object-cover ring-2 ring-[#2563EB]/20",
          sizeClasses[size],
          className
        )}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-[#142D4E] font-semibold text-white ring-2 ring-[#2563EB]/20",
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </span>
  )
}
