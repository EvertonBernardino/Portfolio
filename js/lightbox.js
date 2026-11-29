const DURATION = 380;
const EASING = "cubic-bezier(.2, .8, .2, 1)";

export function initLightbox() {
  const gallery = document.querySelector(".gallery");
  const dialog = document.querySelector(".lightbox");
  if (!gallery || !dialog) return;

  const image = dialog.querySelector(".lightbox__img");
  const video = dialog.querySelector(".lightbox__video");
  const embed = dialog.querySelector(".lightbox__embed");
  const youtubeLink = dialog.querySelector(".lightbox__youtube");
  const caption = dialog.querySelector(".lightbox__caption");
  const counter = dialog.querySelector(".lightbox__counter");
  const prevButton = dialog.querySelector(".lightbox__nav--prev");
  const nextButton = dialog.querySelector(".lightbox__nav--next");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let list = [];
  let index = 0;
  let closing = false;
  let media = image; // elemento exibido: imagem ou vídeo

  const thumbnailOf = (item) => item.querySelector("img");

  function stopMedia() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    embed.removeAttribute("src");
  }

  // Tamanho do player: cabe na tela mantendo a proporção
  function sizePlayer(element, ratio) {
    const maxWidth = Math.min(window.innerWidth * 0.86, 1000);
    const maxHeight = window.innerHeight * 0.78;
    const width = Math.min(maxWidth, maxHeight * ratio);
    element.style.width = `${width}px`;
    element.style.height = `${width / ratio}px`;
  }

  // Mostra o item: imagem inteira, vídeo local ou vídeo do YouTube
  function fill(item) {
    const thumbnail = thumbnailOf(item);
    const { video: videoSrc, youtube: youtubeId } = item.querySelector(".gallery__open").dataset;

    stopMedia();
    image.hidden = video.hidden = embed.hidden = youtubeLink.hidden = true;

    if (youtubeId) {
      sizePlayer(embed, 16 / 9);
      embed.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`;
      youtubeLink.href = `https://www.youtube.com/watch?v=${youtubeId}`;
      embed.hidden = youtubeLink.hidden = false;
      media = embed;
    } else if (videoSrc) {
      sizePlayer(video, thumbnail.naturalWidth / thumbnail.naturalHeight);
      video.poster = thumbnail.currentSrc || thumbnail.src;
      video.src = videoSrc;
      video.hidden = false;
      media = video;
    } else {
      image.src = thumbnail.currentSrc || thumbnail.src;
      image.alt = thumbnail.alt;
      image.hidden = false;
      media = image;
    }
    caption.textContent = item.querySelector(".gallery__caption").textContent;
    counter.textContent = `${index + 1} / ${list.length}`;
  }

  // Transformação que posiciona o elemento ampliado sobre a miniatura (null se a miniatura não estiver visível)
  function transformFromThumbnail(item) {
    if (item.classList.contains("is-collapsed")) return null;
    const from = thumbnailOf(item).getBoundingClientRect();
    if (!from.width) return null;
    const to = media.getBoundingClientRect();
    const scale = Math.min(from.width / to.width, from.height / to.height);
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${scale})`;
  }

  function playIfVideo() {
    if (media === video) video.play().catch(() => { /* o navegador pode exigir toque no play */ });
  }

  async function open(item) {
    list = [...gallery.querySelectorAll(".gallery__item")].filter((el) => !el.hidden && !el.classList.contains("gallery__item--repo"));
    index = list.indexOf(item);
    closing = false;
    fill(item);
    prevButton.hidden = nextButton.hidden = list.length < 2;

    document.documentElement.classList.add("has-lightbox");
    dialog.showModal();
    if (media === image) {
      try { await image.decode(); } catch { /* segue mesmo sem decodificar */ }
    }

    const transform = transformFromThumbnail(item);
    dialog.classList.add("is-visible");
    if (reduceMotion.matches) return playIfVideo();
    const animation = media.animate(
      transform
        ? [{ transform, opacity: 0.5 }, { transform: "none", opacity: 1 }]
        : [{ transform: "scale(.85)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: DURATION, easing: EASING }
    );
    animation.onfinish = playIfVideo;
  }

  function finishClose(item) {
    stopMedia();
    dialog.close();
    document.documentElement.classList.remove("has-lightbox");
    closing = false;
    const trigger = item.classList.contains("is-collapsed") ? null : item.querySelector(".gallery__open");
    if (trigger) trigger.focus({ preventScroll: true });
  }

  function close() {
    if (closing) return;
    closing = true;
    video.pause();
    const item = list[index];
    const transform = transformFromThumbnail(item);
    dialog.classList.remove("is-visible");
    if (reduceMotion.matches) return finishClose(item);

    const animation = media.animate(
      transform
        ? [{ transform: "none", opacity: 1 }, { transform, opacity: 0.5 }]
        : [{ transform: "none", opacity: 1 }, { transform: "scale(.85)", opacity: 0 }],
      { duration: DURATION * 0.85, easing: EASING, fill: "forwards" }
    );
    animation.onfinish = () => {
      animation.cancel();
      finishClose(item);
    };
  }

  function go(direction) {
    if (closing || list.length < 2) return;
    index = (index + direction + list.length) % list.length;
    fill(list[index]);
    if (reduceMotion.matches) return playIfVideo();
    const animation = media.animate(
      [{ opacity: 0, transform: `translateX(${direction * 48}px)` }, { opacity: 1, transform: "none" }],
      { duration: 280, easing: EASING }
    );
    animation.onfinish = playIfVideo;
  }

  gallery.addEventListener("click", (event) => {
    const trigger = event.target.closest(".gallery__open");
    if (trigger) open(trigger.closest(".gallery__item"));
  });

  dialog.querySelector(".lightbox__close").addEventListener("click", close);
  prevButton.addEventListener("click", () => go(-1));
  nextButton.addEventListener("click", () => go(1));
  dialog.addEventListener("click", (event) => { if (event.target === dialog) close(); });
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); close(); });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  });

  // Deslizar o dedo troca de item
  let touchStartX = 0;
  let touchStartY = 0;
  dialog.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", (event) => {
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  }, { passive: true });
}
