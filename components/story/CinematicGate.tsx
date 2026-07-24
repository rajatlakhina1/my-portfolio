"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Cpu, ScanLine } from "lucide-react";
import { useHydratedReducedMotion } from "@/components/hooks/useHydratedReducedMotion";

const SESSION_KEY = "rajat-story-entered";
const subscribe = () => () => undefined;

const SYSTEMS = [
  { label: "iOS systems", value: "96%" },
  { label: "Engineering leadership", value: "92%" },
  { label: "AI delivery", value: "86%" },
] as const;

export default function CinematicGate() {
  const shouldReduce = useHydratedReducedMotion();
  const hasEntered = useSyncExternalStore(
    subscribe,
    () => window.sessionStorage.getItem(SESSION_KEY) === "true",
    () => false,
  );
  const [dismissed, setDismissed] = useState(false);
  const enterButtonRef = useRef<HTMLButtonElement>(null);
  const visible = !hasEntered && !dismissed;

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    enterButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDismissed(true);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible]);

  const enterStory = () => {
    window.sessionStorage.setItem(SESSION_KEY, "true");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinematic-title"
          aria-describedby="cinematic-description"
          className="avatar-gate fixed inset-0 z-[90] overflow-hidden bg-[#03112d]"
          initial={false}
          animate={{ opacity: 1 }}
          exit={
            shouldReduce || !dismissed
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.12, filter: "blur(20px)" }
          }
          transition={{ duration: shouldReduce || !dismissed ? 0 : 0.9 }}
        >
          <div className="world-scene-camera absolute -inset-[2%]">
            <Image
              src="/rajat-avatar-lab.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="avatar-gate-image object-cover object-[66%_center]"
            />
          </div>
          <div className="avatar-gate-treatment" aria-hidden="true" />
          <div className="avatar-scan-beam" aria-hidden="true" />
          <div className="avatar-gate-grid" aria-hidden="true" />

          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-cyan-200/10 px-5 py-4 font-mono text-[8px] uppercase tracking-[0.25em] text-cyan-100/55 sm:px-8">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
              Avatar link established
            </span>
            <span className="hidden sm:inline">Command studio // 2026</span>
          </div>

          <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-[1440px] items-center px-5 pb-24 pt-20 sm:px-8 lg:grid-cols-[minmax(19rem,31rem)_1fr]">
            <motion.div
              className="avatar-profile-panel"
              initial={shouldReduce ? false : { opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: shouldReduce ? 0 : 0.25, duration: 0.7 }}
            >
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-200">
                <ScanLine className="h-4 w-4" />
                Character materialized
              </p>
              <h2
                id="cinematic-title"
                className="mt-5 text-balance text-5xl font-semibold leading-[0.9] tracking-[-0.065em] text-white sm:text-6xl"
              >
                Rajat
                <span className="block text-cyan-300">Lakhina.</span>
              </h2>
              <p
                id="cinematic-description"
                className="mt-5 max-w-sm text-pretty text-sm leading-6 text-cyan-50/70"
              >
                Senior Consultant and engineering lead. A decade of mobile
                systems, AI delivery, and teams that ship.
              </p>

              <div className="mt-7 space-y-4 border-y border-cyan-100/10 py-5">
                {SYSTEMS.map((system, index) => (
                  <div key={system.label}>
                    <div className="mb-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-cyan-50/65">
                      <span>{system.label}</span>
                      <span>{system.value}</span>
                    </div>
                    <div className="h-px overflow-hidden bg-cyan-50/10">
                      <motion.span
                        className="block h-full origin-left bg-gradient-to-r from-cyan-300 to-blue-400"
                        initial={shouldReduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          delay: shouldReduce ? 0 : 0.5 + index * 0.14,
                          duration: 0.8,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                ref={enterButtonRef}
                type="button"
                onClick={enterStory}
                className="avatar-enter-button mt-7"
              >
                Enter command studio
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-4 flex items-center gap-2 font-mono text-[7px] uppercase tracking-[0.2em] text-cyan-50/40">
                <Cpu className="h-3.5 w-3.5" />
                Scroll, pointer, and keyboard enabled
              </p>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={enterStory}
            className="absolute bottom-5 right-5 z-20 min-h-10 px-3 font-mono text-[8px] uppercase tracking-[0.24em] text-cyan-50/50 transition-colors hover:text-cyan-200 sm:bottom-7 sm:right-8"
          >
            Skip sequence
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
