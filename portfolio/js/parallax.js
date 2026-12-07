export function initParallax() {
  const section = document.querySelector(".portfolio");
  if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const SPEED = 0.12;
  const MAX_OFFSET = 100;
  let ticking = false;

  const update = () => {
    const rect = section.getBoundingClientRect();
    ticking = false;
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
    const offset = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, -distance * SPEED));
    section.style.setProperty("--parallax", `${offset.toFixed(1)}px`);
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}
