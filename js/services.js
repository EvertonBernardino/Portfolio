export function initServicesCarousel() {
  const track = document.getElementById("services-track");
  const arrows = document.querySelectorAll(".services__arrow");
  if (!track || !arrows.length) return;

  arrows.forEach((arrow) => {
    arrow.addEventListener("click", () => {
      const card = track.querySelector(".card");
      const step = card.offsetWidth + 16;
      track.scrollBy({ left: Number(arrow.dataset.dir) * step, behavior: "smooth" });
    });
  });
}
