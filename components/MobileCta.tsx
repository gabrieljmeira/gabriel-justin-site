"use client";

import { useEffect, useState } from "react";

// Sticky contact button for small screens. It stays hidden on the hero, which already has
// the same call to action, and while Valores or the closing section fill the middle of the
// screen, where each offer has its own button.
export function MobileCta({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const onScreen = new Set<Element>();
    const update = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    };
    const top = new IntersectionObserver(update);
    top.observe(hero);
    const middle = new IntersectionObserver(update, { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll("#valores, #contato").forEach((section) => middle.observe(section));
    return () => { top.disconnect(); middle.disconnect(); };
  }, []);
  return (
    <a className={`mobile-cta${visible ? " is-visible" : ""}`} href={href} target="_blank" rel="noreferrer" tabIndex={visible ? undefined : -1} aria-hidden={visible ? undefined : true}>
      Conversar pelo WhatsApp
    </a>
  );
}
