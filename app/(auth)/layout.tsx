import { Suspense } from "react"

import RedirectSignedInUser from "./RedirectSignedInUser"

export default function AuthPagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense fallback={null}>
      <RedirectSignedInUser />
      {children}
    </Suspense>
  )
}
