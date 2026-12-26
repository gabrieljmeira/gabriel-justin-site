"use client";

import { useEffect } from "react";
import { MOTION } from "@/lib/motion";
import { watchMotion } from "@/lib/motion-preference";

// Blocks marked with data-reveal rise into place the first time they scroll into view. Prices, terms
// and FAQ answers are left unmarked: they are what the visitor reads to decide.
export function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const pending = new Map<Element, Animation>();
    let observer: IntersectionObserver | undefined;

    function reveal(element: Element, delay = 0) {
      const animation = pending.get(element);
      if (!animation) return;
      pending.delete(element);
      observer?.unobserve(element);
      animation.effect?.updateTiming({ delay });
      animation.play();
    }
    function clear() {
      observer?.disconnect();
      pending.forEach((animation) => animation.cancel());
      pending.clear();
    }
    function setup({ enabled }: { enabled: boolean }) {
      clear();
      if (!enabled) return;
      // Blocks that arrive together, such as cards in one row, follow each other.
      observer = new IntersectionObserver((entries) => {
        entries.filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => reveal(entry.target, order * MOTION.revealStagger * 1000));
      }, { rootMargin: "0px 0px -72px 0px" }); // Above the fixed mobile button.
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        // What is on screen or above it may already be painted: hiding it now would make it blink.
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        const animation = element.animate(
          [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
          { duration: MOTION.reveal * 1000, easing: "ease-out", fill: "backwards" },
        );
        animation.pause();
        pending.set(element, animation);
        observer?.observe(element);
      });
    }
    // Keyboard focus must never land on a block that is still waiting.
    function onFocus(event: FocusEvent) {
      const block = (event.target as Element).closest?.("[data-reveal]");
      if (block) reveal(block);
    }

    const unsubscribe = watchMotion(setup);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("beforeprint", clear);
    return () => {
      clear();
      unsubscribe();
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("beforeprint", clear);
    };
  }, []);
  return null;
}
