"use client";

import { useEffect } from "react";
import { STORAGE_KEY, watchMotion } from "@/lib/motion-preference";

// Publishes the preference as html[data-motion] on every route. The inline script applies a saved
// pause before the first paint, so entrance animations do not run while the page hydrates.
const beforePaint = `try{if(localStorage.getItem("${STORAGE_KEY}")==="reduced")document.documentElement.dataset.motion="reduced"}catch{}`;

export function MotionAttribute() {
  useEffect(() => watchMotion(({ enabled }) => {
    document.documentElement.dataset.motion = enabled ? "full" : "reduced";
  }), []);
  return <script dangerouslySetInnerHTML={{ __html: beforePaint }} />;
}
