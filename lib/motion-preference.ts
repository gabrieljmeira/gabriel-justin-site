export const HERO_ENTER = "site:hero-enter";

// Movement follows only the system setting. The page has no control of its own because nothing
// on it moves by itself for more than a moment.
const systemQuery = () => (typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : undefined);

export function getMotionState() {
  return { enabled: !systemQuery()?.matches };
}

export function watchMotion(callback: (state: ReturnType<typeof getMotionState>) => void) {
  const query = systemQuery();
  const notify = () => callback(getMotionState());
  query?.addEventListener("change", notify);
  notify();
  return () => query?.removeEventListener("change", notify);
}
