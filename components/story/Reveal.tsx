"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/components/hooks/useHydratedReducedMotion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: RevealProps) {
  const shouldReduce = useHydratedReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={
        shouldReduce || immediate
          ? false
          : { opacity: 0, y: 36, filter: "blur(10px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{
        duration: shouldReduce || immediate ? 0 : 0.75,
        delay: shouldReduce || immediate ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      {children}
    </motion.div>
  );
}
