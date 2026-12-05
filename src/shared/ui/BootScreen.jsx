import { useEffect, useRef, useState } from 'react';
import {
  DRAW_DELAY_MS,
  PROGRESS_MS,
  HOLD_MS,
  FADE_MS,
  bootProgress,
  formatBootCounter,
  shouldShowBootScreen,
  markBootScreenSeen,
} from './bootScreenModel.js';
import './bootScreen.css';

function getSessionStorage() {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

export default function BootScreen() {
  const [visible, setVisible] = useState(() =>
    shouldShowBootScreen({
      storage: getSessionStorage(),
      matchMedia: (query) => window.matchMedia?.(query),
    }),
  );
  const overlay = useRef(null);
  const bar = useRef(null);
  const counter = useRef(null);

  useEffect(() => {
    if (!visible) return;
    markBootScreenSeen(getSessionStorage());

    const element = overlay.current;
    const fill = bar.current;
    const count = counter.current;
    let leaving = false;
    let frame;
    let holdTimer;
    let fadeTimer;

    const cancelProgress = () => {
      window.clearTimeout(drawTimer);
      window.clearTimeout(holdTimer);
      window.cancelAnimationFrame(frame);
    };
    const leave = () => {
      if (leaving) return;
      leaving = true;
      cancelProgress();
      element.classList.add('boot-screen--leaving');
      fadeTimer = window.setTimeout(() => setVisible(false), FADE_MS);
    };

    // Effect replay starts from the same visual state without rechecking storage.
    element.classList.remove('boot-screen--drawing', 'boot-screen--leaving');
    fill.style.width = '0%';
    count.textContent = '00.0';
    const drawTimer = window.setTimeout(() => {
      element.classList.add('boot-screen--drawing');
    }, DRAW_DELAY_MS);

    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / PROGRESS_MS);
      const percent = bootProgress(t);
      fill.style.width = `${percent.toFixed(2)}%`;
      count.textContent = formatBootCounter(percent);
      if (t < 1) frame = window.requestAnimationFrame(tick);
      else holdTimer = window.setTimeout(leave, HOLD_MS);
    };
    frame = window.requestAnimationFrame(tick);
    window.addEventListener('pointerdown', leave);
    window.addEventListener('keydown', leave);

    return () => {
      cancelProgress();
      window.clearTimeout(fadeTimer);
      window.removeEventListener('pointerdown', leave);
      window.removeEventListener('keydown', leave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="boot-screen" aria-hidden="true" ref={overlay}>
      <div className="boot-screen__inner">
        <div className="boot-screen__identity">
          <span className="boot-screen__wordmark">NYX</span>
          <svg
            className="boot-screen__slash"
            width="30"
            height="52"
            viewBox="0 0 36 64"
            fill="none"
          >
            <line x1="28" y1="6" x2="8" y2="58" />
          </svg>
          <span className="boot-screen__name">Raj Kumar S</span>
        </div>
        <div className="boot-screen__track">
          <div className="boot-screen__bar" ref={bar} />
        </div>
        <div className="boot-screen__labels">
          <span>01 ENTRY · IAMNYX.DEV</span>
          <span className="boot-screen__counter" ref={counter}>
            00.0
          </span>
        </div>
      </div>
    </div>
  );
}
