"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

import Footer from "@/components/shared/Footer"
import Navbar from "@/components/shared/navbar/page"

export default function PublicChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isDashboard = pathname.startsWith("/dashboard")

  return (
    <>
      {!isDashboard && <Navbar />}
      {children}
      {!isDashboard && <Footer />}
    </>
  )
}
