"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardList,
  Construction,
  CreditCard,
  LayoutDashboard,
  Mail,
  Search,
  ShieldCheck,
  UserPlus,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import HowItWorks from "@/components/home/How-It-Works";
import { cn } from "@/lib/utils";

type InfoCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

// These are general groupings based on the project's existing copy.
// No live category data is connected yet.
const categoryCards: InfoCard[] = [
  {
    title: "Construction Equipment",
    description:
      "Equipment for building sites and construction projects of different sizes.",
    icon: Construction,
  },
  {
    title: "Everyday Equipment",
    description:
      "Practical tools and equipment for day-to-day work and small businesses.",
    icon: Wrench,
  },
];

const bookingSteps: InfoCard[] = [
  {
    title: "Select Equipment",
    description: "Browse available equipment and choose what fits your project.",
    icon: Search,
  },
  {
    title: "Choose Rental Details",
    description: "Pick your rental dates and the quantity you need.",
    icon: CalendarCheck,
  },
  {
    title: "Submit a Booking Request",
    description: "Send your request and wait for confirmation.",
    icon: ClipboardList,
  },
  {
    title: "Complete Payment",
    description:
      "A secure online payment step is planned for the booking flow.",
    icon: CreditCard,
  },
];

const timelineItems: { title: string; description: string; planned?: boolean }[] =
  [
    {
      title: "Browse Equipment",
      description: "Explore the equipment you need for your project.",
    },
    {
      title: "Select Rental Dates",
      description: "Choose when you need the equipment and for how long.",
    },
    {
      title: "Confirm Booking",
      description: "Review your details before confirming the request.",
    },
    {
      title: "Complete Payment",
      description: "Payment checkout is planned but not connected yet.",
      planned: true,
    },
    {
      title: "Receive Equipment",
      description: "Collect the equipment once your booking is confirmed.",
    },
    {
      title: "Return Equipment",
      description: "A return workflow is planned but not connected yet.",
      planned: true,
    },
  ];

const ownerCards: InfoCard[] = [
  {
    title: "Register as an Owner",
    description:
      "An owner registration flow is planned so equipment owners can join Equipora.",
    icon: UserPlus,
  },
  {
    title: "Add & Manage Listings",
    description:
      "Owners will be able to add equipment and update their listings in one place.",
    icon: LayoutDashboard,
  },
  {
    title: "Track Rental Requests",
    description:
      "A dashboard for rental requests and bookings is planned for owners.",
    icon: ClipboardList,
  },
];

const whyChooseCards: InfoCard[] = [
  {
    title: "Easy Equipment Discovery",
    description: "Find the right tools quickly without searching everywhere.",
    icon: Search,
  },
  {
    title: "Simple Booking Process",
    description: "Choose your dates and quantity with a clear, simple flow.",
    icon: CalendarCheck,
  },
  {
    title: "Secure Online Payments",
    description: "A secure checkout step is planned for the rental journey.",
    icon: ShieldCheck,
  },
  {
    title: "Convenient Rental Management",
    description: "Keep track of your rentals in one easy place.",
    icon: ClipboardList,
  },
];

const faqs = [
  {
    question: "How can I rent equipment?",
    answer:
      "The intended flow is to browse equipment, choose your rental dates and quantity, then submit a booking request. Booking is not connected to a backend yet, so no request can be sent right now.",
  },
  {
    question: "How do I make a payment?",
    answer:
      "Online payment checkout is planned for a future release. No payment provider, including Stripe, is connected in this project yet, so payments cannot be taken at this time.",
  },
  {
    question: "How can I check my booking status?",
    answer:
      "Booking tracking is not available yet because there is no booking backend. For questions, please use the contact page to reach the team.",
  },
  {
    question: "Can I become an equipment owner?",
    answer:
      "Owner registration is planned but not implemented yet. You can contact us through the contact page to express interest.",
  },
  {
    question: "How can owners manage their equipment?",
    answer:
      "Listing management and rental request tracking are planned dashboard features. They are not connected to any data yet.",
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
  description: string;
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
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
    </Reveal>
  );
}

