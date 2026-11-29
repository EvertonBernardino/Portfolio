export function initAnimations() {
  const bars = document.querySelectorAll(".skill__bar");
  const fill = (bar) => bar.style.setProperty("--value", `${bar.dataset.value}%`);

  // Sem animação: barras já preenchidas
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bars.forEach(fill);
    return;
  }

  // As barras enchem do zero ao valor quando entram na tela
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      fill(target);
      observer.unobserve(target);
    });
  }, { threshold: 0.5 });

  bars.forEach((bar) => observer.observe(bar));
}
