"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  CreditCard,
  PackageCheck,
  Search,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discover Equipment",
    description:
      "Browse our wide range of equipment and find the perfect tools for your project.",
    icon: Search,
  },
  {
    number: "02",
    title: "Choose & Book",
    description:
      "Select your preferred rental dates, quantity, and submit your booking request.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Make Payment",
    description:
      "Complete your secure payment through our simple and reliable checkout process.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Get Your Equipment",
    description:
      "Receive your equipment and start working on your project with confidence.",
    icon: PackageCheck,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    // Animate only once, when the section scrolls into view.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const revealClass =
    "transition-all duration-700 ease-out motion-reduce:transition-none";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "mx-auto max-w-2xl text-center",
            revealClass,
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0",
          )}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#2563EB]"
            />
            HOW IT WORKS
          </span>

          <h2
            id="how-it-works-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Rent Equipment in{" "}
            <span className="text-[#2563EB] dark:text-[#60A5FA]">
              4 Simple Steps
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Getting the right equipment has never been easier. Follow these
            simple steps and get started with Equipora.
          </p>
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 hidden h-px bg-border lg:block"
          >
            <div
              className={cn(
                "h-full origin-left bg-[#2563EB] transition-transform duration-1000 ease-out motion-reduce:transition-none",
                isVisible ? "scale-x-100" : "scale-x-0",
              )}
            />
          </div>

          <ol className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.number}
                  className={cn(
                    revealClass,
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0",
                  )}
                  style={{
                    transitionDelay: isVisible ? `${150 + index * 120}ms` : "0ms",
                  }}
                >
                  <article className="group h-full rounded-2xl border border-border bg-muted p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none dark:bg-card">
                    <div className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-xl bg-background text-[#2563EB] shadow-sm transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none dark:bg-[#0f1d31] dark:text-[#93C5FD]">
                        <Icon aria-hidden="true" className="size-6" />
                      </span>
                      <span className="rounded-full border border-[#2563EB]/20 bg-background px-2.5 py-1 text-xs font-bold text-[#2563EB] dark:bg-[#0f1d31] dark:text-[#93C5FD]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
