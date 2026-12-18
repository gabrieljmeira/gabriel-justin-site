"use client";

import { useEffect, useState } from "react";

// Sticky contact button for small screens. It stays hidden while the hero, which
// already has the same call to action, is on screen.
export function MobileCta({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <a className={`mobile-cta${visible ? " is-visible" : ""}`} href={href} target="_blank" rel="noreferrer" tabIndex={visible ? undefined : -1} aria-hidden={visible ? undefined : true}>
      Conversar pelo WhatsApp
    </a>
  );
}
