"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  Clock,
  CreditCard,
  Eye,
  Handshake,
  HardHat,
  Mail,
  Search,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  UserRound,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import storyImage from "@/app/images/abouts/story.jpeg";
import workImage from "@/app/images/abouts/we-do.jpeg";
import AboutSection from "@/components/home/AboutSection";
import { cn } from "@/lib/utils";

type InfoCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const missionVision: InfoCard[] = [
  {
    title: "Our Mission",
    description:
      "To make equipment rental simple, accessible, and convenient for everyone.",
    icon: Zap,
  },
  {
    title: "Our Vision",
    description:
      "To build a trusted platform where people can easily find and rent the equipment they need.",
    icon: Eye,
  },
];

const whatWeDo: InfoCard[] = [
  {
    title: "For Customers",
    description:
      "Discover equipment, check availability, book equipment, and make payments in one place. These workflows are planned and are not connected to a backend yet.",
    icon: UserRound,
  },
  {
    title: "For Equipment Owners",
    description:
      "Add equipment listings and manage rental activities from one place. Listing and management tools are planned for a future release.",
    icon: UserPlus,
  },
];

const coreValues: InfoCard[] = [
  {
    title: "Trust & Transparency",
    description:
      "Clear rental information helps people make confident decisions.",
    icon: ShieldCheck,
  },
  {
    title: "Convenience",
    description:
      "Finding and booking equipment should be simple and straightforward.",
    icon: Zap,
  },
  {
    title: "Reliability",
    description:
      "Dependable equipment helps projects move forward without delays.",
    icon: Clock,
  },
  {
    title: "Accessibility",
    description:
      "Renting equipment should be within reach for more people and businesses.",
    icon: Handshake,
  },
];

const audiences: InfoCard[] = [
  {
    title: "Construction Professionals",
    description: "Find equipment suited to active build sites and projects.",
    icon: HardHat,
  },
  {
    title: "Small Business Owners",
    description: "Access tools without the cost of owning every item.",
    icon: Building2,
  },
  {
    title: "Independent Builders",
    description: "Get the right equipment for each job as needs change.",
    icon: Wrench,
  },
  {
    title: "Equipment Owners",
    description: "A place to share equipment with people who need it.",
    icon: UserPlus,
  },
];

const whyChooseCards: InfoCard[] = [
  {
    title: "Easy Equipment Discovery",
    description: "Find the right tools quickly without searching everywhere.",
    icon: Search,
  },
  {
    title: "Simple Booking Experience",
    description: "A clear flow for choosing equipment and rental details.",
    icon: ClipboardList,
  },
  {
    title: "Secure Online Payments",
    description: "A secure checkout step is planned for the rental journey.",
    icon: CreditCard,
  },
  {
    title: "Convenient Rental Management",
    description: "A single place to keep track of rental activity.",
    icon: TrendingUp,
  },
];

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2563EB]" />
        {badge}
      </span>
      <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  );
}

function InfoCardGrid({
  items,
  columns = "lg:grid-cols-4",
}: {
  items: InfoCard[];
  columns?: string;
}) {
  return (
    <div className={cn("grid gap-6 sm:grid-cols-2", columns)}>
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <Reveal key={item.title} delay={index * 100}>
            <article className="group h-full rounded-2xl border border-border bg-muted/40 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:bg-card">
              <span className="flex size-12 items-center justify-center rounded-xl bg-background text-[#2563EB] shadow-sm transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none dark:bg-[#0f1d31] dark:text-[#93C5FD]">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <AboutSection />

      <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal className="relative">
            <div className="pointer-events-none absolute -left-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.25),transparent_70%)] blur-2xl" aria-hidden="true" />
            <Image
              src={storyImage}
              alt="Equipment warehouse with rental equipment and staff"
              className="relative aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-lg"
            />
          </Reveal>

          <div>
            <SectionHeading badge="OUR STORY" title="Our Story" />
            <Reveal delay={150}>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Equipora was created to make equipment rental easier for the
                  people who build, repair, and grow their businesses. Finding
                  the right equipment should not be complicated or expensive.
                </p>
                <p>
                  Our aim is to connect customers with the equipment they need
                  and give equipment owners a simple way to share what they
                  have. The platform is designed to make every project easier,
                  faster, and more accessible.
                </p>
              </div>
            </Reveal>
            <Reveal delay={250}>
              <ul className="mt-6 space-y-3">
                {[
                  "Designed around real project needs",
                  "Built for customers and equipment owners",
                  "Focused on clarity and convenience",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="flex size-6 items-center justify-center rounded-full bg-accent text-[#2563EB] dark:text-[#93C5FD]">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="MISSION & VISION"
            title="Our Mission & Vision"
            description="What guides the Equipora platform."
          />
          <div className="mt-14">
            <InfoCardGrid items={missionVision} columns="md:grid-cols-2" />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="WHAT WE DO"
            title="What We Do"
            description="Equipora serves two sides of the equipment rental journey."
          />
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Image
                src={workImage}
                alt="Excavator and forklift working on a construction site"
                className="aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-lg"
              />
            </Reveal>
            <div>
              <InfoCardGrid items={whatWeDo} columns="md:grid-cols-1" />
              <Reveal delay={250}>
                <p className="mt-6 text-xs text-muted-foreground/70">
                  Booking, payment, and listing tools are planned features and
                  are not connected to a backend yet.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR VALUES"
            title="Our Core Values"
            description="The principles behind how we want Equipora to work."
          />
          <div className="mt-14">
            <InfoCardGrid items={coreValues} />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR AUDIENCE"
            title="Who We Serve"
            description="Equipora is built for people and businesses that need equipment."
          />
          <div className="mt-14">
            <InfoCardGrid items={audiences} />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="WHY EQUIPORA"
            title="Why Choose Equipora"
            description="Benefits designed to make equipment rental easier."
          />
          <div className="mt-14">
            <InfoCardGrid items={whyChooseCards} />
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="relative overflow-hidden rounded-3xl border border-[#2563EB]/15 bg-[#EFF6FF] px-6 py-14 text-center sm:px-12 dark:border-white/10 dark:bg-[#142D4E]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -bottom-16 size-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.3),transparent_70%)] blur-2xl"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:bg-white/10 dark:text-[#93C5FD]">
                <Mail aria-hidden="true" className="size-3.5" />
                EQUIPORA
              </span>
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#142D4E] sm:text-4xl dark:text-white">
                Let&apos;s Build Something Better Together
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#142D4E]/75 dark:text-slate-200">
                Discover the right equipment for your next project with
                Equipora.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <button
                  type="button"
                  title="Equipment listings are not available yet"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm"
                >
                  Explore Equipment
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#142D4E]/25 px-6 py-3 text-sm font-semibold text-[#142D4E] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/25 dark:text-white dark:hover:text-[#93C5FD]"
                >
                  Contact Us
                  <Check aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
