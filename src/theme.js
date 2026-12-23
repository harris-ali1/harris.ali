// Site themes. "mist" is the default green; "reign" is the crimson
// Revenant Reign easter egg, toggled from the top bar.
// The CSS colors live in styles.css under html[data-theme="reign"];
// this file holds the shader colors and the toggle state.

const KEY = "harris.theme";

// Mist shader colors (0..1 RGB) per theme.
export const MIST_COLORS = {
  mist: {
    deep: [0.122, 0.561, 0.416],
    mid: [0.169, 0.769, 0.592],
    bright: [0.369, 0.949, 0.776],
    bg: [0.027, 0.063, 0.047], // #07100C
  },
  reign: {
    deep: [0.478, 0.059, 0.133], // #7A0F22
    mid: [0.769, 0.102, 0.227], // #C41A3A
    bright: [1.0, 0.18, 0.302], // #FF2E4D
    bg: [0.043, 0.027, 0.035], // #0B0709
  },
};

const listeners = new Set();

export function getTheme() {
  return document.documentElement.dataset.theme === "reign" ? "reign" : "mist";
}

// Length of the swap: the mist drains, new smoke rolls in, bursts, settles.
// The page colors flip at the burst, halfway through.
export const SWAP_MS = 2200;
let flipTimer = 0;
let endTimer = 0;

function apply(theme) {
  const root = document.documentElement;
  if (theme === "reign") root.dataset.theme = "reign";
  else delete root.dataset.theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "reign" ? "#0B0709" : "#07100C");
}

let target = null;

export function setTheme(theme) {
  const root = document.documentElement;
  if (theme === (target ?? getTheme())) return;
  target = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage blocked: the choice just won't be remembered */
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  clearTimeout(flipTimer);
  clearTimeout(endTimer);
  if (reduce) {
    apply(theme);
    target = null;
    listeners.forEach((fn) => fn(theme, 0));
    return;
  }

  // Page overlay: darken, then a flash in the new theme's color at the burst.
  root.style.setProperty("--swap-flash", theme === "reign" ? "#ff2e4d" : "#5ef2c6");
  root.style.setProperty("--swap-ms", SWAP_MS + "ms");
  root.classList.remove("theme-swap");
  void root.offsetWidth; // restart the animation
  root.classList.add("theme-swap");

  listeners.forEach((fn) => fn(theme, SWAP_MS));
  flipTimer = window.setTimeout(() => apply(theme), SWAP_MS * 0.55);
  endTimer = window.setTimeout(() => {
    root.classList.remove("theme-swap");
    target = null;
  }, SWAP_MS);
}

export function onThemeChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
