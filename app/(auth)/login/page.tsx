"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Loader2, LockKeyhole, Mail } from "lucide-react"

import {
  authPrimaryButtonClass,
  authSecondaryButtonClass,
} from "@/components/auth/AuthForm"
import AuthForm from "@/components/auth/AuthForm"
import AuthInput from "@/components/auth/AuthInput"
import AuthLayout from "@/components/auth/AuthLayout"
import { getSafeCallbackUrl } from "@/app/lib/callback-url"
import { authClient } from "@/app/lib/client-auth"
import { toast } from "sonner"
import { useRouter, useSearchParams } from "next/navigation"
import { FcGoogle } from "react-icons/fc"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"))
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isLoading) return

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")

    if (!email || !password) {
      toast.error("Please enter both your email and password.")
      return
    }

    try {
      setIsLoading(true)

      const { data, error } = await authClient.signIn.email({
        email,
        password,
      })

      if (error) {
        toast.error(
          error.message ||
            "Login failed. Please check your email and password and try again."
        )
        return
      }

      const userName = data?.user?.name || "back"
      toast.success(`Login successful! Welcome ${userName}.`)
      router.push(callbackUrl || "/dashboard")
      router.refresh()
    } catch {
      toast.error("Something went wrong while signing in. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    if (isLoading) return

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackUrl || "/dashboard?googleLogin=true",
      })
    } catch {
      toast.error("Google login failed. Please try again.")
    }
  }

  return (
    <AuthLayout>
      <AuthForm
        onSubmit={handleSubmit}
        heading="Welcome Back"
        description="Sign in to continue your equipment rental journey."
      >
        <AuthInput
          id="login-email"
          name="email"
          label="Email Address"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          icon={Mail}
        />

        <AuthInput
          id="login-password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          type="password"
          autoComplete="current-password"
          icon={LockKeyhole}
        />

        <button
          type="submit"
          disabled={isLoading}
          className={`${authPrimaryButtonClass} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {isLoading ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Login
              <ArrowRight aria-hidden="true" className="size-4" />
            </>
          )}
        </button>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or continue with
          <span className="h-px flex-1 bg-border" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className={`${authSecondaryButtonClass} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          <FcGoogle />
          Google
        </button>

        <p className="pt-2 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href={
              callbackUrl
                ? `/signup?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/signup"
            }
            className="font-semibold text-[#2563EB] transition-colors duration-200 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </AuthForm>
    </AuthLayout>
  )
}
