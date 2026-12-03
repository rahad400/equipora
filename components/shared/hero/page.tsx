import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

import bannerImage from "@/app/images/banner.jpeg";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 motion-reduce:animate-none">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#2563EB]"
            />
            YOUR TRUSTED RENTAL PARTNER
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Rent the{" "}
            <span className="text-[#2563EB] dark:text-[#60A5FA]">
              Right Equipment.
            </span>{" "}
            Get More Done.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Discover reliable equipment for every project. Browse, compare, and
            rent the tools you need with ease.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/all-equipment"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] motion-reduce:transform-none motion-reduce:transition-none"
            >
              Explore Equipment
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:hover:text-[#93C5FD] motion-reduce:transform-none motion-reduce:transition-none"
            >
              How It Works
            </Link>
          </div>

        
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both delay-150 duration-1000 motion-reduce:animate-none">
          <Image
            src={bannerImage}
            alt="Excavator, forklift, and other construction equipment at a worksite"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-[4/3] w-full rounded-2xl border border-border object-[70%_center] object-cover shadow-xl sm:aspect-[3/2] lg:aspect-[4/3]"
          />
        </div>
      </div>
    </section>
  );
}
