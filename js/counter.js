// Contador de acessos do GoatCounter (o registro das visitas é feito pelo script no index.html)
const COUNTER_URL = "https://ceverton.goatcounter.com/counter/TOTAL.json";

export async function initVisitCounter() {
  const box = document.querySelector(".footer__visits");
  const value = document.getElementById("visit-count");
  if (!box || !value) return;

  try {
    const response = await fetch(COUNTER_URL);
    if (!response.ok) return;
    const { count } = await response.json();
    if (!count) return;
    value.textContent = count;
    box.hidden = false;
  } catch {
    // Sem internet, bloqueador de anúncios ou contador público desativado: o contador fica oculto
  }
}
