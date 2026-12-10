"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState, type ChangeEvent } from "react"
import {
  ArrowRight,
  Camera,
  LockKeyhole,
  Mail,
  UserRound,
  Wrench,
  X,
} from "lucide-react"

import {
  authPrimaryButtonClass,
  authSecondaryButtonClass,
} from "@/components/auth/AuthForm"
import AuthForm from "@/components/auth/AuthForm"
import AuthInput from "@/components/auth/AuthInput"
import AuthLayout from "@/components/auth/AuthLayout"
import { authClient } from "@/app/lib/client-auth"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { FcGoogle } from "react-icons/fc"

export default function SignUpPage() {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const photoUrlRef = useRef<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  // Clean up the temporary preview URL when the page closes.
  useEffect(() => {
    return () => {
      if (photoUrlRef.current) {
        URL.revokeObjectURL(photoUrlRef.current)
      }
    }
  }, [])

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
    }

    const newUrl = URL.createObjectURL(file)
    photoUrlRef.current = newUrl
    setPhotoPreview(newUrl)
    // Allows selecting the same file again after removing it.
    event.target.value = ""
  }

  function removePhoto() {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
    }

    photoUrlRef.current = null
    setPhotoPreview(null)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Handle form submission logic here, such as sending data to the server.
    const formData = new FormData(event.currentTarget)
    const form = Object.fromEntries(formData.entries())
    // console.log("Form submitted:", form);

    const { error } = await authClient.signUp.email({
      email: form.email as string,
      password: form.password as string,
      name: form.name as string,
      image: photoPreview ?? undefined,
    })

    if (error) {
      toast.error(`Sign-up failed: ${error.message}`)
    } else {
      toast.success("Sign-up successful!")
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
      // console.error("Google sign-up failed:", error)
      toast.error("Google sign-up failed. Please try again.")
    }
  }

  return (
    <AuthLayout>
      <AuthForm
        onSubmit={handleSubmit}
        heading="Create Your Account"
        description="Join Equipora and make your equipment rental experience easier."
      >
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-muted/40 p-5 dark:bg-card">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-full border-2 border-[#2563EB]/25 bg-background">
            {photoPreview ? (
              <Image
                src={photoPreview}
                alt="Profile photo preview"
                fill
                unoptimized
                sizes="96px"
                className="object-cover"
              />
            ) : (
              <span className="flex size-full items-center justify-center rounded-full bg-accent text-[#2563EB] dark:text-[#93C5FD]">
                <UserRound aria-hidden="true" className="size-10" />
              </span>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoChange}
            aria-label="Profile photo"
            className="hidden"
          />

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#2563EB]/30 px-3 py-2 text-xs font-semibold text-[#2563EB] transition-colors duration-200 hover:bg-accent"
            >
              <Camera aria-hidden="true" className="size-4" />
              {photoPreview ? "Change Photo" : "Upload Photo"}
            </button>

            {photoPreview && (
              <button
                type="button"
                onClick={removePhoto}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:text-destructive"
              >
                <X aria-hidden="true" className="size-4" />
                Remove
              </button>
            )}
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Upload your profile picture (optional)
          </p>
        </div>

        <AuthInput
          id="signup-name"
          name="name"
          label="Full Name"
          placeholder="Your full name"
          icon={UserRound}
        />

        <AuthInput
          id="signup-email"
          name="email"
          label="Email Address"
          placeholder="you@example.com"
          type="email"
          icon={Mail}
        />

        <AuthInput
          id="signup-password"
          name="password"
          label="Password"
          placeholder="Create a password"
          type="password"
          icon={LockKeyhole}
        />

        <AuthInput
          id="signup-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Re-enter your password"
          type="password"
          icon={LockKeyhole}
        />

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-foreground">
            Account Type
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all duration-200 has-[:checked]:border-[#2563EB] has-[:checked]:bg-accent has-[:checked]:text-[#2563EB]">
              <input
                type="radio"
                name="accountType"
                value="customer"
                defaultChecked
                className="sr-only"
              />
              <UserRound aria-hidden="true" className="size-4" />
              Customer
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all duration-200 has-[:checked]:border-[#2563EB] has-[:checked]:bg-accent has-[:checked]:text-[#2563EB]">
              <input
                type="radio"
                name="accountType"
                value="owner"
                className="sr-only"
              />
              <Wrench aria-hidden="true" className="size-4" />
              Equipment Owner
            </label>
          </div>
        </fieldset>

        <label className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 rounded border-input accent-[#2563EB]"
          />
          I agree to the Terms and Conditions and Privacy Policy.
        </label>

        <button type="submit" className={authPrimaryButtonClass}>
          Create Account
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or sign up with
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
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#2563EB] transition-colors duration-200 hover:underline"
          >
            Login
          </Link>
        </p>
      </AuthForm>
    </AuthLayout>
  )
}
