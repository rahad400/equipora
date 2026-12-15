"use client";

import { useEffect, useRef, useState } from "react";
import {
  Clock,
  Mail,
  MapPin,
  MessageSquareText,
  Send,
  type LucideIcon,
} from "lucide-react";

import { toast } from "sonner";

import { useSession } from "@/app/lib/client-auth";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type SubmitStatus = "idle" | "sending" | "success" | "error";

const contactDetails: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Mail, label: "Email", value: "support@equipora.com" },
  { icon: MapPin, label: "Location", value: "Bangladesh" },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Saturday – Thursday, 9:00 AM – 6:00 PM",
  },
];

const emptyForm: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const { data: session } = useSession();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormValues>(emptyForm);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [editedFields, setEditedFields] = useState<Partial<Record<keyof FormValues, boolean>>>({});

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
      { threshold: 0.1 },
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

  function updateField(field: keyof FormValues, value: string) {
    setEditedFields({ ...editedFields, [field]: true });
    setForm({ ...form, [field]: value });
  }

  // Signed-in visitors see their name and email pre-filled until
  // they edit those fields themselves.
  const displayForm: FormValues = {
    ...form,
    name: editedFields.name ? form.name : form.name || session?.user?.name || "",
    email: editedFields.email
      ? form.email
      : form.email || session?.user?.email || "",
  };

  function validate() {
    const nextErrors: FormValues = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    if (!displayForm.name.trim()) {
      nextErrors.name = "Full name is required.";
    }

    if (!displayForm.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(displayForm.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Message is required.";
    }

    setErrors(nextErrors);
    return Object.values(nextErrors).every((error) => error === "");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validate()) {
      setStatus("error");
      return;
    }

    // Send the message to our server, which saves it in the database.
    setStatus("sending");
    try {
      const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, "");
      const response = await fetch(`${serverUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: displayForm.name.trim(),
          email: displayForm.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Failed to send message.");
      }

      setStatus("success");
      setForm(emptyForm);
      setEditedFields({});
      toast.success("Message sent successfully. We will get back to you soon.");
    } catch (error) {
      setStatus("error");
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to send message. Please try again."
      );
    }
  }

  const inputClass =
    "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2563EB] motion-reduce:transition-none";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className={reveal()}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-accent px-3 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#93C5FD]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#2563EB]"
              />
              GET IN TOUCH
            </span>

            <h2
              id="contact-heading"
              className={cn(
                "mt-6 max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight",
                reveal(),
              )}
              style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}
            >
              Let&apos;s Talk About Your{" "}
              <span className="text-[#2563EB] dark:text-[#60A5FA]">
                Next Project
              </span>
            </h2>

            <p
              className={cn(
                "mt-4 max-w-xl text-base leading-relaxed text-muted-foreground",
                reveal(),
              )}
              style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
            >
              Have questions about renting equipment or becoming an equipment
              owner? We&apos;re here to help. Send us a message and our team
              will get back to you.
            </p>

            <ul className="mt-10 space-y-4">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.label}
                    className={cn(
                      "flex items-center gap-4 rounded-xl border border-border bg-muted/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none dark:bg-card",
                      reveal(),
                    )}
                    style={{
                      transitionDelay: isVisible
                        ? `${250 + index * 100}ms`
                        : "0ms",
                    }}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-background text-[#2563EB] shadow-sm dark:bg-[#0f1d31] dark:text-[#93C5FD]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="block text-sm font-semibold text-foreground">
                        {item.value}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={reveal()} style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18),transparent_70%)] blur-xl"
              />

              <div className="relative flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-[#2563EB] dark:text-[#93C5FD]">
                  <MessageSquareText aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Send us a message
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Fill in the details and we&apos;ll get back to you.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="relative mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Full Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={displayForm.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={cn(inputClass, errors.name && "border-destructive")}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Email Address <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={displayForm.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={cn(inputClass, errors.email && "border-destructive")}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Subject <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="What is this about?"
                    value={form.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    className={cn(inputClass, errors.subject && "border-destructive")}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1 text-xs text-destructive">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Message <span className="text-[#2563EB]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={cn(
                      inputClass,
                      "h-auto resize-y py-2.5",
                      errors.message && "border-destructive",
                    )}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <Send aria-hidden="true" className="size-4" />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive"
                  >
                    Please check the form and try again.
                  </p>
                )}
                {status === "success" && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#2563EB]/20 bg-accent px-3 py-2 text-xs text-[#2563EB] dark:text-[#93C5FD]"
                  >
                    Message sent successfully. We will get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
