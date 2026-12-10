"use client"

import Link from "next/link"
import { ArrowRight, LockKeyhole, Mail } from "lucide-react"

import {
  authPrimaryButtonClass,
  authSecondaryButtonClass,
} from "@/components/auth/AuthForm"
import AuthForm from "@/components/auth/AuthForm"
import AuthInput from "@/components/auth/AuthInput"
import AuthLayout from "@/components/auth/AuthLayout"
import { authClient, useSession } from "@/app/lib/client-auth"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { FcGoogle } from "react-icons/fc"

export default function LoginPage() {
  const router = useRouter()
  const session = useSession()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const formValues = Object.fromEntries(formData.entries())
    console.log("Form submitted:", formValues)
    const { error } = await authClient.signIn.email({
      email: formValues.email as string,
      password: formValues.password as string,
    })
    if (error) {
      toast.error(
        "Login failed. Please check your email and password and try again."
      )
    } else {
      toast.success(
        `Login successful! Welcome back ${session.data?.user?.name || "User"}.`
      )
      router.push("/dashboard")
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `/dashboard?googleLogin=true`,
      })
    } catch (error) {
      // console.error("Google sign-in failed:", error)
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
          icon={Mail}
        />

        <AuthInput
          id="login-password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          type="password"
          icon={LockKeyhole}
        />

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

        <button type="submit" className={authPrimaryButtonClass}>
          Login
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or continue with
          <span className="h-px flex-1 bg-border" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className={authSecondaryButtonClass}
        >
          <FcGoogle />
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
      </AuthForm>
    </AuthLayout>
  )
}
