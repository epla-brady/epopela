const HOLD_SECONDS = 2;
const FADE_SECONDS = 2;
const MAX_WAIT_SECONDS = 3; // extra time a slow connection gets to load the first photo

const pause = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

// Plays when someone arrives or refreshes, not when they return from another page of the site.
function shouldPlay() {
  const type = performance.getEntriesByType("navigation")[0]?.type;
  if (type === "reload") return true;
  if (type === "back_forward") return false;
  return !document.referrer.startsWith(location.origin + "/");
}

async function playOpening() {
  if (!shouldPlay()) return;
  // Set before the first paint, so the homepage never flashes up ahead of the mark.
  document.documentElement.classList.add("is-opening");
  if (document.readyState === "loading") {
    await new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
  }
  const cover = document.getElementById("opening");
  const photo = document.querySelector(".slide").decode().catch(() => {});
  await Promise.race([cover.querySelector("img").decode().catch(() => {}), pause(MAX_WAIT_SECONDS)]);
  await pause(HOLD_SECONDS);
  await Promise.race([photo, pause(MAX_WAIT_SECONDS)]);
  cover.style.animationDuration = `${FADE_SECONDS}s`;
  cover.classList.add("is-fading");
  await pause(FADE_SECONDS);
  document.documentElement.classList.remove("is-opening");
}

// slideshow.js waits for this, so the first photo gets its full time on screen.
window.openingDone = playOpening();