function InfoCardGrid({ items }: { items: InfoCard[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

export default function HowItWorksPage() {
  const pathname = usePathname();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // This page component is also used on the Home page. Extra sections must
  // appear only on the dedicated /how-it-works route.
  const isDedicatedPage = pathname === "/how-it-works";

  return (
    <div>
      <HowItWorks />

      {isDedicatedPage && (
        <>
          <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                badge="EXPLORE CATEGORIES"
                title="Explore Equipment Categories"
                description="See the kinds of equipment customers can look for on Equipora."
              />
              <div className="mt-14">
                <InfoCardGrid items={categoryCards} />
              </div>
              <Reveal delay={250}>
                <p className="mt-8 text-center text-xs text-muted-foreground/70">
                  Sample groupings only — live categories will appear when
                  equipment listings are connected.
                </p>
              </Reveal>
            </div>
          </section>

          <section className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                badge="BOOKING & PAYMENT"
                title="Simple & Secure Booking"
                description="A clear flow from choosing equipment to completing your rental."
              />
              <div className="mt-14">
                <InfoCardGrid items={bookingSteps} />
              </div>
              <Reveal delay={300}>
                <p className="mt-8 text-center text-xs text-muted-foreground/70">
                  Booking and payment are not connected to a backend or payment
                  provider yet. The steps show the planned experience.
                </p>
              </Reveal>
            </div>
          </section>

          <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                badge="RENTAL JOURNEY"
                title="Your Rental Journey"
                description="The full path from finding equipment to returning it."
              />

              <div className="relative mt-16">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-[14px] hidden h-px bg-border md:block"
                />
                <ol className="grid gap-8 md:grid-cols-3 lg:grid-cols-6 md:gap-6">
                  {timelineItems.map((item, index) => (
                    <li key={item.title} className="relative pl-10 md:pl-0">
                      <Reveal delay={index * 90}>
                        {index !== timelineItems.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[13px] top-8 h-full w-px bg-border md:hidden"
                          />
                        )}
                        <span className="absolute left-0 top-1 flex size-7 items-center justify-center rounded-full border border-[#2563EB]/30 bg-accent text-xs font-bold text-[#2563EB] md:left-1/2 md:-translate-x-1/2 dark:text-[#93C5FD]">
                          {index + 1}
                        </span>
                        <div className="md:pt-12 md:text-center">
                          <h3 className="text-sm font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                          {item.planned && (
                            <span className="mt-2 inline-flex rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-[#2563EB] dark:text-[#93C5FD]">
                              Planned
                            </span>
                          )}
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                badge="FOR OWNERS"
                title="For Equipment Owners"
                description="How owners will be able to join and manage their equipment on Equipora."
              />
              <div className="mt-14 grid gap-6 md:grid-cols-3">
                {ownerCards.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal key={item.title} delay={index * 120}>
                      <article className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
                        <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-[#2563EB] dark:text-[#93C5FD]">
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
              <Reveal delay={400}>
                <div className="mt-10 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    title="Owner registration is not available yet"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm"
                  >
                    <UserPlus aria-hidden="true" className="size-4" />
                    Become an Equipment Owner
                  </button>
                  <p className="text-center text-xs text-muted-foreground/70">
                    Registration is not connected yet — this button is a
                    placeholder.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                badge="WHY EQUIPORA"
                title="Why Choose Equipora"
                description="A simpler way to find, book, and manage rental equipment."
              />
              <div className="mt-14">
                <InfoCardGrid items={whyChooseCards} />
              </div>
            </div>
          </section>

          <section className="border-b border-border bg-muted/30 py-16 sm:py-20 lg:py-24 dark:bg-[#0f1d31]">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                badge="FAQ"
                title="Frequently Asked Questions"
                description="Clear answers about what is available today and what is planned."
              />

              <div className="mt-12 space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;

                  return (
                    <Reveal key={faq.question} delay={index * 80}>
                      <div className="overflow-hidden rounded-xl border border-border bg-card">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${index}`}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors duration-200 hover:text-[#2563EB]"
                        >
                          {faq.question}
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "size-4 shrink-0 text-muted-foreground transition-transform duration-300 motion-reduce:transition-none",
                              isOpen && "rotate-180",
                            )}
                          />
                        </button>
                        <div
                          id={`faq-answer-${index}`}
                          aria-hidden={!isOpen}
                          className={cn(
                            "grid transition-all duration-300 ease-out motion-reduce:transition-none",
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div className="overflow-hidden">
                            <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <Reveal className="relative overflow-hidden rounded-3xl border border-[#2563EB]/15 bg-[#EFF6FF] px-6 py-14 text-center sm:px-12 dark:border-white/10 dark:bg-[#142D4E]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.25),transparent_70%)] blur-2xl"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:bg-white/10 dark:text-[#93C5FD]">
                    <Mail aria-hidden="true" className="size-3.5" />
                    GET IN TOUCH
                  </span>
                  <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#142D4E] sm:text-4xl dark:text-white">
                    Ready to Get Started?
                  </h2>
                  <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#142D4E]/75 dark:text-slate-200">
                    Find the right equipment for your next project and make your
                    work easier with Equipora.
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
      )}
    </div>
  );
}
