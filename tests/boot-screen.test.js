import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DRAW_DELAY_MS,
  PROGRESS_MS,
  HOLD_MS,
  FADE_MS,
  BOOT_STORAGE_KEY,
  bootProgress,
  formatBootCounter,
  shouldShowBootScreen,
  markBootScreenSeen,
} from '../src/shared/ui/bootScreenModel.js';

function fakeStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

const matchMedia = (query) => {
  assert.equal(query, '(prefers-reduced-motion: reduce)');
  return { matches: false };
};

test('boot timings match the signed sample', () => {
  assert.equal(DRAW_DELAY_MS, 120);
  assert.equal(PROGRESS_MS, 1750);
  assert.equal(HOLD_MS, 200);
  assert.equal(FADE_MS, 650);
});

test('boot progress has exact endpoints and increases monotonically within 0–100', () => {
  assert.equal(bootProgress(0), 0);
  assert.equal(bootProgress(1), 100);
  assert.equal(bootProgress(1 / 9), 50);
  let previous = 0;
  for (let step = 0; step <= 1000; step++) {
    const percent = bootProgress(step / 1000);
    assert.ok(percent >= previous && percent <= 100);
    previous = percent;
  }
});

test('boot counter pads decimals and switches to 100 at 99.9 percent', () => {
  assert.equal(formatBootCounter(0), '00.0');
  assert.equal(formatBootCounter(9.5), '09.5');
  assert.equal(formatBootCounter(42.34), '42.3');
  assert.equal(formatBootCounter(99.8), '99.8');
  assert.equal(formatBootCounter(99.9), '100');
  assert.equal(formatBootCounter(100), '100');
});

test('boot appears for fresh storage and is skipped after the session flag is set', () => {
  const storage = fakeStorage();
  assert.equal(shouldShowBootScreen({ storage, matchMedia }), true);
  storage.setItem(BOOT_STORAGE_KEY, '1');
  assert.equal(shouldShowBootScreen({ storage, matchMedia }), false);
});

test('reduced motion skips boot even when storage is unavailable', () => {
  const storage = {
    getItem() {
      assert.fail('reduced motion must skip the storage read');
    },
  };
  assert.equal(shouldShowBootScreen({ storage, matchMedia: () => ({ matches: true }) }), false);
});

test('unavailable or throwing storage allows boot', () => {
  const storage = {
    getItem() {
      throw new Error('Storage denied');
    },
  };
  assert.equal(shouldShowBootScreen({ storage, matchMedia }), true);
  assert.equal(shouldShowBootScreen({ storage: undefined, matchMedia }), true);
});

test('marking boot seen sets the session flag and swallows storage errors', () => {
  const storage = fakeStorage();
  markBootScreenSeen(storage);
  assert.equal(storage.getItem(BOOT_STORAGE_KEY), '1');
  assert.doesNotThrow(() => markBootScreenSeen(undefined));
  assert.doesNotThrow(() =>
    markBootScreenSeen({
      setItem() {
        throw new Error('Storage denied');
      },
    }),
  );
});
