import { useState } from "react";
import todas from "../data/producoes.json";

type Prod = { slug: string; titulo: string; autor: string; data: string; texto: string; imagens: { nome: string; url: string }[]; arquivos: { nome: string; url: string }[] };
const base = import.meta.env.BASE_URL;
const fmt = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + "T12:00:00").toLocaleDateString("pt-BR") : d);

type Arq = { nome: string; url: string };
const ext = (n: string) => n.split(".").pop()!.toLowerCase();
const AUDIO = ["mp3", "m4a", "wav", "ogg"], VIDEO = ["mp4", "webm", "mov"], SLIDES = ["ppt", "pptx"], OFFICE = [...SLIDES, "doc", "docx", "xls", "xlsx"];
const LINK = /^https?:\/\/\S+$/;
const links = (t: string) => t.split("\n").map((l) => l.trim()).filter((l) => LINK.test(l));

// transforma o link em player incorporado, quando o serviço permite
function incorporar(u: string): { src: string; tipo: string; alto: number } | null {
  let m;
  if ((m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/))) return { src: `https://www.youtube.com/embed/${m[1]}`, tipo: "Vídeos", alto: 360 };
  if ((m = u.match(/open\.spotify\.com\/(?:intl-\w+\/)?(episode|show)\/(\w+)/))) return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, tipo: "Podcasts", alto: 232 };
  if ((m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return { src: `https://drive.google.com/file/d/${m[1]}/preview`, tipo: "Documentos", alto: 420 };
  return null;
}

function tipos(p: Prod) {
  const t = new Set<string>();
  if (p.imagens.length) t.add("Fotos");
  p.arquivos.forEach((a) => t.add(AUDIO.includes(ext(a.nome)) ? "Podcasts" : VIDEO.includes(ext(a.nome)) ? "Vídeos" : SLIDES.includes(ext(a.nome)) ? "Apresentações" : "Documentos"));
  links(p.texto).forEach((u) => { const e = incorporar(u); if (e) t.add(e.tipo); });
  return t;
}

function Arquivo({ a }: { a: Arq }) {
  const [aberto, setAberto] = useState(false);
  const e = ext(a.nome), url = base + a.url;
  const titulo = a.nome.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
  if (AUDIO.includes(e)) return <div className="rounded-lg border border-gray-200 p-3"><p className="text-sm font-semibold text-gray-700 mb-2">🎧 {titulo}</p><audio controls preload="metadata" src={url} style={{ width: "100%" }} /></div>;
  if (VIDEO.includes(e)) return <div className="rounded-lg border border-gray-200 p-3"><p className="text-sm font-semibold text-gray-700 mb-2">🎬 {titulo}</p><video controls preload="metadata" src={url} style={{ width: "100%", maxHeight: 420 }} /></div>;
  const ver = e === "pdf" ? url : OFFICE.includes(e) ? "https://view.officeapps.live.com/op/embed.aspx?src=" + encodeURIComponent(new URL(url, window.location.href).href) : null;
  return (
    <div className="rounded-lg border border-gray-200 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-gray-700">{SLIDES.includes(e) ? "📊" : "📄"} {titulo}</span>
        <span className="flex gap-3 text-xs">
          {ver && <button type="button" onClick={() => setAberto(!aberto)} className="font-bold text-blue-700">{aberto ? "Fechar" : "Ver aqui"}</button>}
          <a href={url} download className="text-gray-500">Baixar</a>
        </span>
      </div>
      {aberto && ver && <iframe src={ver} title={titulo} allowFullScreen style={{ width: "100%", height: "70vh", border: 0, marginTop: 8 }} />}
    </div>
  );
}

function Texto({ t }: { t: string }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-gray-700">
      {t.split("\n").filter((l) => !LINK.test(l.trim())).join("\n").trim().split(/\n{2,}/).map((p, i) =>
        p.startsWith("## ") ? <h5 key={i} className="pt-1 text-sm font-bold text-gray-800">{p.slice(3)}</h5>
        : <p key={i} className="whitespace-pre-line">{p}</p>)}
    </div>
  );
}

