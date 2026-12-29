import { useMemo } from "react";
import { municipiosVGeres } from "../data/municipios";
import dados from "../data/digisus.json";

type Linha = { ibgeCode: string; municipalityName: string; exercise: string; instrument: string; status: string };
const ANO = Math.min(2029, Math.max(2026, new Date().getFullYear()));
const FONTE = "https://digisusgmp.saude.gov.br/v1.5/transparencia/extracao";
const sem = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function estilo(status: string | null): string {
  if (!status) return "border-gray-200 bg-gray-50 text-gray-500";
  const n = sem(status);
  if (n.includes("nao aprovado") || n.includes("retornado") || n.includes("devolvido")) return "border-red-200 bg-red-50 text-red-700";
  if (n.includes("aprovado") || n.includes("avaliado") || n.includes("homologado")) return "border-green-200 bg-green-50 text-green-700";
  if (n.includes("nao iniciado")) return "border-gray-200 bg-gray-50 text-gray-600";
  if (n.includes("analise") || n.includes("apreciacao") || n.includes("elaboracao")) return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-blue-200 bg-blue-50 text-blue-700";
}

const Tag = ({ s }: { s: string | null }) => (
  <span className={`inline-flex max-w-44 whitespace-normal rounded-full border px-2 py-1 text-[11px] font-medium leading-4 ${estilo(s)}`}>{s || "Sem registro"}</span>
);

const COLUNAS: Array<[string, string, boolean]> = [
  ["Plano Municipal de Saúde (PMS)", "Plano de Saúde", false],
  [`Programação Anual (PAS) · ${ANO}`, "Programação Anual de Saúde", true],
  [`1º RDQA · ${ANO}`, "1º RDQA", true],
  [`2º RDQA · ${ANO}`, "2º RDQA", true],
  [`3º RDQA · ${ANO}`, "3º RDQA", true],
  [`RAG · ${ANO}`, "RAG", true],
];

export default function PainelDocumentosGestao({ onSelecionarMunicipio }: { onSelecionarMunicipio: (id: string) => void }) {
  const rows = dados.rows as Linha[];
  const busca = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of rows) {
      if (r.instrument !== "Plano de Saúde" && r.exercise !== String(ANO)) continue;
      m.set(`${r.ibgeCode}|${r.instrument}`, r.status);
    }
    return m;
  }, [rows]);
  const atualizado = dados.sourceUpdatedAt
    ? new Date(dados.sourceUpdatedAt + "T12:00:00").toLocaleDateString("pt-BR")
    : null;

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-4 py-4">
        <h3 className="text-base font-bold text-gray-800">Documentos de Gestão no DigiSUS</h3>
        <p className="mt-1 text-xs text-gray-500">Ciclo do Plano de Saúde 2026–2029 · Exercício {ANO}</p>
      </div>
      {!rows.length ? (
        <div className="px-4 py-6 text-sm text-gray-600">
          Os dados do DigiSUS ainda não foram carregados. Eles são baixados automaticamente a cada publicação do site.{" "}
          <a href={FONTE} target="_blank" rel="noreferrer" className="font-medium text-blue-700 underline">Consultar o DigiSUS Gestor</a>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-[1120px] w-full border-collapse text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="sticky left-0 z-10 min-w-40 bg-gray-50 px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-gray-500">Município</th>
                  {COLUNAS.map(([t]) => <th key={t} className="min-w-40 px-3 py-3 text-[11px] font-semibold uppercase tracking-wide text-gray-500">{t}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[...municipiosVGeres].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((m) => {
                  const cod = String(m.codigoIBGE).slice(0, 6);
                  return (
                    <tr key={m.id} className="hover:bg-blue-50/40">
                      <th className="sticky left-0 z-10 bg-white px-4 py-3 text-sm font-semibold text-gray-800">
                        <button type="button" onClick={() => onSelecionarMunicipio(m.id)} className="text-left hover:text-blue-700 hover:underline">{m.nome}</button>
                      </th>
                      {COLUNAS.map(([t, ins]) => <td key={t} className="px-3 py-3"><Tag s={busca.get(`${cod}|${ins}`) ?? null} /></td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-gray-100 px-4 py-3 text-[11px] text-gray-500">
            Dados do DigiSUS de {atualizado}
            {dados.fetchedAt && <> · Coletados em {new Date(dados.fetchedAt).toLocaleString("pt-BR")}</>} · Fonte:{" "}
            <a href={FONTE} target="_blank" rel="noreferrer" className="font-medium text-blue-700 underline">DigiSUS Gestor</a> · Atualização automática diária
          </div>
        </>
      )}
    </section>
  );
}

export function DocumentosMunicipio({ codigo }: { codigo: number }) {
  const cod = String(codigo).slice(0, 6);
  const rows = (dados.rows as Linha[]).filter((r) => r.ibgeCode === cod);
  const atualizado = dados.sourceUpdatedAt ? new Date(dados.sourceUpdatedAt + "T12:00:00").toLocaleDateString("pt-BR") : null;
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm mb-4">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Documentos de gestão (DigiSUS)</h3>
      <p className="mt-1 mb-3 text-xs text-gray-500">Ciclo do Plano de Saúde 2026–2029 · Exercício {ANO}</p>
      {!dados.rows.length ? (
        <p className="text-sm text-gray-600">Os dados do DigiSUS não foram carregados nesta publicação.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8 }}>
          {COLUNAS.map(([titulo, ins]) => {
            const r = rows.filter((x) => x.instrument === ins && (ins === "Plano de Saúde" || x.exercise === String(ANO))).pop();
            return (
              <div key={titulo} className="rounded-lg border border-gray-200 p-3">
                <p className="text-xs font-semibold text-gray-600 mb-2">{titulo}</p>
                <Tag s={r?.status ?? null} />
              </div>
            );
          })}
        </div>
      )}
      <p className="mt-3 text-xs text-gray-400">
        Fonte: <a href={FONTE} target="_blank" rel="noreferrer" className="underline">DigiSUS Gestor</a>{atualizado && `, dados de ${atualizado}`}. Atualização automática diária.
      </p>
    </section>
  );
}
