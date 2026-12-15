import {
  BadgeCheck,
  CalendarClock,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import MotionFade from "@/components/home/MotionFade"

type Benefit = {
  title: string
  description: string
  icon: LucideIcon
}

const benefits: Benefit[] = [
  {
    title: "Affordable Rental Prices",
    description:
      "Rent quality equipment for a fraction of the purchase cost, with clear daily, weekly, and monthly rates.",
    icon: Wallet,
  },
  {
    title: "Verified Equipment Owners",
    description:
      "Listings are reviewed by our admin team before they appear, so you can book with confidence.",
    icon: BadgeCheck,
  },
  {
    title: "Flexible Rental Periods",
    description:
      "Choose daily, weekly, or monthly rentals and the quantity you need for your project.",
    icon: CalendarClock,
  },
  {
    title: "Secure Payments",
    description:
      "Pay safely through Stripe Checkout and track your payment status from your dashboard.",
    icon: ShieldCheck,
  },
]

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionFade className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2563EB]" />
            WHY CHOOSE US
          </span>
          <h2
            id="why-choose-us-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Why Choose Equipora
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            A simpler, safer way to rent the equipment your project needs.
          </p>
        </MotionFade>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <MotionFade key={benefit.title} delay={index * 0.08} className="h-full">
                <article className="group h-full rounded-2xl border border-border bg-muted/40 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none dark:bg-card">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-background text-[#2563EB] shadow-sm transition-transform duration-300 group-hover:scale-110 dark:bg-[#0f1d31] dark:text-[#93C5FD]">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </article>
              </MotionFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