export default function ProducoesResidentes({ municipioId, municipioNome }: { municipioId: string; municipioNome: string }) {
  const mapa = todas as Record<string, Prod[]>;
  const geral = municipioId === "todos";
  const lista = geral ? Object.values(mapa).flat().sort((a, b) => (b.data || "").localeCompare(a.data || "")) : mapa[municipioId] ?? [];
  const [filtro, setFiltro] = useState("Tudo");
  const filtros = ["Tudo", ...["Apresentações", "Podcasts", "Vídeos", "Fotos", "Documentos"].filter((f) => lista.some((p) => tipos(p).has(f)))];
  const visiveis = filtro === "Tudo" ? lista : lista.filter((p) => tipos(p).has(filtro));
  const [ampliada, setAmpliada] = useState<string | null>(null);
  const [aberta, setAberta] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-blue-800 px-5 py-4 text-white">
        <h3 className="text-lg font-bold">Produções dos residentes{geral ? "" : " · " + municipioNome}</h3>
        <p className="mt-1 text-sm text-blue-100">Relatórios, diagnósticos, fotografias e materiais produzidos durante a vivência no território.</p>
      </div>
      {!lista.length && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-sm text-gray-600">
          Ainda não há produções publicadas {geral ? "na V GERES" : "para " + municipioNome}. Para incluir, adicione uma pasta em{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs text-blue-800">content/producoes/{geral ? "regional" : municipioId}/</code> no repositório do site, com um arquivo <code className="rounded bg-white px-1.5 py-0.5 text-xs text-blue-800">texto.md</code>, as fotos e os documentos.
        </div>
      )}
      {filtros.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {filtros.map((f) => (
            <button key={f} type="button" onClick={() => setFiltro(f)} className={`px-4 py-2 rounded-xl text-sm font-semibold ${filtro === f ? "bg-blue-700 text-white" : "bg-white border border-gray-200 text-gray-600"}`}>{f}</button>
          ))}
        </div>
      )}
      {visiveis.map((p) => {
        const id = p.slug + p.data, abre = aberta === id;
        return (
          <article key={id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
            <button type="button" onClick={() => setAberta(abre ? null : id)} className="w-full text-left flex items-center justify-between gap-3">
              <span>
                <span className="block text-base font-bold text-gray-800">{p.titulo}</span>
                <span className="block mt-0.5 text-xs text-gray-500">{[p.autor, fmt(p.data), [...tipos(p)].join(", ")].filter(Boolean).join(" · ")}</span>
              </span>
              <span className="text-sm font-bold text-blue-700">{abre ? "Fechar ▲" : "Abrir ▼"}</span>
            </button>
            {abre && (
              <div className="space-y-4">
                {p.texto && <Texto t={p.texto} />}
                {links(p.texto).map((u) => { const e = incorporar(u); return e
                  ? <iframe key={u} src={e.src} title={p.titulo} allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen loading="lazy" style={{ width: "100%", height: e.alto, border: 0, borderRadius: 12 }} />
                  : <a key={u} href={u} target="_blank" rel="noreferrer" className="block text-sm text-blue-700 break-all">{u}</a>; })}
                {p.imagens.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                    {p.imagens.map((im) => (
                      <button key={im.url} type="button" onClick={() => setAmpliada(im.url)} className="aspect-[4/3] overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                        <img src={base + im.url} alt={im.nome} loading="lazy" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
                {p.arquivos.map((a) => <Arquivo key={a.url} a={a} />)}
              </div>
            )}
          </article>
        );
      })}
      {ampliada && (
        <div role="dialog" aria-label="Imagem ampliada" onClick={() => setAmpliada(null)} className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 p-4">
          <img src={base + ampliada} alt="" className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </div>
  );
}
