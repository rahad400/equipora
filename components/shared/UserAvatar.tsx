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

// Shows the profile photo when there is one. The first two letters of the
// name are always rendered underneath, so if there is no photo (or the
// photo link is broken/slow) the initials show instead of a blank circle.
export default function UserAvatar({
  name,
  image,
  size = "md",
  className,
}: UserAvatarProps) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null)
  const displayName = name?.trim() || "User"
  const initials = displayName.replace(/\s+/g, "").slice(0, 2).toUpperCase()
  const photoUrl = image?.trim()

  // Only the exact broken URL is hidden, so a new photo (e.g. a fresh
  // upload preview) always gets its own chance to load.
  const imageFailed = photoUrl !== undefined && failedPhotoUrl === photoUrl

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#142D4E] font-semibold text-white ring-2 ring-[#2563EB]/20",
        sizeClasses[size],
        className
      )}
    >
      <span aria-hidden="true">{initials}</span>
      {photoUrl && !imageFailed && (
        // Plain img so a broken photo URL can fall back to the initials.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl}
          alt={displayName}
          onError={() => setFailedPhotoUrl(photoUrl)}
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </span>
  )
}
