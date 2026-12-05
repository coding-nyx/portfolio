import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  DRAW_DELAY_MS,
  PROGRESS_MS,
  HOLD_MS,
  FADE_MS,
  CARD_FADE_DELAY_MS,
  CARD_PRE_FADE_MS,
  REDUCED_BEAT_MS,
  REDUCED_FADE_MS,
  CARD_REVEAL_SCHEDULE,
  BOOT_STORAGE_KEY,
  openBootCards,
  overlayFadeDelay,
  bootProgress,
  formatBootCounter,
  shouldPreventSkipKeyDefault,
  shouldShowBootScreen,
  markBootScreenSeen,
} from '../src/shared/ui/bootScreenModel.js';

test('scroll skip keys prevent their default with no modifiers', () => {
  for (const key of [
    ' ',
    'Spacebar',
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
  ]) {
    assert.equal(shouldPreventSkipKeyDefault({ key }), true, JSON.stringify(key));
  }
});

test('Shift+Space prevents its default, including legacy Spacebar', () => {
  for (const key of [' ', 'Spacebar']) {
    assert.equal(shouldPreventSkipKeyDefault({ key, shiftKey: true }), true);
  }
});

test('Tab, Enter and Escape keep their defaults with or without Shift', () => {
  for (const key of ['Tab', 'Enter', 'Escape']) {
    for (const shiftKey of [false, true]) {
      assert.equal(shouldPreventSkipKeyDefault({ key, shiftKey }), false);
    }
  }
});

test('Ctrl, Meta and Alt preserve scroll-key defaults, including Shift+Space', () => {
  for (const modifier of ['ctrlKey', 'metaKey', 'altKey']) {
    for (const key of [' ', 'Spacebar', 'ArrowDown']) {
      for (const shiftKey of [false, true]) {
        assert.equal(shouldPreventSkipKeyDefault({ key, shiftKey, [modifier]: true }), false);
      }
    }
  }
});

test('unrelated skip keys keep their defaults', () => {
  for (const key of ['a', 's']) {
    assert.equal(shouldPreventSkipKeyDefault({ key }), false);
  }
});

test('aria-hidden boot overlay keeps its skip control non-focusable', () => {
  const source = readFileSync(new URL('../src/shared/ui/BootScreen.jsx', import.meta.url), 'utf8');
  const skip = source.match(/<(span|div)\b[^>]*\bclassName="boot-screen__skip"[^>]*>/);
  assert.ok(skip, 'skip control must be a span or div');
  assert.doesNotMatch(source, /<button\b/i);
  assert.doesNotMatch(skip[0], /\btabindex\s*=/i);
  assert.match(source, /<div\s+className=\{`boot-screen\$\{[^>]*\baria-hidden="true"/);
});

function fakeStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('boot timings match variant D2, including its reduced-motion beat and fade', () => {
  assert.equal(DRAW_DELAY_MS, 120);
  assert.equal(PROGRESS_MS, 1750);
  assert.equal(HOLD_MS, 200);
  assert.equal(FADE_MS, 650);
  assert.equal(CARD_FADE_DELAY_MS, 50);
  assert.equal(CARD_PRE_FADE_MS, 150);
  assert.equal(CARD_FADE_DELAY_MS + CARD_PRE_FADE_MS, HOLD_MS);
  assert.equal(REDUCED_BEAT_MS, 160);
  assert.equal(REDUCED_FADE_MS, 80);
});

test('overlay waits for the card pre-fade only when cards are still up', () => {
  assert.equal(overlayFadeDelay({ cardsOut: false, reducedMotion: false }), 150);
  assert.equal(overlayFadeDelay({ cardsOut: true, reducedMotion: false }), 0);
});

test('reduced motion always bypasses the card pre-fade delay', () => {
  assert.equal(overlayFadeDelay({ cardsOut: false, reducedMotion: true }), 0);
  assert.equal(overlayFadeDelay({ cardsOut: true, reducedMotion: true }), 0);
});

test('cards reveal in variant D2 order at exact elapsed-time thresholds', () => {
  assert.deepEqual(CARD_REVEAL_SCHEDULE, [
    { id: 'rook', at: 0.1 },
    { id: 'experience', at: 0.24 },
    { id: 'projects', at: 0.38 },
    { id: 'contact', at: 0.52 },
  ]);
  const ids = ['rook', 'experience', 'projects', 'contact'];
  assert.deepEqual(openBootCards(0), []);
  CARD_REVEAL_SCHEDULE.forEach(({ at }, index) => {
    assert.deepEqual(openBootCards(at - 0.000001), ids.slice(0, index));
    assert.deepEqual(openBootCards(at), ids.slice(0, index + 1));
  });
  assert.deepEqual(openBootCards(1), ids);
});

test('card reveals use elapsed time rather than the eased bar fraction', () => {
  const t = 0.1;
  assert.ok(bootProgress(t) / 100 > 0.38);
  assert.deepEqual(openBootCards(t), ['rook']);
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
  assert.equal(shouldShowBootScreen({ storage }), true);
  storage.setItem(BOOT_STORAGE_KEY, '1');
  assert.equal(shouldShowBootScreen({ storage }), false);
});

test('reduced motion still shows boot once per session', () => {
  const storage = fakeStorage();
  const options = { storage, matchMedia: () => ({ matches: true }) };
  assert.equal(shouldShowBootScreen(options), true);
  markBootScreenSeen(storage);
  assert.equal(shouldShowBootScreen(options), false);
  assert.equal(shouldShowBootScreen({ ...options, storage: undefined }), true);
});

test('unavailable or throwing storage allows boot', () => {
  const storage = {
    getItem() {
      throw new Error('Storage denied');
    },
  };
  assert.equal(shouldShowBootScreen({ storage }), true);
  assert.equal(shouldShowBootScreen({ storage: undefined }), true);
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
