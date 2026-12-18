"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { watchMotion } from "@/lib/motion-preference";

// Gentle 3D tilt that follows the pointer. Off for touch, and off whenever
// the visitor (or their system) has animations paused.
export function Tilt({ children, className, max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let enabled = false;
    let frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      node!.style.setProperty("--rx", "0deg");
      node!.style.setProperty("--ry", "0deg");
    }
    function move(event: PointerEvent) {
      if (!enabled || !fine.matches) return;
      const box = node!.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node!.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
        node!.style.setProperty("--rx", `${(-y * max * 2).toFixed(2)}deg`);
      });
    }
    const unsubscribe = watchMotion((state) => { enabled = state.enabled; if (!enabled) reset(); });
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => {
      unsubscribe();
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(frame);
    };
  }, [max]);
  return <div ref={ref} className={className}>{children}</div>;
}
