export function initNavigation() {
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector(".nav__list");
  const links = [...menu.querySelectorAll("a")];

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  links.forEach((link) => link.addEventListener("click", () => setMenu(false)));

  // Logo e "Início" levam ao topo da página
  document.querySelectorAll("[data-scroll-top]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      setMenu(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${target.id}`));
    });
  }, { rootMargin: "-50% 0px -50% 0px" });

  links.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) observer.observe(section);
  });
}
