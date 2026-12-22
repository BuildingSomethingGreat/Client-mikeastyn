// Holds every Gumroad link shut until the album goes on sale, with a live countdown,
// then opens them in place the moment the clock passes the unlock time — no refresh.
//
// Marks it reads (anywhere on the page, including content swapped in later):
//   a[data-gumroad]        a checkout link: no href and aria-disabled while locked
//   [data-unlock-count]    filled with the time left ("9d 23:12:05"), emptied once open
//   [data-lock-text]       shows data-locked before, data-unlocked after
//
// This only changes the website. Anyone holding the direct Gumroad link can still buy
// until the product itself is scheduled or unpublished on Gumroad.

import { album } from '../data/tracks.js';

const root = document.documentElement;
const pad = (n) => String(n).padStart(2, '0');

// No time zone in the string, so it is each visitor's own midnight, like the countdown cards.
export const unlockTime = () => new Date(album.unlockAt).getTime();
export const isLocked = () => Date.now() < unlockTime();

export function formatLeft(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const d = Math.floor(s / 86400);
  const clock = `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  return d ? `${d}d ${clock}` : clock;
}

function setLink(a, locked) {
  if (locked) {
    a.removeAttribute('href');
    a.setAttribute('role', 'link');
    a.setAttribute('aria-disabled', 'true');
    a.tabIndex = 0; // still reachable, so the countdown can be read
    a.classList.add('is-locked');
  } else if (a.classList.contains('is-locked') || !a.getAttribute('href')) {
    a.setAttribute('href', album.buyUrl);
    a.removeAttribute('role');
    a.removeAttribute('aria-disabled');
    a.removeAttribute('tabindex');
    a.classList.remove('is-locked');
  }
}

/**
 * Starts the clock. Returns `paint`, which the shell calls again whenever new
 * content arrives so freshly inserted links are locked (or opened) at once.
 */
export function startUnlock({ onUnlock } = {}) {
  let wasLocked = isLocked();
  let timer = null;

  const live = document.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  document.body.append(live);

  function paint() {
    const left = unlockTime() - Date.now();
    const locked = left > 0;
    root.classList.toggle('album-locked', locked);

    document.querySelectorAll('a[data-gumroad]').forEach((a) => {
      setLink(a, locked);
      if (locked) a.setAttribute('aria-label', `Buy the album: on sale in ${formatLeft(left)}`);
      else a.removeAttribute('aria-label');
    });
    const text = locked ? formatLeft(left) : '';
    document.querySelectorAll('[data-unlock-count]').forEach((n) => {
      if (n.textContent !== text) n.textContent = text;
    });
    document.querySelectorAll('[data-lock-text]').forEach((n) => {
      const want = locked ? n.dataset.locked : n.dataset.unlocked;
      if (want && n.textContent !== want) n.textContent = want;
    });

    if (wasLocked && !locked) {
      wasLocked = false;
      clearTimeout(timer);
      timer = null;
      live.textContent = 'The album is on sale now.';
      // A brief flash on every buy button that just opened.
      document.querySelectorAll('a[data-gumroad]').forEach((a) => {
        a.classList.add('just-unlocked');
        setTimeout(() => a.classList.remove('just-unlocked'), 2600);
      });
      onUnlock?.();
    }
  }

  // Tick on the second boundary so the countdown and the unlock land exactly on time.
  function schedule() {
    if (!isLocked()) return;
    const ms = unlockTime() - Date.now();
    // Within the last second, wake exactly at the unlock time.
    const wait = ms < 1000 ? ms + 5 : 1000 - (Date.now() % 1000) + 5;
    timer = setTimeout(() => {
      paint();
      schedule();
    }, wait);
  }

  // Background tabs throttle timers; catch up the moment the tab is seen again.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') paint();
  });
  window.addEventListener('focus', paint);

  // A locked link does nothing when pressed (keyboard included).
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[data-gumroad].is-locked');
      if (!a) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );

  paint();
  schedule();
  return paint;
}
