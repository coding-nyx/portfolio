import { useEffect, useRef, useState } from 'react';
import {
  DRAW_DELAY_MS,
  PROGRESS_MS,
  HOLD_MS,
  FADE_MS,
  CARD_FADE_DELAY_MS,
  REDUCED_BEAT_MS,
  REDUCED_FADE_MS,
  CARD_REVEAL_SCHEDULE,
  openBootCards,
  overlayFadeDelay,
  bootProgress,
  formatBootCounter,
  shouldPreventSkipKeyDefault,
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
    }),
  );
  const [reducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false,
  );
  const overlay = useRef(null);
  const bar = useRef(null);
  const counter = useRef(null);
  const windows = useRef(null);

  useEffect(() => {
    if (!visible) return;
    markBootScreenSeen(getSessionStorage());

    const element = overlay.current;
    const fill = bar.current;
    const count = counter.current;
    const cards = Array.from(windows.current.children);
    let leaving = false;
    let cardsOut = false;
    let frame;
    let holdTimer;
    let fadeTimer;
    let drawTimer;
    let cardFadeTimer;
    let overlayFadeTimer;

    const setProgress = (t) => {
      const percent = bootProgress(t);
      fill.style.width = `${percent.toFixed(2)}%`;
      count.textContent = formatBootCounter(percent);
      const open = openBootCards(t);
      if (!cardsOut) {
        cards.forEach((card) => {
          card.classList.toggle('boot-screen__card--open', open.includes(card.dataset.card));
        });
      }
      element.dataset.signal = open.length === CARD_REVEAL_SCHEDULE.length ? '1' : '0';
    };

    const hideCards = () => {
      if (cardsOut) return;
      cardsOut = true;
      element.classList.add('boot-screen--chrome-out');
      cards.forEach((card) => {
        card.classList.remove('boot-screen__card--open');
        card.classList.add('boot-screen__card--leaving');
      });
    };

    const cancelScheduledWork = () => {
      window.clearTimeout(drawTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(cardFadeTimer);
      window.clearTimeout(overlayFadeTimer);
      window.clearTimeout(fadeTimer);
      window.cancelAnimationFrame(frame);
    };
    const leave = () => {
      if (leaving) return;
      leaving = true;
      cancelScheduledWork();
      element.dataset.complete = '1';
      const delay = overlayFadeDelay({ cardsOut, reducedMotion });
      const fadeOverlay = () => {
        element.classList.add('boot-screen--leaving');
        fadeTimer = window.setTimeout(
          () => setVisible(false),
          reducedMotion ? REDUCED_FADE_MS : FADE_MS,
        );
      };
      if (!reducedMotion && !cardsOut) hideCards();
      if (delay) overlayFadeTimer = window.setTimeout(fadeOverlay, delay);
      else fadeOverlay();
    };

    // Effect replay starts from the same visual state without rechecking storage.
    element.classList.remove(
      'boot-screen--drawing',
      'boot-screen--chrome-out',
      'boot-screen--leaving',
      'boot-screen--instant',
    );
    cards.forEach((card) => card.classList.remove('boot-screen__card--leaving'));
    delete element.dataset.complete;
    setProgress(reducedMotion ? 1 : 0);
    if (reducedMotion) {
      element.classList.add('boot-screen--instant', 'boot-screen--drawing');
      holdTimer = window.setTimeout(leave, REDUCED_BEAT_MS);
    } else {
      drawTimer = window.setTimeout(() => {
        element.classList.add('boot-screen--drawing');
      }, DRAW_DELAY_MS);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / PROGRESS_MS);
        setProgress(t);
        if (t < 1) frame = window.requestAnimationFrame(tick);
        else {
          cardFadeTimer = window.setTimeout(hideCards, CARD_FADE_DELAY_MS);
          holdTimer = window.setTimeout(leave, HOLD_MS);
        }
      };
      frame = window.requestAnimationFrame(tick);
    }
    const handleSkipKeyDown = (event) => {
      if (shouldPreventSkipKeyDefault(event)) event.preventDefault();
      leave();
    };

    window.addEventListener('pointerdown', leave);
    window.addEventListener('click', leave);
    window.addEventListener('keydown', handleSkipKeyDown);

    return () => {
      cancelScheduledWork();
      window.removeEventListener('pointerdown', leave);
      window.removeEventListener('click', leave);
      window.removeEventListener('keydown', handleSkipKeyDown);
    };
  }, [visible, reducedMotion]);

  if (!visible) return null;

  return (
    <div
      className={`boot-screen${reducedMotion ? ' boot-screen--instant boot-screen--drawing' : ''}`}
      aria-hidden="true"
      data-signal={reducedMotion ? '1' : '0'}
      ref={overlay}
    >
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
            {reducedMotion ? '100' : '00.0'}
          </span>
        </div>
        <div className="boot-screen__windows" aria-hidden="true" ref={windows}>
          <div
            className={`boot-screen__card boot-screen__card--rook${reducedMotion ? ' boot-screen__card--open' : ''}`}
            data-card="rook"
          >
            <div className="boot-screen__card-bar">
              <span className="boot-screen__card-dot" />
              rook
            </div>
            <div className="boot-screen__card-body">
              <span className="boot-screen__card-prompt">›</span>ask me about nyx's work
            </div>
          </div>
          <div
            className={`boot-screen__card boot-screen__card--experience${reducedMotion ? ' boot-screen__card--open' : ''}`}
            data-card="experience"
          >
            <div className="boot-screen__card-bar">
              <span className="boot-screen__card-dot" />
              experience
            </div>
            <div className="boot-screen__card-body boot-screen__card-list">
              <span>roles</span>
              <span>timeline</span>
            </div>
          </div>
          <div
            className={`boot-screen__card boot-screen__card--projects${reducedMotion ? ' boot-screen__card--open' : ''}`}
            data-card="projects"
          >
            <div className="boot-screen__card-bar">
              <span className="boot-screen__card-dot" />
              projects
            </div>
            <div className="boot-screen__card-body">selected work</div>
          </div>
          <div
            className={`boot-screen__card boot-screen__card--contact${reducedMotion ? ' boot-screen__card--open' : ''}`}
            data-card="contact"
          >
            <div className="boot-screen__card-bar">
              <span className="boot-screen__card-dot" />
              contact
            </div>
            <div className="boot-screen__card-body boot-screen__card-form">
              <span className="boot-screen__card-input">your name</span>
              <span className="boot-screen__card-input">message</span>
              <span className="boot-screen__card-send">send ↑</span>
            </div>
          </div>
        </div>
      </div>
      <span className="boot-screen__skip">skip</span>
    </div>
  );
}
