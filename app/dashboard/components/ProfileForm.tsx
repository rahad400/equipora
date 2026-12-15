"use client"

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"
import { useRouter } from "next/navigation"
import {
  Camera,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  RotateCcw,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react"
import { toast } from "sonner"

import {
  uploadProfileImageToImgbb,
  isImageUploadAvailable,
} from "@/app/lib/actions/image-upload"
import { authClient, useSession } from "@/app/lib/client-auth"
import UserAvatar from "@/components/shared/UserAvatar"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

type ProfileSessionUser = NonNullable<
  ReturnType<typeof useSession>["data"]
>["user"]
type SessionRefetch = ReturnType<typeof useSession>["refetch"]

const fieldClassName =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/25 disabled:cursor-not-allowed disabled:opacity-60"
const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"]
const maxProfileImageSizeBytes = 2 * 1024 * 1024


function PasswordField({
  id,
  label,
  value,
  onChange,
  isVisible,
  onToggleVisibility,
  autoComplete,
  disabled,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  isVisible: boolean
  onToggleVisibility: () => void
  autoComplete: string
  disabled: boolean
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          className={`${fieldClassName} pr-12`}
          required
          disabled={disabled}
        />
        <button
          type="button"
          onClick={onToggleVisibility}
          aria-label={
            isVisible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground transition hover:text-foreground"
          disabled={disabled}
        >
          {isVisible ? (
            <EyeOff aria-hidden="true" className="size-4" />
          ) : (
            <Eye aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
    </div>
  )
}

export default function ProfileForm() {
  const { data: session, isPending, refetch } = useSession()
  const user = session?.user

  if (isPending) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-20 w-72" />
        <Skeleton className="h-56 w-full rounded-2xl" />
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Your profile could not be loaded. Please sign in again.
      </div>
    )
  }

  return <ProfileEditor key={user.id} user={user} refetch={refetch} />
}

function ProfileEditor({
  user,
  refetch,
}: {
  user: ProfileSessionUser
  refetch: SessionRefetch
}) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const photoPreviewUrlRef = useRef<string | null>(null)

  const [name, setName] = useState(user.name ?? "")
  const [phone, setPhone] = useState(user.phone ?? "")
  const [address, setAddress] = useState(user.address ?? "")
  const [photoUrl, setPhotoUrl] = useState<string | null>(user.image ?? null)
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)
  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isSavingPassword, setIsSavingPassword] = useState(false)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  useEffect(() => {
    return () => {
      if (photoPreviewUrlRef.current) {
        URL.revokeObjectURL(photoPreviewUrlRef.current)
      }
    }
  }, [])

  function clearPhotoPreview() {
    if (photoPreviewUrlRef.current) {
      URL.revokeObjectURL(photoPreviewUrlRef.current)
      photoPreviewUrlRef.current = null
    }
  }

  async function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    const input = event.currentTarget

    if (!file) {
      return
    }

    if (!allowedImageTypes.includes(file.type)) {
      toast.error("Please select a JPG, PNG, or WEBP image.")
      input.value = ""
      return
    }

    if (file.size > maxProfileImageSizeBytes) {
      toast.error("Profile image size must be 2MB or less.")
      input.value = ""
      return
    }

    try {
      const canUploadImage = await isImageUploadAvailable()

      if (!canUploadImage) {
        toast.error("Image upload is unavailable right now.")
        input.value = ""
        return
      }

      clearPhotoPreview()
      const previewUrl = URL.createObjectURL(file)
      photoPreviewUrlRef.current = previewUrl
      setPhotoUrl(previewUrl)
      setSelectedPhoto(file)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not check image uploads."
      toast.error(message)
    }

    input.value = ""
  }

  function handleRemovePhoto() {
    clearPhotoPreview()
    setSelectedPhoto(null)
    setPhotoUrl(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }

    toast.info("Photo removed. Click Save changes to confirm.")
  }

  function handleCancelProfile() {
    clearPhotoPreview()
    setSelectedPhoto(null)
    setName(user?.name ?? "")
    setPhone(user?.phone ?? "")
    setAddress(user?.address ?? "")
    setPhotoUrl(user?.image ?? null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  async function handleProfileSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!user || isSavingProfile) {
      return
    }

    const trimmedName = name.trim()

    if (!trimmedName) {
      toast.error("Please enter your name.")
      return
    }

    const trimmedPhone = phone.trim()
    const phoneDigits = trimmedPhone.replace(/\D/g, "")

    if (
      trimmedPhone &&
      (!/^[+()\-\s\d]+$/.test(trimmedPhone) ||
        phoneDigits.length < 7 ||
        phoneDigits.length > 15)
    ) {
      toast.error("Please enter a valid phone number.")
      return
    }

    setIsSavingProfile(true)

    try {
      let updatedPhotoUrl = photoUrl

      if (selectedPhoto) {
        updatedPhotoUrl = await uploadProfileImageToImgbb(selectedPhoto)
      }

      const { error } = await authClient.updateUser({
        name: trimmedName,
        image: updatedPhotoUrl,
        phone: trimmedPhone,
        address: address.trim(),
      })

      if (error) {
        toast.error(error.message || "Could not save your profile.")
        return
      }

      clearPhotoPreview()
      setSelectedPhoto(null)
      setPhotoUrl(updatedPhotoUrl)
      setName(trimmedName)
      await refetch()
      router.refresh()
      toast.success("Profile updated successfully.")
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not save your profile."
      toast.error(message)
    } finally {
      setIsSavingProfile(false)
    }
  }

  async function handlePasswordSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSavingPassword) {
      return
    }

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.")
      return
    }

    if (newPassword.length < 6) {
      toast.error("Your new password must be at least 6 characters.")
      return
    }

    if (newPassword !== confirmPassword) {
      toast.error("Your new passwords do not match.")
      return
    }

    setIsSavingPassword(true)

    try {
      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
      })

      if (error) {
        toast.error(error.message || "Could not change your password.")
        return
      }

      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      toast.success("Password changed successfully.")
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not change your password."
      toast.error(message)
    } finally {
      setIsSavingPassword(false)
    }
  }

  function handleCancelPassword() {
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
  }

  const hasUnsavedChanges =
    name !== (user.name ?? "") ||
    phone !== (user.phone ?? "") ||
    address !== (user.address ?? "") ||
    photoUrl !== (user.image ?? null) ||
    selectedPhoto !== null

  const roleLabel =
    typeof user.role === "string"
      ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
      : "Customer"

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#93C5FD]">
          Account settings
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
          My Profile
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Manage your personal information and keep your account secure.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="h-2 bg-gradient-to-r from-[#142D4E] via-[#2563EB] to-[#60A5FA]" />
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
          <UserAvatar
            name={name || user.name || "User"}
            image={photoUrl}
            size="lg"
            className="size-20 text-2xl ring-4 ring-[#2563EB]/20 sm:size-24"
          />

          <div className="min-w-0 flex-1">
            <p className="truncate text-xl font-semibold text-foreground">
              {name || user.name || "Your name"}
            </p>
            <p className="mt-1 truncate text-sm text-muted-foreground">
              {user.email}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              {roleLabel} account
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:justify-end">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              aria-label="Choose a profile photo"
              className="hidden"
              disabled={isSavingProfile}
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={isSavingProfile}
              className="h-10 rounded-xl px-4 hover:border-[#2563EB]/60"
            >
              <Camera aria-hidden="true" />
              {photoUrl ? "Change photo" : "Upload photo"}
            </Button>
            {photoUrl && (
              <Button
                type="button"
                variant="ghost"
                onClick={handleRemovePhoto}
                disabled={isSavingProfile}
                aria-label="Remove profile photo"
              >
                <X aria-hidden="true" />
                Remove
              </Button>
            )}
          </div>
        </div>
        <p className="border-t border-border bg-muted/30 px-5 py-3 text-xs text-muted-foreground sm:px-7">
          JPG, PNG, or WEBP. Maximum file size: 2MB.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
            <UserRound aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Personal information
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your name, phone, address, and review your account details.
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileSave} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="profile-name"
                className="text-sm font-medium text-foreground"
              >
                Full name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                className={fieldClassName}
                required
                disabled={isSavingProfile}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profile-email"
                className="text-sm font-medium text-foreground"
              >
                Email address
              </label>
              <input
                id="profile-email"
                type="email"
                value={user.email ?? ""}
                readOnly
                className={`${fieldClassName} bg-muted/50 text-muted-foreground`}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profile-role"
                className="text-sm font-medium text-foreground"
              >
                Account role
              </label>
              <input
                id="profile-role"
                type="text"
                value={roleLabel}
                readOnly
                className={`${fieldClassName} bg-muted/50 text-muted-foreground`}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profile-phone"
                className="text-sm font-medium text-foreground"
              >
                Phone number
              </label>
              <input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                placeholder="Your phone number"
                className={fieldClassName}
                disabled={isSavingProfile}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label
                htmlFor="profile-address"
                className="text-sm font-medium text-foreground"
              >
                Address
              </label>
              <input
                id="profile-address"
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                autoComplete="street-address"
                placeholder="Your address"
                className={fieldClassName}
                disabled={isSavingProfile}
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-end">
            {hasUnsavedChanges && (
              <p className="text-xs font-medium text-[#2563EB] sm:mr-auto dark:text-[#93C5FD]">
                You have unsaved changes.
              </p>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelProfile}
              disabled={isSavingProfile || !hasUnsavedChanges}
              className="h-11 rounded-xl px-5"
            >
              <RotateCcw aria-hidden="true" />
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSavingProfile || !hasUnsavedChanges}
              className="h-11 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
            >
              {isSavingProfile ? (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              ) : (
                <Save aria-hidden="true" />
              )}
              {isSavingProfile ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
            <KeyRound aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Change password
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Confirm your current password before choosing a new one.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSave} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <PasswordField
              id="current-password"
              label="Current password"
              value={currentPassword}
              onChange={setCurrentPassword}
              isVisible={showCurrentPassword}
              onToggleVisibility={() =>
                setShowCurrentPassword(!showCurrentPassword)
              }
              autoComplete="current-password"
              disabled={isSavingPassword}
            />
            <PasswordField
              id="new-password"
              label="New password"
              value={newPassword}
              onChange={setNewPassword}
              isVisible={showNewPassword}
              onToggleVisibility={() => setShowNewPassword(!showNewPassword)}
              autoComplete="new-password"
              disabled={isSavingPassword}
            />
            <PasswordField
              id="confirm-password"
              label="Confirm new password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              isVisible={showConfirmPassword}
              onToggleVisibility={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              autoComplete="new-password"
              disabled={isSavingPassword}
            />
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelPassword}
              disabled={isSavingPassword}
              className="h-11 rounded-xl px-5"
            >
              <RotateCcw aria-hidden="true" />
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSavingPassword}
              className="h-11 rounded-xl bg-[#2563EB] px-5 font-semibold text-white hover:bg-[#1D4ED8]"
            >
              {isSavingPassword ? (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              ) : (
                <KeyRound aria-hidden="true" />
              )}
              {isSavingPassword ? "Updating..." : "Update password"}
            </Button>
          </div>
        </form>
      </section>
    </div>
  )
}
