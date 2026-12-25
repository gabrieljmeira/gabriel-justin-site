"use client";

import { useEffect, useState } from "react";
import { setMotionPreference, watchMotion } from "@/lib/motion-preference";
import hero from "@/app/Hero.module.css";

export function MotionToggle() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  useEffect(() => watchMotion((state) => setEnabled(state.enabled)), []);
  if (enabled === null) return null;
  return <button className={hero.motionToggle} type="button"
    onClick={() => setMotionPreference(enabled ? "reduced" : "full")}>
    {enabled ? "Pausar animações" : "Ativar animações"}
  </button>;
}
