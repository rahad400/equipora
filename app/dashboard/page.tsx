"use client"

import { useEffect, useRef } from "react"
import { toast } from "sonner"
import { useRouter, useSearchParams } from "next/navigation"

const DashboardPage = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const toastShown = useRef(false)

  useEffect(() => {
    if (searchParams.get("googleLogin") === "true" && !toastShown.current) {
      toastShown.current = true

      toast.success("Google login successful!")

      router.replace("/dashboard")
    }
  }, [searchParams, router])

  return <div>Dashboard Page</div>
}

export default DashboardPage
