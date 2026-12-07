"use client";

import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";

import {
  authPrimaryButtonClass,
  authSecondaryButtonClass,
} from "@/components/auth/AuthForm";
import AuthForm from "@/components/auth/AuthForm";
import AuthInput from "@/components/auth/AuthInput";
import AuthLayout from "@/components/auth/AuthLayout";

export default function LoginPage() {
  return (
    <AuthLayout>
      <AuthForm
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

        <button type="button" className={authPrimaryButtonClass}>
          Login
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or continue with
          <span className="h-px flex-1 bg-border" />
        </div>

        <button type="button" className={authSecondaryButtonClass}>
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
      </AuthForm>
    </AuthLayout>
  );
}
