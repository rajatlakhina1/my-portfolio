"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useHydratedReducedMotion } from "@/components/hooks/useHydratedReducedMotion";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "entry", label: "Studio" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
] as const;

export default function StoryProgress() {
  const shouldReduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    restDelta: 0.001,
  });
  const [activeChapter, setActiveChapter] = useState("entry");

  useEffect(() => {
    const sections = CHAPTERS.map(({ id }) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);
        if (visible[0]?.target.id) setActiveChapter(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55%", threshold: [0, 0.15, 0.45, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-gradient-to-r from-primary via-cyan-200 to-secondary shadow-[0_0_14px_hsl(var(--primary)/0.8)]"
        style={{ scaleX: shouldReduce ? 1 : scaleX }}
      />
      <nav
        aria-label="Page sections"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 2xl:block"
      >
        <ol className="flex flex-col items-end gap-3">
          {CHAPTERS.map((chapter, index) => {
            const isActive = activeChapter === chapter.id;
            return (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground/45 hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100",
                      isActive && "translate-x-0 opacity-100",
                    )}
                  >
                    {chapter.label}
                  </span>
                  <span
                    className={cn(
                      "grid h-6 w-6 place-items-center border border-white/10 bg-background/70 transition-all",
                      isActive &&
                        "border-primary/60 bg-primary/10 text-primary shadow-[0_0_18px_hsl(var(--primary)/0.22)]",
                    )}
                  >
                    {String(index).padStart(2, "0")}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
