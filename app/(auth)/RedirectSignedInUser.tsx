"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { getSafeCallbackUrl } from "@/app/lib/callback-url"
import { useSession } from "@/app/lib/client-auth"

// How long to remember an automatic redirect. If the protected page
// sends the user straight back to /login (for example the server could
// not read the session for a moment), we must not bounce them again
// and again in a loop. After this short wait a fresh visit redirects
// normally again.
const REDIRECT_GUARD_MS = 30 * 1000

export default function RedirectSignedInUser() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, isPending } = useSession()

  useEffect(() => {
    if (isPending || !session?.user) {
      return
    }

    const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"))
    const destination = callbackUrl || "/dashboard"
    const guardKey = `equipora-auth-redirect:${destination}`

    try {
      const lastRedirectAt = Number(sessionStorage.getItem(guardKey) || 0)
      if (Date.now() - lastRedirectAt < REDIRECT_GUARD_MS) {
        // We already sent this user there moments ago and they came
        // back, so stay on the login page instead of looping.
        return
      }
      sessionStorage.setItem(guardKey, String(Date.now()))
    } catch {
      // sessionStorage can be unavailable in some browsers; the
      // redirect below still works without the guard.
    }

    router.replace(destination)
  }, [isPending, router, searchParams, session])

  return null
}
