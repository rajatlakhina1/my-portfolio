"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const subscribe = () => () => undefined;

export function useHydratedReducedMotion(): boolean {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const prefersReducedMotion = useReducedMotion();

  return mounted && prefersReducedMotion === true;
}
