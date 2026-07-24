"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Download,
  Map,
  Radio,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { RESUME_URL } from "@/constants";
import { useHydratedReducedMotion } from "@/components/hooks/useHydratedReducedMotion";

interface StudioMonitor {
  id: "experience" | "work" | "writing";
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
  hotspotClassName: string;
  cameraX: number;
}

const STUDIO_MONITORS: readonly StudioMonitor[] = [
  {
    id: "experience",
    eyebrow: "Screen 01 · Career",
    title: "Experience",
    description: "A decade of products, decisions, and teams in motion.",
    href: "#experience",
    cta: "View experience",
    icon: Map,
    hotspotClassName: "studio-hotspot-left",
    cameraX: 7,
  },
  {
    id: "work",
    eyebrow: "Screen 02 · Open source",
    title: "2026 projects",
    description: "The latest open-source systems, experiments, and shipped code.",
    href: "#work",
    cta: "View projects",
    icon: Code2,
    hotspotClassName: "studio-hotspot-center",
    cameraX: 0,
  },
  {
    id: "writing",
    eyebrow: "Screen 03 · Writing",
    title: "Articles",
    description: "Readable Medium stories on engineering, AI, and leadership.",
    href: "#writing",
    cta: "Read articles",
    icon: BookOpen,
    hotspotClassName: "studio-hotspot-right",
    cameraX: -7,
  },
] as const;

export default function HeroSection() {
  const shouldReduce = useHydratedReducedMotion();
  const [activeId, setActiveId] =
    useState<StudioMonitor["id"]>("work");
  const activeMonitor =
    STUDIO_MONITORS.find((monitor) => monitor.id === activeId) ??
    STUDIO_MONITORS[1];
  const ActiveIcon = activeMonitor.icon;

  return (
    <section
      id="entry"
      aria-labelledby="entry-title"
      className="studio-hero relative isolate flex min-h-svh overflow-hidden bg-[#ead9b9] text-[#172034]"
    >
      <motion.div
        className="world-scene-camera absolute -inset-[2%]"
        animate={
          shouldReduce
            ? undefined
            : {
                x: activeMonitor.cameraX,
                scale: 1.035,
              }
        }
        transition={{ type: "spring", stiffness: 70, damping: 20 }}
      >
        <Image
          src="/rajat-command-studio.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="studio-hero-image object-cover object-[64%_center]"
        />
      </motion.div>
      <div className="studio-hero-treatment" aria-hidden="true" />
      <div className="studio-room-dust" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-[1440px] items-end px-4 pb-8 pt-28 sm:px-6 sm:pb-10 lg:grid-cols-[minmax(20rem,0.85fr)_1.4fr] lg:items-center lg:px-8 lg:pb-16">
        <div className="max-w-[39rem] lg:pb-8">
          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.27em] text-[#9b4b19]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#e46f2d] opacity-45" />
              <span className="relative h-2 w-2 rounded-full bg-[#e46f2d]" />
            </span>
            Rajat Lakhina · Studio online
          </motion.p>

          <motion.h1
            id="entry-title"
            aria-label="Rajat Lakhina — Engineering leader for iOS and AI systems"
            initial={shouldReduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduce ? 0 : 0.08 }}
            className="studio-title text-balance text-[clamp(3.4rem,7.2vw,7rem)] font-semibold leading-[0.86] tracking-[-0.075em]"
          >
            Hi, I build
            <span className="block text-[#c95520]">systems that move.</span>
          </motion.h1>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduce ? 0 : 0.16 }}
            className="mt-7 max-w-xl"
          >
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.19em] text-[#9b4b19]">
              Senior Consultant · iOS Systems · AI Engineering
            </p>
            <p className="mt-3 max-w-lg text-pretty text-base font-medium leading-7 text-[#263249]/80 sm:text-lg">
              Step into my command studio. The monitors are portals into the
              work: products shipped, teams raised, experiments open-sourced,
              and lessons shared.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={activeMonitor.href}
                className="studio-action studio-action-primary"
              >
                Explore the studio
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href={RESUME_URL} download className="studio-action">
                Download CV
                <Download className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none relative hidden min-h-[41rem] lg:block">
          {STUDIO_MONITORS.map((monitor) => {
            const Icon = monitor.icon;
            const isActive = monitor.id === activeId;

            return (
              <a
                key={monitor.id}
                href={monitor.href}
                onFocus={() => setActiveId(monitor.id)}
                onMouseEnter={() => setActiveId(monitor.id)}
                aria-label={`${monitor.eyebrow}: ${monitor.title}`}
                className={`studio-monitor-hotspot pointer-events-auto ${monitor.hotspotClassName} ${
                  isActive ? "studio-monitor-hotspot-active" : ""
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{monitor.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            );
          })}

          <motion.aside
            key={activeMonitor.id}
            aria-live="polite"
            className="studio-monitor-card pointer-events-auto"
            initial={shouldReduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.19em] text-[#a74c1c]">
                {activeMonitor.eyebrow}
              </p>
              <ActiveIcon className="h-4 w-4 text-[#c95520]" />
            </div>
            <p className="mt-2 text-xl font-semibold tracking-[-0.035em]">
              {activeMonitor.title}
            </p>
            <p className="mt-1 text-sm leading-6 text-[#263249]/70">
              {activeMonitor.description}
            </p>
            <a
              href={activeMonitor.href}
              className="mt-4 inline-flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-[#a74c1c]"
            >
              {activeMonitor.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.aside>
        </div>

        <div className="mt-8 lg:hidden">
          <div
            role="group"
            aria-label="Command studio screens"
            className="grid grid-cols-3 gap-2"
          >
            {STUDIO_MONITORS.map((monitor) => {
              const Icon = monitor.icon;
              const isActive = monitor.id === activeId;

              return (
                <button
                  key={monitor.id}
                  type="button"
                  onClick={() => setActiveId(monitor.id)}
                  aria-pressed={isActive}
                  className={`studio-mobile-monitor ${
                    isActive ? "studio-mobile-monitor-active" : ""
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{monitor.title}</span>
                </button>
              );
            })}
          </div>
          <a
            href={activeMonitor.href}
            className="mt-2 flex min-h-14 items-center justify-between rounded-2xl border border-[#172034]/10 bg-[#fffaf0]/90 px-4 text-sm font-semibold shadow-xl backdrop-blur-xl"
          >
            <span>
              <span className="block font-mono text-[7px] uppercase tracking-[0.18em] text-[#a74c1c]">
                {activeMonitor.eyebrow}
              </span>
              <span className="mt-0.5 block">{activeMonitor.cta}</span>
            </span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-4 right-5 z-20 hidden items-center gap-3 font-mono text-[7px] font-semibold uppercase tracking-[0.18em] text-[#263249]/55 xl:flex">
        <Radio className="h-3.5 w-3.5 text-[#c95520]" />
        Hover a screen to change the view
      </div>

      <a
        href="#about"
        aria-label="Continue to the about section"
        className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[7px] font-bold uppercase tracking-[0.24em] text-[#263249]/60 xl:flex"
      >
        Continue
        <ArrowDown className="h-4 w-4 animate-bounce text-[#c95520]" />
      </a>

      <div
        className="studio-world-marker absolute right-[4%] top-[22%] z-10 hidden items-center gap-2 rounded-full border border-white/60 bg-white/45 px-3 py-2 font-mono text-[7px] font-bold uppercase tracking-[0.16em] text-[#263249]/65 shadow-xl backdrop-blur-md 2xl:flex"
        aria-hidden="true"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#c95520]" />
        The studio continues below
      </div>

    </section>
  );
}
