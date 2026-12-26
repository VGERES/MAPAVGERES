// Movimento do site: blocos surgem ao rolar, números contam e barras crescem.
const BLOCOS = ".rounded-xl, .rounded-2xl";
const NUM = /^(\D{0,4}?)(\d{1,3}(?:\.\d{3})+|\d+)([.,]\d+)?(\s?%)?$/;

function contar(no: Text) {
  const final = no.data;
  const m = final.match(NUM);
  if (!m) return;
  let [, pre, int, dec = "", suf = ""] = m;
  if (int.startsWith("0.")) { dec = int.slice(1); int = "0"; } // ex.: IDH 0.555
  const milhar = int.includes(".");
  const sep = dec.charAt(0);
  const casas = dec ? dec.length - 1 : 0;
  const alvo = Number(int.replace(/\./g, "") + (dec ? "." + dec.slice(1) : ""));
  let escrito = final;
  const inicio = performance.now();
  const passo = (t: number) => {
    if (no.data !== escrito) return; // o site trocou o valor: não sobrescrever
    const p = Math.min(1, (t - inicio) / 1400);
    if (p === 1) { no.data = final; return; }
    const v = alvo * (1 - Math.pow(1 - p, 3));
    let [a, b] = v.toFixed(casas).split(".");
    if (milhar) a = Number(a).toLocaleString("pt-BR");
    no.data = escrito = pre + a + (b ? sep + b : "") + suf;
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function animar(el: HTMLElement) {
  el.style.opacity = "";
  el.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
    { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)" });
  el.querySelectorAll<HTMLElement>('[style*="width:"]').forEach((b) => {
    if (b.style.width.endsWith("%"))
      b.animate([{ width: "0%" }, { width: b.style.width }], { duration: 1200, easing: "ease-out" });
  });
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nos: Text[] = [];
  while (w.nextNode()) {
    const no = w.currentNode as Text;
    // só os números grandes, e cada um uma única vez
    const pai = no.parentElement;
    if (pai && !pai.dataset.contado && parseFloat(getComputedStyle(pai).fontSize) >= 18) nos.push(no);
  }
  nos.forEach((no) => { no.parentElement!.dataset.contado = "1"; contar(no); });
}

export function iniciarAnimacoes() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const vistos = new WeakSet<Element>();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { io.unobserve(e.target); animar(e.target as HTMLElement); }
  }), { threshold: 0.05 });
  const procurar = () => document.querySelectorAll<HTMLElement>(BLOCOS).forEach((el) => {
    if (vistos.has(el) || el.closest(".leaflet-container") || el.matches("button, select, input")) return;
    vistos.add(el);
    if (el.getBoundingClientRect().height < 40) return;
    el.style.opacity = "0";
    io.observe(el);
  });
  new MutationObserver(procurar).observe(document.body, { childList: true, subtree: true });
  procurar();
}
