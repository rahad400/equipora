"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Quote, Star } from "lucide-react";

import people1 from "@/app/images/trust/people-1.jpeg";
import people2 from "@/app/images/trust/people-2.jpeg";
import people3 from "@/app/images/trust/people-3.jpeg";
import people4 from "@/app/images/trust/pepole-4.jpeg";
import people5 from "@/app/images/trust/people-5.jpeg";
import people6 from "@/app/images/trust/people-6.jpeg";
import { cn } from "@/lib/utils";

type Testimonial = {
  name: string;
  role: string;
  review: string;
  rating: number;
  image: typeof people1;
};

const testimonials: Testimonial[] = [
  {
    name: "Alex Morgan",
    role: "Construction Contractor",
    review:
      "Equipora made finding construction equipment incredibly easy. The booking process was simple, and everything went smoothly.",
    rating: 5,
    image: people1,
  },
  {
    name: "Sarah Johnson",
    role: "Small Business Owner",
    review:
      "I found the tools I needed without spending money on expensive equipment. A very convenient rental experience.",
    rating: 4.5,
    image: people2,
  },
  {
    name: "David Wilson",
    role: "Civil Engineer",
    review:
      "Finding reliable equipment for my projects has never been easier. Equipora saves me valuable time.",
    rating: 5,
    image: people3,
  },
  {
    name: "Emily Carter",
    role: "Architect",
    review:
      "The platform is clean, easy to use, and makes equipment rental much more convenient.",
    rating: 4,
    image: people4,
  },
  {
    name: "James Anderson",
    role: "Independent Builder",
    review:
      "I love how simple the rental process is. Finding the right tools for my work is now stress-free.",
    rating: 4.5,
    image: people5,
  },
  {
    name: "Michael Brown",
    role: "Equipment Rental Manager",
    review:
      "Equipora provides a smooth experience for discovering and managing equipment rentals.",
    rating: 5,
    image: people6,
  },
];

export default function TestimonialsSection() {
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

  function reveal(hidden = "translate-y-6 opacity-0") {
    return cn(
      revealClass,
      isVisible ? "translate-y-0 opacity-100" : hidden,
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("mx-auto max-w-3xl text-center", reveal())}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#2563EB]"
            />
            TESTIMONIALS
          </span>

          <h2
            id="testimonials-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Trusted by People Who Build
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Real stories from people who trust Equipora to find the right
            equipment and bring their projects to life.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            // The middle card of each desktop row gets a slightly stronger look.
            const isFeatured = index === 1 || index === 4;

            return (
              <article
                key={testimonial.name}
                className={cn(
                  "group flex h-full flex-col rounded-2xl border border-border bg-muted/40 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none dark:bg-card",
                  isFeatured &&
                    "border-[#2563EB]/40 shadow-md ring-1 ring-[#2563EB]/10",
                  reveal(),
                )}
                style={{
                  transitionDelay: isVisible ? `${150 + index * 100}ms` : "0ms",
                }}
              >
                <Quote
                  aria-hidden="true"
                  className="size-7 text-[#2563EB]/35 dark:text-[#60A5FA]/45"
                />

                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                  &ldquo;{testimonial.review}&rdquo;
                </p>

                <div
                  className="mt-6 flex items-center gap-1"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      aria-hidden="true"
                      className={
                        starIndex < Math.round(testimonial.rating)
                          ? "size-4 fill-[#F59E0B] text-[#F59E0B]"
                          : "size-4 text-muted-foreground/40"
                      }
                    />
                  ))}
                  <span className="ml-1 text-xs font-semibold text-foreground">
                    {testimonial.rating.toFixed(1)}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                  <div className="size-12 shrink-0 overflow-hidden rounded-full border border-border">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="size-12 rounded-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
