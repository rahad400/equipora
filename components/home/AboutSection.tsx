"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  Search,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import aboutImage from '@/app/images/abouts/about.jpeg'
import { cn } from "@/lib/utils";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

// Placeholder figures — replace these values with real data when it is available.
const stats = [
  { value: "500+", label: "Equipment Listings" },
  { value: "300+", label: "Happy Customers" },
  { value: "50+", label: "Equipment Owners" },
];

const features: Feature[] = [
  {
    title: "Wide Equipment Selection",
    description:
      "Find different types of equipment for different projects and needs.",
    icon: Search,
  },
  {
    title: "Simple Booking Process",
    description: "Search, choose your dates, and book equipment with ease.",
    icon: CalendarCheck,
  },
  {
    title: "Reliable & Secure Experience",
    description:
      "Enjoy transparent rental information and secure online payments.",
    icon: ShieldCheck,
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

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

  function reveal(
    hidden = "translate-y-6 opacity-0",
    visible = "translate-y-0 opacity-100",
  ) {
    return cn(revealClass, isVisible ? visible : hidden);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("mx-auto max-w-3xl text-center", reveal())}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#2563EB]"
            />
            ABOUT EQUIPORA
          </span>

          <h2
            id="about-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Making Equipment Rental Simple, Smart &amp; Accessible
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Equipora connects people and businesses with the equipment they
            need. Our goal is to make renting reliable equipment simple,
            affordable, and convenient for everyone.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className={reveal()}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="hero-orb pointer-events-none absolute -left-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.35),transparent_70%)] blur-xl"
              />
              <div
                aria-hidden="true"
                className="hero-orb hero-orb-delay pointer-events-none absolute -bottom-10 -right-8 size-44 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.28),transparent_70%)] blur-2xl"
              />

              <div className="group relative overflow-hidden rounded-2xl border border-border shadow-xl">
                <Image
                  src={aboutImage}
                  alt="Construction equipment ready for rent at a worksite"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] w-full origin-center transform-gpu object-[30%_center] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:aspect-[3/2] lg:aspect-[4/3]"
                />
              </div>

              <div className="hero-float absolute -bottom-6 -right-2 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-lg motion-reduce:animate-none sm:right-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-[#2563EB] dark:text-[#93C5FD]">
                  <Sparkles aria-hidden="true" className="size-5" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    Trusted Rental Partner
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Quality equipment, every time
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className={reveal()}>
            <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Your Reliable Partner for Every Project
            </h3>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              From construction tools to everyday equipment, Equipora makes it
              easier to find, rent, and manage the equipment you need without
              the hassle of ownership.
            </p>

            <ul className="mt-8 space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <li
                    key={feature.title}
                    className={reveal()}
                    style={{
                      transitionDelay: isVisible
                        ? `${200 + index * 120}ms`
                        : "0ms",
                    }}
                  >
                    <div className="flex gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-[#2563EB] dark:text-[#93C5FD]">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {feature.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/all-equipment"
              className="mt-9 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] motion-reduce:transform-none motion-reduce:transition-none"
            >
              Explore Our Equipment
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-12 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={reveal(
                "translate-y-6 scale-95 opacity-0",
                "translate-y-0 scale-100 opacity-100",
              )}
              style={{
                transitionDelay: isVisible ? `${300 + index * 120}ms` : "0ms",
              }}
            >
              <p className="text-3xl font-bold tracking-tight text-[#2563EB] dark:text-[#60A5FA] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground/70">
          Placeholder figures — update with real data.
        </p>
      </div>
    </section>
  );
}
