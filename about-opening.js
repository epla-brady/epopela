const SHOW_SECONDS = 0.8;
const HOLD_SECONDS = 2; // same as the homepage opening
const FADE_SECONDS = 2;
const MAX_WAIT_SECONDS = 3; // extra time a slow connection gets to load the photo

const pause = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

// Plays each time the page is opened, but not on the way back from a biography or with reduced motion.
function shouldPlay() {
  if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return performance.getEntriesByType("navigation")[0]?.type !== "back_forward";
}

async function playOpening() {
  if (!shouldPlay()) return;
  const page = document.documentElement;
  page.style.setProperty("--show", `${SHOW_SECONDS}s`);
  page.style.setProperty("--fade-backdrop", `${FADE_SECONDS}s`);
  // Set before the first paint, so the page never flashes up ahead of the photo.
  page.classList.add("is-opening");
  // A click, tap, key or scroll moves straight on to the fade.
  const skipped = new Promise((resolve) => {
    for (const type of ["pointerdown", "keydown", "wheel", "touchmove"]) addEventListener(type, resolve, { once: true, passive: true });
  });
  if (document.readyState === "loading") {
    await new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
  }
  const photo = document.querySelector(".backdrop img");
  await Promise.race([photo.decode().catch(() => {}), pause(MAX_WAIT_SECONDS), skipped]);
  page.classList.add("is-backdrop-shown");
  await Promise.race([pause(SHOW_SECONDS + HOLD_SECONDS), skipped]);
  page.classList.add("is-settling");
  page.classList.remove("is-opening", "is-backdrop-shown");
  await pause(FADE_SECONDS);
  page.classList.remove("is-settling");
}

playOpening();
