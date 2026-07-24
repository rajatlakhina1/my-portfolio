// components/shared/SectionWrapper.tsx
"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/components/hooks/useHydratedReducedMotion";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

const SectionWrapper = ({ children, className, id }: SectionWrapperProps) => {
  const reduced = useHydratedReducedMotion();

  return (
    <motion.section
      id={id}
      className={cn("py-20 sm:py-28", className)}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;
