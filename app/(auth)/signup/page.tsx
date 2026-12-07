"use client";

import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail, UserRound, Wrench } from "lucide-react";

import {
  authPrimaryButtonClass,
  authSecondaryButtonClass,
} from "@/components/auth/AuthForm";
import AuthForm from "@/components/auth/AuthForm";
import AuthInput from "@/components/auth/AuthInput";
import AuthLayout from "@/components/auth/AuthLayout";

export default function SignUpPage() {
  return (
    <AuthLayout>
      <AuthForm
        heading="Create Your Account"
        description="Join Equipora and make your equipment rental experience easier."
      >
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

        <button type="button" className={authPrimaryButtonClass}>
          Create Account
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or sign up with
          <span className="h-px flex-1 bg-border" />
        </div>

        <button type="button" className={authSecondaryButtonClass}>
          <span className="bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#EA4335] bg-clip-text text-lg font-bold text-transparent">
            G
          </span>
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
  );
}
