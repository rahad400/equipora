import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Eye, LockKeyhole, Mail, ShieldCheck } from "lucide-react"

import authImage from "@/app/images/banner-2.jpeg"
import logo from "@/app/images/logo.svg"
import { cn } from "@/lib/utils"

const inputClass =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB]"

const primaryButtonClass =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"

const secondaryButtonClass =
  "inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-card text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] hover:shadow-sm motion-reduce:transform-none motion-reduce:transition-none"

export default function LoginPage() {
  return (
    <main className="bg-background">
      <div className="grid min-h-svh lg:grid-cols-2">
        <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-14 xl:px-20">
          <div className="w-full max-w-md animate-in duration-700 fill-mode-both fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
            <Image
              src={logo}
              alt="Equipora"
              className="h-auto w-[160px] dark:rounded-lg dark:bg-white dark:px-2 dark:py-1.5"
            />

            <h1 className="mt-10 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Welcome Back
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
              Sign in to continue your equipment rental journey.
            </p>

            <div className="mt-9 space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className={cn(inputClass, "pl-11")}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className={cn(inputClass, "px-11")}
                  />
                  <Eye
                    aria-hidden="true"
                    className="absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    className="size-4 rounded border-input accent-[#2563EB]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-sm font-medium text-[#2563EB] transition-colors duration-200 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button type="button" className={primaryButtonClass}>
                Login
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                or continue with
                <span className="h-px flex-1 bg-border" />
              </div>

              <button type="button" className={secondaryButtonClass}>
                <span className="bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#EA4335] bg-clip-text text-lg font-bold text-transparent">
                  G
                </span>
                Google
              </button>

              <p className="pt-2 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-[#2563EB] transition-colors duration-200 hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </section>

        <aside className="relative hidden min-h-svh overflow-hidden bg-[#142D4E] lg:block">
          <Image
            src={authImage}
            alt="Construction equipment at a worksite"
            fill
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#142D4E]/95 via-[#142D4E]/75 to-[#2563EB]/45"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white xl:p-16">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck aria-hidden="true" className="size-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide">
                EQUIPORA
              </span>
            </div>

            <div>
              <h2 className="max-w-md text-4xl leading-tight font-bold">
                Rent smart. Build better.
              </h2>
              <p className="mt-4 max-w-md text-white/75">
                Find the right equipment for every project and keep your rentals
                organized in one place.
              </p>
            </div>

            <p className="text-xs text-white/60">
              © 2026 Equipora. All rights reserved.
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}
