import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/app/lib/auth"
import { homeForRole, readRole } from "@/app/lib/require-dashboard-role"

type DashboardPageProps = {
  searchParams: Promise<{
    googleLogin?: string
  }>
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect("/login")
  }

  const { googleLogin } = await searchParams
  const destination = homeForRole(readRole(session.user.role))

  if (googleLogin === "true") {
    redirect(`${destination}?googleLogin=true`)
  }

  redirect(destination)
}
