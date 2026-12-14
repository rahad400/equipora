"use client"

import Image from "next/image"
import { useState } from "react"
import { ImageOff } from "lucide-react"

type EquipmentImageGalleryProps = {
  image: string
  name: string
}

export default function EquipmentImageGallery({
  image,
  name,
}: EquipmentImageGalleryProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(image) && !imageFailed

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-[4/3] w-full bg-muted sm:aspect-[16/10]">
        {showImage ? (
          <Image
            src={image}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full min-h-72 w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff aria-hidden="true" className="size-10" />
            <span className="text-sm font-medium">No image available</span>
          </div>
        )}
      </div>
    </div>
  )
}
