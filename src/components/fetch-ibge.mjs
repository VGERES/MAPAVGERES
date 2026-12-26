// Busca o PIB per capita mais recente no IBGE (indicador 47001). Se falhar, o site usa os valores do diagnóstico.
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../src/data/municipios.ts", import.meta.url), "utf8");
const atual = new Map([...src.matchAll(/codigoIBGE:\s*(\d+),\s*\n\s*idh:[^,]+,\s*pibPerCapita:\s*([\d.]+)/g)].map((m) => [m[1].slice(0, 6), Number(m[2])]));
const url = "https://servicodados.ibge.gov.br/api/v1/pesquisas/-/indicadores/47001/resultados/" +
  [...src.matchAll(/codigoIBGE:\s*(\d+)/g)].map((m) => m[1]).join("|");

try {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const res = (await r.json())[0].res;
  const ano = Object.keys(res[0].res).filter((a) => Number(res[0].res[a]) > 0).sort().pop();
  const pib = {};
  for (const m of res) {
    const cod = String(m.localidade).slice(0, 6);
    const v = Number(m.res[ano]);
    // trava de segurança: recusa valores muito diferentes do diagnóstico
    if (atual.has(cod) && v > atual.get(cod) * 0.5 && v < atual.get(cod) * 2.5) pib[cod] = v;
  }
  if (Object.keys(pib).length !== atual.size) throw new Error(`só ${Object.keys(pib).length} de ${atual.size} municípios válidos`);
  writeFileSync(new URL("../src/data/ibge.json", import.meta.url), JSON.stringify({ ano, pib }) + "\n");
  console.log("IBGE: PIB per capita de", ano, "atualizado");
} catch (e) {
  console.warn("IBGE indisponível, mantendo valores do diagnóstico:", e.message);
}
