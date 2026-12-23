// ---------------------------------------------------------------
// Intro timing (seconds). Every intro animation reads from here:
// the CSS gets these as --intro-<name> custom properties and the
// mist shader reads them directly, so tweak timing in one place.
// ---------------------------------------------------------------

export const INTRO = {
  spread: 1.9, // mist blooms out from the center
  bladeStart: 1.4, // the slash starts cutting
  bladeDraw: 0.22, // time for the slash to cross the screen
  bladeFade: 1.2, // glow lingers, then thins out
  flashStart: 1.45,
  flashDur: 0.45,
  splitStart: 1.5, // the page halves slide apart along the cut
  splitDur: 1.1,
  nameStart: 1.8, // the name halves slam together
  nameDur: 0.75,
  riseStart: 2.5, // subtitle, buttons, scroll hint fade up
  total: 3.1,
};

const KEY = "harris.mistIntroSeen";
const root = document.documentElement;

for (const [name, seconds] of Object.entries(INTRO)) {
  root.style.setProperty(`--intro-${name}`, `${seconds}s`);
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let seen = false;
try {
  seen = sessionStorage.getItem(KEY) === "1";
} catch {
  // sessionStorage can be blocked; then the intro just plays.
}

const openedDeepLink = location.hash && location.hash !== "#home";

// Shared state: the hero CSS and the mist shader both follow it.
export const introState = {
  done: seen || openedDeepLink || prefersReducedMotion(),
};

const listeners = new Set();
const SKIP_EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"];

export function onIntroDone(fn) {
  if (introState.done) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function finishIntro() {
  if (introState.done) return;
  introState.done = true;
  root.classList.add("intro-done");
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* ignore */
  }
  SKIP_EVENTS.forEach((e) => window.removeEventListener(e, finishIntro));
  listeners.forEach((fn) => fn());
  listeners.clear();
}

// The intro waits (paused on its first frame) until the mist shader is
// compiled and the fonts are in, so first visits don't stutter.
let started = false;
export function startIntro() {
  if (started) return;
  started = true;
  root.classList.remove("intro-wait");
  if (!introState.done) window.setTimeout(finishIntro, INTRO.total * 1000);
}

if (introState.done) {
  root.classList.add("intro-done");
} else {
  root.classList.add("intro-wait");
  // Any click, key, wheel or touch skips straight to the final frame.
  SKIP_EVENTS.forEach((e) => window.addEventListener(e, finishIntro, { passive: true }));
  // Safety net: never wait longer than this.
  window.setTimeout(startIntro, 900);
}