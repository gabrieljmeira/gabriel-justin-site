"use client";

import { useEffect } from "react";
import { watchMotion } from "@/lib/motion-preference";

// Publishes the preference as html[data-motion] on every route. Before hydration, the
// prefers-reduced-motion block in globals.css already covers visitors who ask for less motion.
export function MotionAttribute() {
  useEffect(() => watchMotion(({ enabled }) => {
    document.documentElement.dataset.motion = enabled ? "full" : "reduced";
  }), []);
  return null;
}
