"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import bannerImage from "@/app/images/banner-3.jpeg";

const MAX_PARALLAX_SHIFT = 8;

export default function AnimatedHeroImage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const parallax = parallaxRef.current;

    if (!container || !parallax) {
      return;
    }

    // Parallax only for mouse/trackpad users who allow motion.
    const canParallax =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canParallax) {
      return;
    }

    let frame = 0;

    function handlePointerMove(event: PointerEvent) {
      if (frame || !container || !parallax) {
        return;
      }

      frame = requestAnimationFrame(() => {
        frame = 0;

        const { left, top, width, height } = container.getBoundingClientRect();
        const x = (event.clientX - (left + width / 2)) / (width / 2);
        const y = (event.clientY - (top + height / 2)) / (height / 2);
        const moveX = Math.max(-1, Math.min(1, x)) * MAX_PARALLAX_SHIFT;
        const moveY = Math.max(-1, Math.min(1, y)) * MAX_PARALLAX_SHIFT;

        parallax.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      });
    }

    function resetParallax() {
      if (parallax) {
        parallax.style.transform = "translate3d(0, 0, 0)";
      }
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("mouseleave", resetParallax);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", resetParallax);

      if (frame) {
        cancelAnimationFrame(frame);
      }

      resetParallax();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div
        aria-hidden="true"
        className="hero-orb pointer-events-none absolute -left-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.35),transparent_70%)] blur-xl"
      />
      <div
        aria-hidden="true"
        className="hero-orb hero-orb-delay pointer-events-none absolute -bottom-10 -right-6 size-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.3),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="hero-orb hero-orb-later pointer-events-none absolute -right-10 top-1/4 size-32 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.25),transparent_70%)] blur-xl"
      />

      <div ref={parallaxRef} className="relative will-change-transform">
        <div className="hero-float will-change-transform">
          <div className="hero-zoom will-change-transform">
            <div className="group overflow-hidden rounded-2xl border border-border shadow-xl transition-shadow duration-500 hover:shadow-2xl motion-reduce:transition-none">
              <Image
                src={bannerImage}
                alt="Excavator, forklift, and other construction equipment at a worksite"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full origin-center transform-gpu object-[70%_center] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:aspect-[3/2] lg:aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
