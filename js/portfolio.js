const ROWS_STEP = 3;
const WIDE_RATIO = 1.6;
const TALL_RATIO = 1.35;

// Capas dos vídeos do YouTube: usa a miniatura original (tenta a de maior qualidade)
// e, se ela não carregar (sem internet), cai para a capa local.
function setupYoutubeCovers() {
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const useFallback = () => { img.src = img.dataset.fallback; };
    img.addEventListener("error", useFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) useFallback();

    const id = img.closest(".gallery__open").dataset.youtube;
    const probe = new Image();
    probe.onload = () => { if (probe.naturalWidth > 200) img.src = probe.src; };
    probe.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  });
}

export function initPortfolioGallery() {
  const gallery = document.querySelector(".gallery");
  const moreButton = document.querySelector(".gallery__more");
  const filterButtons = document.querySelectorAll(".filters__btn");
  if (!gallery || !moreButton) return;

  const items = [...gallery.querySelectorAll(".gallery__item")];
  const originalOrder = [...items];
  let filter = "all";
  let rowsShown = ROWS_STEP;

  // Define quantos espaços cada imagem ocupa a partir do formato dela
  items.forEach((item) => {
    const image = item.querySelector("img");
    const ratio = Number(image.getAttribute("width")) / Number(image.getAttribute("height"));
    if (ratio >= WIDE_RATIO) item.classList.add("gallery__item--wide");
    else if (1 / ratio >= TALL_RATIO) item.classList.add("gallery__item--tall");
  });

  function layout() {
    items.forEach((item) => {
      // Na guia "Todos" as páginas do catálogo ficam de fora (aparecem só na guia Catálogo)
      item.hidden = filter === "all" ? item.hasAttribute("data-hide-in-all") : item.dataset.category !== filter;
      item.classList.remove("is-collapsed");
    });

    const style = getComputedStyle(gallery);
    const gap = parseFloat(style.rowGap) || 0;
    const columns = style.gridTemplateColumns.split(" ").length;
    const cell = (gallery.clientWidth - (columns - 1) * gap) / columns;
    const top = gallery.getBoundingClientRect().top;

    let collapsed = 0;
    items.filter((item) => !item.hidden).forEach((item) => {
      const endRow = Math.round((item.getBoundingClientRect().bottom - top + gap) / (cell + gap));
      if (endRow > rowsShown) {
        item.classList.add("is-collapsed");
        collapsed += 1;
      }
    });

    moreButton.hidden = collapsed === 0 && rowsShown <= ROWS_STEP;
    moreButton.textContent = collapsed > 0 ? "Mostrar mais" : "Mostrar menos";
  }

  // Embaralha a ordem das imagens (Fisher-Yates)
  function shuffle() {
    const order = [...items];
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    gallery.append(...order);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === button));
      filter = button.dataset.filter;
      rowsShown = ROWS_STEP;
      if (filter === "all") shuffle();
      else gallery.append(...originalOrder); // demais guias seguem a ordem natural (páginas do catálogo em sequência)
      layout();
    });
  });

  moreButton.addEventListener("click", () => {
    const showingAll = moreButton.textContent === "Mostrar menos";
    rowsShown = showingAll ? ROWS_STEP : rowsShown + ROWS_STEP;
    layout();
    if (showingAll) gallery.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  let frame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layout);
  });

  layout();
  setupYoutubeCovers();
}
