"use client";

import { useState } from "react";
import { Eye, EyeOff, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type AuthInputProps = {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  name?: string;
  autoComplete?: string;
  icon?: LucideIcon;
};

export default function AuthInput({
  id,
  label,
  placeholder,
  type = "text",
  name,
  autoComplete,
  icon: Icon,
}: AuthInputProps) {
  // Only used to show or hide a password — no form or auth logic.
  const [isVisible, setIsVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
        )}

        <input
          id={id}
          name={name}
          autoComplete={autoComplete}
          type={isPassword && isVisible ? "text" : type}
          placeholder={placeholder}
          className={cn(
            "h-12 w-full rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB]",
            Icon && isPassword && "px-11",
            Icon && !isPassword && "pr-4 pl-11",
            !Icon && isPassword && "pr-11 pl-4",
            !Icon && !isPassword && "px-4",
          )}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setIsVisible(!isVisible)}
            aria-label={isVisible ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 hover:text-[#2563EB]"
          >
            {isVisible ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
