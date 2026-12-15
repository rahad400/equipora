"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  PackageCheck,
  Search,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import SectionHeader from "@/components/home/SectionHeader";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Find Equipment",
    description: "Search and compare equipment for your project.",
    icon: Search,
  },
  {
    number: "02",
    title: "Book Equipment",
    description: "Choose dates and quantity.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Secure Payment",
    description: "Pay safely through Stripe Checkout.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Start Renting",
    description: "Get your equipment and get started.",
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
      className="border-b border-border bg-background py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            revealClass,
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
          )}
        >
          <SectionHeader
            id="how-it-works-heading"
            title="How It Works"
            subtitle="Renting equipment is easy and simple"
            linkHref="/how-it-works"
            linkLabel="Learn More"
          />
        </div>

        <div className="relative mt-10">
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
                    "relative",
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
                  {index !== steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-1/2 -right-4 z-10 hidden size-5 -translate-y-1/2 text-[#2563EB] lg:block dark:text-[#60A5FA]"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
