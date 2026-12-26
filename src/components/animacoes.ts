// Movimento do site: blocos surgem ao rolar, números contam e barras crescem.
const BLOCOS = ".rounded-xl, .rounded-2xl";
const NUM = /^(\D{0,4}?)(\d{1,3}(?:\.\d{3})+|\d+)([.,]\d+)?(\s?%)?$/;

// Efeito "calculando": os dígitos giram e travam da esquerda para a direita.
function contar(no: Text) {
  const final = no.data;
  if (!NUM.test(final)) return;
  const total = final.replace(/\D/g, "").length;
  if (no.parentElement) no.parentElement.style.fontVariantNumeric = "tabular-nums"; // evita tremer
  let escrito = final, ultimo = 0;
  const inicio = performance.now();
  const passo = (t: number) => {
    if (no.data !== escrito) return; // o site trocou o valor: não sobrescrever
    const p = Math.min(1, (t - inicio) / 2000);
    if (p === 1) { no.data = final; return; }
    if (t - ultimo > 60) {
      ultimo = t;
      const travados = Math.floor(Math.max(0, (p - 0.4) / 0.6) * total);
      let n = 0;
      no.data = escrito = final.replace(/\d/g, (d) => (n++ < travados ? d : String(Math.floor(Math.random() * 10))));
    }
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function animar(el: HTMLElement) {
  el.style.opacity = "";
  el.animate([{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }],
    { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)" });
  // cada bloco anima só o que é dele; o que está em blocos internos espera a própria vez
  const meu = (n: Element | null) => n?.closest(BLOCOS) === el;
  el.querySelectorAll<HTMLElement>('[style*="width:"]').forEach((b) => {
    if (meu(b) && b.style.width.endsWith("%"))
      b.animate([{ width: "0%" }, { width: b.style.width }], { duration: 1200, easing: "ease-out" });
  });
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nos: Text[] = [];
  while (w.nextNode()) {
    const no = w.currentNode as Text;
    // só os números grandes, e cada um uma única vez
    const pai = no.parentElement;
    if (pai && meu(pai) && !pai.dataset.contado && parseFloat(getComputedStyle(pai).fontSize) >= 18) nos.push(no);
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
