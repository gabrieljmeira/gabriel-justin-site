export const MOTION_CHANGE = "site:motion-change";
export const HERO_ENTER = "site:hero-enter";
export const STORAGE_KEY = "gj-motion-v1";
type Preference = "full" | "reduced";
// Only an explicit choice is kept here; without one, the system preference is read every time.
let selection: Preference | undefined;

const systemQuery = () => (typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : undefined);

export function getMotionState() {
  if (selection === undefined) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "reduced" || saved === "full") selection = saved;
    } catch { /* Blocked storage: follow the system. */ }
  }
  return { enabled: selection ? selection === "full" : !systemQuery()?.matches };
}

export function setMotionPreference(value: Preference) {
  selection = value;
  try { localStorage.setItem(STORAGE_KEY, value); } catch { /* In-memory choice still works. */ }
  window.dispatchEvent(new Event(MOTION_CHANGE));
}

export function watchMotion(callback: (state: ReturnType<typeof getMotionState>) => void) {
  const notify = () => callback(getMotionState());
  const storage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) { selection = undefined; notify(); }
  };
  const query = systemQuery();
  const system = () => { if (selection === undefined) notify(); };
  query?.addEventListener("change", system);
  window.addEventListener(MOTION_CHANGE, notify);
  window.addEventListener("storage", storage);
  notify();
  return () => {
    query?.removeEventListener("change", system);
    window.removeEventListener(MOTION_CHANGE, notify);
    window.removeEventListener("storage", storage);
  };
}
