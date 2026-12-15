import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Play,
  ShieldCheck,
  Zap,
} from "lucide-react";

import bannerImage from "@/app/images/banner-3.jpeg";
import MotionFade from "@/components/home/MotionFade";

// Honest trust points shown along the bottom of the banner.
const trustItems = [
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Stripe checkout",
  },
  {
    icon: Zap,
    title: "Fast Booking",
    text: "Reserve in minutes",
  },
  {
    icon: BadgeCheck,
    title: "Approved Listings",
    text: "Reviewed by admin",
  },
  {
    icon: CalendarClock,
    title: "Flexible Rentals",
    text: "Daily, weekly, monthly",
  },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#142D4E] text-white"
    >
      {/* Full-width background photo with a dark blue overlay so the
          white text stays readable in light and dark mode. */}
      <Image
        src={bannerImage}
        alt="Excavator, tower crane, and forklift at a construction site"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B1E38]/90 via-[#142D4E]/70 to-[#142D4E]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1E38]/70 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <MotionFade className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#BFDBFE] backdrop-blur">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#60A5FA]"
            />
            YOUR TRUSTED RENTAL PARTNER
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Rent the Right Equipment.
            <span className="relative mt-1 block w-fit text-[#60A5FA]">
              Get More Done.
              {/* Small underline flourish under the accent line. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-3 w-full text-[#60A5FA]/80"
              >
                <path
                  d="M4 10 C 80 2, 220 2, 296 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            Discover reliable equipment for every project. Browse, compare,
            and rent the tools you need with ease.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/all-equipment"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none"
            >
              Browse Equipment
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>

            <Link
              href="/how-it-works"
              className="group inline-flex items-center justify-center gap-3 rounded-full text-sm font-semibold text-white transition-colors duration-200 hover:text-[#BFDBFE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:justify-start"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-white/70 bg-white/10 backdrop-blur transition-colors duration-200 group-hover:bg-white/20">
                <Play aria-hidden="true" className="size-5 fill-current" />
              </span>
              How It Works
            </Link>
          </div>
        </MotionFade>

        <MotionFade delay={0.15}>
          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-7 lg:grid-cols-4">
            {trustItems.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.title} className="flex items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    className="size-8 shrink-0 text-[#93C5FD]"
                  />
                  <span>
                    <span className="block text-sm font-semibold leading-tight">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-white/70">
                      {item.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </MotionFade>
      </div>

      {/* Soft wave into the next section. Fill follows the page
          background, so it works in light and dark mode. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-10 w-full text-background sm:h-14"
      >
        <path
          d="M0 90 L0 55 C 240 15, 480 5, 720 30 C 960 55, 1200 60, 1440 25 L1440 90 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
