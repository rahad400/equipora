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
import { FcGoogle } from "react-icons/fc"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"

import {
  authPrimaryButtonClass,
  authSecondaryButtonClass,
} from "@/components/auth/AuthForm"
import AuthForm from "@/components/auth/AuthForm"
import AuthInput from "@/components/auth/AuthInput"
import AuthLayout from "@/components/auth/AuthLayout"
import { authClient } from "@/app/lib/client-auth"
import {
  isImageUploadAvailable,
  uploadImageToImgbb,
} from "@/app/lib/actions/image-upload"
import { isValidImageUrl } from "@/app/lib/actions/image"
import { getSafeCallbackUrl } from "@/app/lib/callback-url"

export default function SignUpPage() {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)
  const [photoUrlInput, setPhotoUrlInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const photoUrlRef = useRef<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"))

  // Clean up temporary image URL
  useEffect(() => {
    return () => {
      if (photoUrlRef.current) {
        URL.revokeObjectURL(photoUrlRef.current)
      }
    }
  }, [])

  // Handle profile image selection
  async function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    const canUploadImage = await isImageUploadAvailable()

    if (!canUploadImage) {
      toast.error(
        "Image upload is unavailable right now. Please paste an image URL instead."
      )
      event.target.value = ""
      return
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Please select a JPG, PNG, or WEBP image.")
      event.target.value = ""
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.")
      event.target.value = ""
      return
    }

    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
    }

    const newUrl = URL.createObjectURL(file)

    photoUrlRef.current = newUrl
    setPhotoPreview(newUrl)
    setSelectedPhoto(file)
    setPhotoUrlInput("")

    event.target.value = ""
  }

  // Handle direct profile image URL input
  function handlePhotoUrlChange(value: string) {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
      photoUrlRef.current = null
    }

    setSelectedPhoto(null)
    setPhotoUrlInput(value)
    setPhotoPreview(value.trim() || null)
  }

  // Remove selected profile image
  function removePhoto() {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
    }

    photoUrlRef.current = null
    setPhotoPreview(null)
    setSelectedPhoto(null)
    setPhotoUrlInput("")

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Handle signup
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isLoading) return

    const formData = new FormData(event.currentTarget)

    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")
    const accountType = String(formData.get("accountType") ?? "")
    const terms = formData.get("terms")

    if (!name || !email || !password) {
      toast.error("Please fill in all required fields.")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.")
      return
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.")
      return
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      toast.error(
        "Password must contain both uppercase and lowercase letters."
      )
      return
    }

    if (photoUrlInput.trim() && !isValidImageUrl(photoUrlInput)) {
      toast.error("Please enter a valid http or https profile image URL.")
      return
    }

    if (accountType !== "customer" && accountType !== "owner") {
      toast.error("Please select a valid account type.")
      return
    }

    if (!terms) {
      toast.error("Please accept the Terms and Conditions.")
      return
    }

    setIsLoading(true)

    try {
      let imageUrl: string | undefined = photoUrlInput.trim() || undefined

      // Upload profile image to ImgBB if a file was selected
      if (selectedPhoto) {
        imageUrl = await uploadImageToImgbb(selectedPhoto)
      }

      // Create user account
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        role: accountType as "customer" | "owner",
        ...(imageUrl && { image: imageUrl }),
      })

      if (error) {
        toast.error(error.message || "Could not create your account.")
        return
      }

      toast.success("Account created successfully!")
      router.push(callbackUrl || "/dashboard")
      router.refresh()
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."

      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  // Google signup
  const handleGoogleSignIn = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackUrl || "/dashboard?googleLogin=true",
      })
    } catch {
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
        {/* Profile Image */}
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
            Upload your profile picture or paste an image URL (optional). Maximum size 5MB.
          </p>

          <input
            type="url"
            value={photoUrlInput}
            onChange={(event) => handlePhotoUrlChange(event.target.value)}
            placeholder="Or paste profile image URL (https://...)"
            aria-label="Profile image URL"
            autoComplete="url"
            className="h-10 w-full rounded-xl border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground/70 focus-visible:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          />
        </div>

        {/* Full Name */}
        <AuthInput
          id="signup-name"
          name="name"
          label="Full Name"
          placeholder="Your full name"
          autoComplete="name"
          icon={UserRound}
        />

        {/* Email */}
        <AuthInput
          id="signup-email"
          name="email"
          label="Email Address"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          icon={Mail}
        />

        {/* Password */}
        <AuthInput
          id="signup-password"
          name="password"
          label="Password"
          placeholder="Create a password"
          type="password"
          autoComplete="new-password"
          icon={LockKeyhole}
        />

        {/* Confirm Password */}
        <AuthInput
          id="signup-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Re-enter your password"
          type="password"
          autoComplete="new-password"
          icon={LockKeyhole}
        />

        {/* Account Type */}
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

        {/* Terms and Conditions */}
        <label className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 size-4 shrink-0 rounded border-input accent-[#2563EB]"
          />
          I agree to the Terms and Conditions and Privacy Policy.
        </label>

        {/* Signup Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`${authPrimaryButtonClass} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {isLoading ? "Creating Account..." : "Create Account"}

          {!isLoading && <ArrowRight aria-hidden="true" className="size-4" />}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or sign up with
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Google Signup */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className={authSecondaryButtonClass}
        >
          <FcGoogle />
          Google
        </button>

        {/* Login Link */}
        <p className="pt-2 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href={
              callbackUrl
                ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/login"
            }
            className="font-semibold text-[#2563EB] transition-colors duration-200 hover:underline"
          >
            Login
          </Link>
        </p>
      </AuthForm>
    </AuthLayout>
  )
}
