"use client";

import { useState } from "react";
import type { ElementType, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle,
  Link2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { MediumIcon, WhatsAppIcon } from "@/components/icons";
import { useHydratedReducedMotion } from "@/components/hooks/useHydratedReducedMotion";
import { CONTACT_DETAILS } from "@/constants";

interface ContactLink {
  icon: ElementType;
  label: string;
  value: string;
  href?: string;
}

const CONTACT_LINKS: readonly ContactLink[] = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_DETAILS.email,
    href: `mailto:${CONTACT_DETAILS.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT_DETAILS.phone,
    href: `tel:${CONTACT_DETAILS.phone}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: CONTACT_DETAILS.location,
  },
  {
    icon: Link2,
    label: "LinkedIn",
    value: "View profile",
    href: CONTACT_DETAILS.linkedin,
  },
  {
    icon: MediumIcon,
    label: "Medium",
    value: "Read articles",
    href: CONTACT_DETAILS.medium,
  },
] as const;

const FIELD_CLASS =
  "min-h-12 rounded-xl border border-[#172034]/12 bg-white/65 px-4 py-3 text-sm text-[#172034] outline-none transition-colors placeholder:text-[#263249]/38 focus:border-[#c95520]/55 focus:bg-white";

export default function ContactSection() {
  const shouldReduce = useHydratedReducedMotion();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-page-title"
      className="relative min-h-screen overflow-hidden bg-[#efe2c8] px-4 pb-28 pt-36 text-[#172034] sm:px-6 lg:px-8"
    >
      <div
        className="absolute -right-40 top-16 h-[36rem] w-[36rem] rounded-full bg-orange-300/25 blur-[110px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px]">
        <motion.header
          initial={shouldReduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a64d1f]">
            Contact · A thoughtful hello is enough
          </p>
          <h1
            id="contact-page-title"
            className="mt-6 text-balance text-5xl font-semibold leading-[0.92] tracking-[-0.06em] sm:text-7xl"
          >
            Tell me what you&apos;re{" "}
            <span className="font-serif italic text-[#c95520]">building.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-[#263249]/68 sm:text-lg">
            Mobile architecture, AI-enabled product work, engineering
            leadership, or simply a useful conversation—I&apos;ll get back to
            you within 48 hours.
          </p>
        </motion.header>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <motion.aside
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduce ? 0 : 0.08 }}
            aria-label="Direct contact options"
            className="space-y-3"
          >
            {CONTACT_LINKS.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#172034] text-[#f1d7a6]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-[#a64d1f]">
                      {item.label}
                    </span>
                    <span className="mt-1 block truncate text-sm font-semibold">
                      {item.value}
                    </span>
                  </span>
                  {item.href && <ArrowUpRight className="h-4 w-4 opacity-45" />}
                </>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex items-center gap-4 rounded-2xl border border-[#172034]/10 bg-[#fffaf0]/68 p-4 transition-all hover:-translate-y-0.5 hover:bg-[#fffaf0]"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border border-[#172034]/10 bg-[#fffaf0]/68 p-4"
                >
                  {content}
                </div>
              );
            })}

            <a
              href={CONTACT_DETAILS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-emerald-700/25 bg-emerald-700/[0.08] px-5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-800 transition-colors hover:bg-emerald-700/[0.13]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </motion.aside>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduce ? 0 : 0.14 }}
            className="rounded-[2rem] border border-[#172034]/10 bg-[#fffaf0]/76 p-6 shadow-[0_32px_80px_rgba(94,65,37,0.1)] backdrop-blur-xl sm:p-9"
          >
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[34rem] flex-col items-center justify-center text-center"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-700/[0.1] text-emerald-700">
                  <CheckCircle className="h-7 w-7" />
                </span>
                <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">
                  Message sent.
                </h2>
                <p className="mt-3 text-sm text-[#263249]/60">
                  Thanks—I&apos;ll get back to you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-semibold">
                    Name *
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      maxLength={80}
                      value={form.name}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          name: event.target.value,
                        }))
                      }
                      className={FIELD_CLASS}
                      placeholder="Your name"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-semibold">
                    Email *
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      value={form.email}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      className={FIELD_CLASS}
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2 text-sm font-semibold">
                  Subject
                  <input
                    name="subject"
                    maxLength={120}
                    value={form.subject}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        subject: event.target.value,
                      }))
                    }
                    className={FIELD_CLASS}
                    placeholder="What would you like to discuss?"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold">
                  Message *
                  <textarea
                    required
                    name="message"
                    maxLength={5000}
                    rows={8}
                    value={form.message}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        message: event.target.value,
                      }))
                    }
                    className={`${FIELD_CLASS} resize-none`}
                    placeholder="A little context about the role, product, or problem..."
                  />
                </label>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        website: event.target.value,
                      }))
                    }
                  />
                </div>

                {status === "error" && (
                  <div role="alert" className="flex items-center gap-2 text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <p className="text-sm">
                      I couldn&apos;t send that. Please try again or email me
                      directly.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="studio-action studio-action-primary w-full disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {status === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {status === "loading" ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
