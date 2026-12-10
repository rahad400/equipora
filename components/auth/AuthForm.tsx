import Image from "next/image";
import type { FormEvent, ReactNode } from "react";

import logo from "@/app/images/logo.svg";

type AuthFormProps = {
  heading: string;
  description: string;
  children: ReactNode;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
};

export const authPrimaryButtonClass =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none";

export const authSecondaryButtonClass =
  "inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-card text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] hover:shadow-sm motion-reduce:transform-none motion-reduce:transition-none";

export default function AuthForm({
  heading,
  description,
  children,
  onSubmit,
}: AuthFormProps) {
  const content = (
    <>
      <header>
        <Image
          src={logo}
          alt="Equipora"
          className="h-auto w-[160px] dark:rounded-lg dark:bg-white dark:px-2 dark:py-1.5"
        />

        <h1 className="mt-10 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 text-base text-muted-foreground">{description}</p>
      </header>

      <div className="mt-8 space-y-5">{children}</div>
    </>
  );

  // Only Sign Up needs a real form. Login stays a visual-only page.
  return onSubmit ? <form onSubmit={onSubmit}>{content}</form> : content;
}
