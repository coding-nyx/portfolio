export const DRAW_DELAY_MS = 120;
export const PROGRESS_MS = 1750;
export const HOLD_MS = 200;
export const FADE_MS = 650;
export const BOOT_STORAGE_KEY = 'nyx-boot-seen';

export function bootProgress(t) {
  return (t === 1 ? 1 : 1 - 2 ** (-9 * t)) * 100;
}

export function formatBootCounter(percent) {
  return percent >= 99.9 ? '100' : percent.toFixed(1).padStart(4, '0');
}

export function shouldShowBootScreen({ storage, matchMedia }) {
  if (matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false;
  try {
    return !storage || storage.getItem(BOOT_STORAGE_KEY) === null;
  } catch {
    return true;
  }
}

export function markBootScreenSeen(storage) {
  try {
    storage?.setItem(BOOT_STORAGE_KEY, '1');
  } catch {
    // Unavailable session storage must not interrupt the overlay.
  }
}
