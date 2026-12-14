"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { getSafeCallbackUrl } from "@/app/lib/callback-url"
import { useSession } from "@/app/lib/client-auth"

export default function RedirectSignedInUser() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, isPending } = useSession()

  useEffect(() => {
    if (isPending || !session?.user) {
      return
    }

    const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"))
    router.replace(callbackUrl || "/dashboard")
  }, [isPending, router, searchParams, session])

  return null
}
