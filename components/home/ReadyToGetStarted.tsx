"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2 } from "lucide-react";

import { cn } from "@/lib/utils";

export default function ReadyToGetStarted() {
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
      aria-labelledby="cta-heading"
      className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div
        className={cn(
          "relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#2563EB]/15 bg-[#EFF6FF] px-6 py-16 text-center shadow-xl sm:px-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#142D4E] dark:shadow-2xl",
          reveal(),
        )}
      >
        <div
          aria-hidden="true"
          className="hero-zoom pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.18),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(96,165,250,0.16),transparent_45%)] opacity-70 motion-reduce:animate-none dark:opacity-100"
        />
        <div
          aria-hidden="true"
          className="hero-orb pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.3),transparent_70%)] blur-3xl motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="hero-orb hero-orb-delay pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.28),transparent_70%)] blur-3xl motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="hero-float pointer-events-none absolute right-1/4 top-10 size-16 rounded-full border border-[#2563EB]/20 dark:border-white/10 motion-reduce:animate-none"
        />

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className={reveal()}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:bg-white/10 dark:text-[#93C5FD]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#2563EB]"
              />
              LET&apos;S GET STARTED
            </span>
          </div>

          <h2
            id="cta-heading"
            className={cn(
              "mt-6 text-3xl font-bold tracking-tight text-[#142D4E] sm:text-4xl lg:text-[3rem] lg:leading-tight dark:text-white",
              reveal(),
            )}
            style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}
          >
            Ready to{" "}
            <span className="text-[#2563EB] dark:text-[#60A5FA]">
              Get Started?
            </span>
          </h2>

          <p
            className={cn(
              "mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#142D4E]/75 sm:text-lg dark:text-slate-200",
              reveal(),
            )}
            style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
          >
            Find the right equipment for your next project. Explore our
            collection, book with confidence, and get your work done faster
            with Equipora.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
            <Link
              href="/all-equipment"
              className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#1D4ED8] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] motion-reduce:transform-none motion-reduce:transition-none",
                reveal(),
              )}
              style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}
            >
              Explore Equipment
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>

            <Link
              href="/register"
              className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-lg border border-[#142D4E]/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#142D4E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-white/25 dark:text-white dark:hover:bg-white/10 motion-reduce:transform-none motion-reduce:transition-none",
                reveal(),
              )}
              style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
            >
              <Building2
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              Become an Equipment Owner
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
