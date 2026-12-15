"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { useSession } from "@/app/lib/client-auth"
import ownerImage from "@/app/images/banner-2.jpeg"
import MotionFade from "@/components/home/MotionFade"

// Owner CTA band followed by the final call-to-action card.
// Signed-out visitors see "Become an Owner" / "Create Account".
// Signed-in users see actions that fit their role instead.
export default function ReadyToGetStarted() {
  const { data: session } = useSession()
  const user = session?.user
  const role =
    user && "role" in user && typeof user.role === "string"
      ? user.role
      : "customer"
  const firstName = user?.name?.trim().split(/\s+/)[0]

  // Top band content depends on who is looking at it.
  let bandTitle = "Turn Your Equipment Into Income"
  let bandText =
    "List your equipment on Equipora and earn rental income easily."
  let bandButton = "Become an Owner"
  let bandHref = "/signup"

  if (user && role === "owner") {
    bandTitle = "Grow Your Rental Income"
    bandText =
      "Add more equipment and manage your listings, bookings, and earnings from your dashboard."
    bandButton = "Add Equipment"
    bandHref = "/dashboard/owner/equipment/new"
  } else if (user && role === "admin") {
    bandTitle = "Manage Platform Listings"
    bandText =
      "Review pending equipment, monitor rentals, and keep Equipora running smoothly."
    bandButton = "Review Equipment"
    bandHref = "/dashboard/admin/equipment"
  } else if (user) {
    bandTitle = "Track Your Rentals in One Place"
    bandText =
      "See your bookings, payment status, and rental dates anytime from your dashboard."
    bandButton = "My Rentals"
    bandHref = "/dashboard/customer/rentals"
  }

  return (
    <>
      <section aria-labelledby="owner-cta-heading" className="relative overflow-hidden">
        <Image
          src={ownerImage}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#142D4E]/95 via-[#142D4E]/85 to-[#2563EB]/60"
        />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-14 sm:px-6 lg:px-8">
          <MotionFade>
            <h2
              id="owner-cta-heading"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {bandTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              {bandText}
            </p>
          </MotionFade>
          <MotionFade delay={0.08}>
            <Link
              href={bandHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1D4ED8] shadow-md transition-colors hover:bg-[#EFF6FF]"
            >
              {bandButton}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </MotionFade>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="bg-background px-4 py-14 sm:px-6 lg:px-8">
        <MotionFade className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#142D4E] to-[#2563EB] px-6 py-10 shadow-xl sm:px-10">
            <div>
              <h2
                id="cta-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {user
                  ? `Welcome back${firstName ? `, ${firstName}` : ""}!`
                  : "Ready to Start Your Next Project?"}
              </h2>
              <p className="mt-2 text-sm text-white/85 sm:text-base">
                {user
                  ? "Pick up where you left off — check your rentals, favorites, and bookings."
                  : "Find the right equipment and make your next project easier."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/all-equipment"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1D4ED8] shadow-md transition-colors hover:bg-[#EFF6FF]"
              >
                Browse Equipment
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              {user ? (
                <Link
                  href={`/dashboard/${role}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>
        </MotionFade>
      </section>
    </>
  )
}
