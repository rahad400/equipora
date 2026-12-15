"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Clock, Mail, MapPin } from "lucide-react";

import logo from "@/app/images/logo.svg";
import { cn } from "@/lib/utils";

type FooterLink = {
  label: string;
  href: string | null;
};

// Lucide 1.87 no longer includes brand icons, so these four glyphs are inline SVG paths.
const socialIcons = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/rahad400",
    path: "M9.101 23.691v-9.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 2.66 2.66 0 0 0-1.866.773c-.479.481-.658 1.148-.658 1.912v1.197h4.079l-.64 3.668h-3.439v9.98H9.101z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rahad400",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.011 3.584-.069 4.849c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.675a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rahad400",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "GitHub",
    href: "https://github.com/rahad400",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    name: "X",
    href: "https://x.com/rahad400",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/all-equipment" },
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact Us", href: "/contact" },
];

const userLinks: FooterLink[] = [
  { label: "Browse Equipment", href: "/all-equipment" },
  { label: "Become an Owner", href: "/signup" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Login", href: "/login" },
];

const categoryLinks: FooterLink[] = [
  { label: "Construction", href: "/all-equipment?category=construction" },
  { label: "Photography", href: "/all-equipment?category=photography" },
  { label: "Vehicles", href: "/all-equipment?category=vehicles-transportation" },
  { label: "Agriculture", href: "/all-equipment?category=agriculture" },
  { label: "Electronics", href: "/all-equipment?category=electronics" },
  { label: "Event Equipment", href: "/all-equipment?category=event" },
];

const supportLinks: FooterLink[] = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Contact Us", href: "/contact" },
];

const contactDetails = [
  { icon: Mail, text: "support@equipora.com", label: "Email" },
  { icon: Clock, text: "Sat – Thu, 9:00 AM – 6:00 PM", label: "Working Hours" },
  { icon: MapPin, text: "Bangladesh", label: "Location" },
];

const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

const linkClass =
  "text-sm text-muted-foreground transition-colors duration-200 hover:text-[#2563EB] motion-reduce:transition-none";

function FooterLinkItem({ link }: { link: FooterLink }) {
  if (link.href) {
    return (
      <li>
        <Link href={link.href} className={linkClass}>
          {link.label}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <span className={cn(linkClass, "cursor-default")} title="Page coming soon">
        {link.label}
      </span>
    </li>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const revealClass =
    "transition-all duration-700 ease-out motion-reduce:transition-none";

  function reveal() {
    return cn(
      revealClass,
      isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
    );
  }

  return (
    <footer
      ref={footerRef}
      className="border-t border-border bg-[#F8FAFC] dark:bg-[#0B1626]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-8">
          <div
            className={`${reveal()} xl:col-span-2`}
            style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}
          >
            <Link
              href="/"
              aria-label="Equipora home"
              className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              <Image
                src={logo}
                alt="Equipora"
                className="h-auto w-[160px] dark:rounded-lg dark:bg-white dark:px-2 dark:py-1.5"
              />
            </Link>

            <p className="mt-5 text-sm font-semibold text-[#142D4E] dark:text-white">
              Rent Smart. Build Better.
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your trusted partner for finding and renting quality equipment.
              Making every project easier, faster, and more accessible.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socialIcons.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Equipora on ${social.name}`}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-4 fill-current"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div
            className={reveal()}
            style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
          >
            <h3 className="text-sm font-semibold text-foreground">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <FooterLinkItem key={link.label} link={link} />
              ))}
            </ul>
          </div>

          <div
            className={reveal()}
            style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}
          >
            <h3 className="text-sm font-semibold text-foreground">Categories</h3>
            <ul className="mt-5 space-y-3">
              {categoryLinks.map((link) => (
                <FooterLinkItem key={link.label} link={link} />
              ))}
            </ul>
          </div>

          <div
            className={reveal()}
            style={{ transitionDelay: isVisible ? "350ms" : "0ms" }}
          >
            <h3 className="text-sm font-semibold text-foreground">Support</h3>
            <ul className="mt-5 space-y-3">
              {supportLinks.map((link) => (
                <FooterLinkItem key={link.label} link={link} />
              ))}
              {userLinks.slice(1, 3).map((link) => (
                <FooterLinkItem key={link.label} link={link} />
              ))}
            </ul>
          </div>

          <div
            className={reveal()}
            style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
          >
            <h3 className="text-sm font-semibold text-foreground">
              Contact Us
            </h3>
            <ul className="mt-5 space-y-4">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-[#2563EB] dark:text-[#93C5FD]">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-foreground">
                        {item.label}
                      </span>
                      <span className="block text-sm text-muted-foreground">
                        {item.text}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <p className="text-xs text-muted-foreground">
            © 2026 Equipora. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href ?? "#"} className={cn(linkClass, "text-xs")}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed right-5 bottom-5 z-40 inline-flex size-11 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg transition-colors hover:bg-[#1D4ED8]"
      >
        <ArrowUp aria-hidden="true" className="size-5" />
      </button>
    </footer>
  );
}
