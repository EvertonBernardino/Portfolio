export function initServicesCarousel() {
  const track = document.getElementById("services-track");
  const arrows = document.querySelectorAll(".services__arrow");
  if (!track || !arrows.length) return;

  const cards = [...track.querySelectorAll(".card")];
  const [prevArrow, nextArrow] = [...arrows].sort((a, b) => Number(a.dataset.dir) - Number(b.dataset.dir));
  let current = -1; // nenhum card selecionado ao abrir a página

  function updateArrows() {
    prevArrow.disabled = current <= 0;
    nextArrow.disabled = current >= cards.length - 1;
  }

  // Rola a lista só o necessário para o card selecionado aparecer inteiro
  function reveal(card) {
    const left = card.offsetLeft;
    const right = left + card.offsetWidth;
    if (left < track.scrollLeft) track.scrollTo({ left, behavior: "smooth" });
    else if (right > track.scrollLeft + track.clientWidth) track.scrollTo({ left: right - track.clientWidth, behavior: "smooth" });
  }

  function select(index) {
    current = Math.max(0, Math.min(index, cards.length - 1));
    cards.forEach((card, i) => {
      card.classList.toggle("is-active", i === current);
      if (i === current) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    });
    reveal(cards[current]);
    updateArrows();
  }

  arrows.forEach((arrow) => {
    arrow.addEventListener("click", () => select(current + Number(arrow.dataset.dir)));
  });

  updateArrows();
}
