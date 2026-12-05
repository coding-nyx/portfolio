export const DRAW_DELAY_MS = 120;
export const PROGRESS_MS = 1750;
export const HOLD_MS = 200;
export const FADE_MS = 650;
export const CARD_FADE_DELAY_MS = 50;
export const CARD_PRE_FADE_MS = 150;
export const REDUCED_BEAT_MS = 160;
export const REDUCED_FADE_MS = 80;
export const BOOT_STORAGE_KEY = 'nyx-boot-seen';
export const CARD_REVEAL_SCHEDULE = [
  { id: 'rook', at: 0.1 },
  { id: 'experience', at: 0.24 },
  { id: 'projects', at: 0.38 },
  { id: 'contact', at: 0.52 },
];

export function openBootCards(t) {
  return CARD_REVEAL_SCHEDULE.filter(({ at }) => t >= at).map(({ id }) => id);
}

export function overlayFadeDelay({ cardsOut, reducedMotion }) {
  return cardsOut || reducedMotion ? 0 : CARD_PRE_FADE_MS;
}

export function bootProgress(t) {
  return (t === 1 ? 1 : 1 - 2 ** (-9 * t)) * 100;
}

export function formatBootCounter(percent) {
  return percent >= 99.9 ? '100' : percent.toFixed(1).padStart(4, '0');
}

export function shouldPreventSkipKeyDefault({ key, ctrlKey, metaKey, altKey }) {
  if (ctrlKey || metaKey || altKey) return false;
  return [' ', 'Spacebar', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(
    key,
  );
}

export function shouldShowBootScreen({ storage }) {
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
