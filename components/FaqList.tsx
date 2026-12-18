"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { getMotionState } from "@/lib/motion-preference";

type Item = { question: string; answer: string };

// The answer is always in the DOM in full. When a question is opened, the text is
// revealed quickly, as if being typed. The untyped part keeps its place (transparent),
// so the layout never jumps. Reduced motion shows the answer at once.
function FaqItem({ item, defaultOpen }: { item: Item; defaultOpen: boolean }) {
  const total = item.answer.length;
  const [shown, setShown] = useState(total);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function onToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    cancelAnimationFrame(frame.current);
    if (!event.currentTarget.open || !getMotionState().enabled) { setShown(total); return; }
    const duration = Math.min(1100, Math.max(450, total * 7));
    const start = performance.now();
    setShown(0);
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setShown(Math.round(total * progress));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  return (
    <details className="faq-item" open={defaultOpen} onToggle={onToggle}>
      <summary>
        <strong>{item.question}</strong>
        <i aria-hidden="true">+</i>
      </summary>
      <p>
        <span className="sr-only">{item.answer}</span>
        <span aria-hidden="true">
          {item.answer.slice(0, shown)}
          <span className="faq-untyped">{item.answer.slice(shown)}</span>
        </span>
      </p>
    </details>
  );
}

export function FaqList({ items }: { items: Item[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => <FaqItem key={item.question} item={item} defaultOpen={index === 0} />)}
    </div>
  );
}
