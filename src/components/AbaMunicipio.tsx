import RedeSaude from "./RedeSaude";
import ProducoesResidentes from "./ProducoesResidentes";
import { culturaImg } from "../assets";
import { useState } from "react";
import type { Municipio } from "../data/municipios";
import { municipiosVGeres } from "../data/municipios";
import { culturaMunicipios } from "../data/cultura";

interface Props { municipio: Municipio }
type SubAba = "dados" | "rede" | "comparativo" | "cultura" | "producoes";

// ── Médias regionais (calculadas uma vez) ────────────────────────────────────
const n = municipiosVGeres.length;
const avg = (fn: (m: Municipio) => number) => municipiosVGeres.reduce((s, m) => s + fn(m), 0) / n;
const total = (fn: (m: Municipio) => number) => municipiosVGeres.reduce((s, m) => s + fn(m), 0);
const min = (fn: (m: Municipio) => number) => Math.min(...municipiosVGeres.map(fn));
const max = (fn: (m: Municipio) => number) => Math.max(...municipiosVGeres.map(fn));

const totPop = total(m => m.populacaoTotal);

const REG = {
  idh:               { avg: avg(m => m.idh),               min: min(m => m.idh),               max: max(m => m.idh),               higherBetter: true,  fmt: (v: number) => v.toFixed(3) },
  pibPerCapita:      { avg: avg(m => m.pibPerCapita),       min: min(m => m.pibPerCapita),       max: max(m => m.pibPerCapita),       higherBetter: true,  fmt: (v: number) => `R$ ${v.toLocaleString("pt-BR", {maximumFractionDigits:0})}` },
  saneamentoAdequado:{ avg: avg(m => m.saneamentoAdequado), min: min(m => m.saneamentoAdequado), max: max(m => m.saneamentoAdequado), higherBetter: true,  fmt: (v: number) => `${v.toFixed(1)}%` },
  receitaSaude:      { avg: avg(m => m.receitaSaude),       min: min(m => m.receitaSaude),       max: max(m => m.receitaSaude),       higherBetter: true,  fmt: (v: number) => `${v.toFixed(1)}%` },
  despesaHabitante:  { avg: avg(m => m.despesaHabitante),   min: min(m => m.despesaHabitante),   max: max(m => m.despesaHabitante),   higherBetter: true,  fmt: (v: number) => `R$ ${v.toLocaleString("pt-BR", {maximumFractionDigits:0})}` },
  analfabetismo:     { avg: avg(m => m.analfabetismo),      min: min(m => m.analfabetismo),      max: max(m => m.analfabetismo),      higherBetter: false, fmt: (v: number) => `${v.toFixed(1)}%` },
  extremaPobreza:    { avg: avg(m => m.extremaPobreza),     min: min(m => m.extremaPobreza),     max: max(m => m.extremaPobreza),     higherBetter: false, fmt: (v: number) => `${v.toFixed(1)}%` },
  obitosTotal:       { avg: avg(m => m.obitosTotal),        min: min(m => m.obitosTotal),        max: max(m => m.obitosTotal),        higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  mortalidadeCronicas:    { avg: avg(m => m.mortalidadeCronicas),    min: min(m => m.mortalidadeCronicas),    max: max(m => m.mortalidadeCronicas),    higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  mortalidadeCausasExternas: { avg: avg(m => m.mortalidadeCausasExternas), min: min(m => m.mortalidadeCausasExternas), max: max(m => m.mortalidadeCausasExternas), higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  mortalidadeInfantilFetal:  { avg: avg(m => m.mortalidadeInfantilFetal),  min: min(m => m.mortalidadeInfantilFetal),  max: max(m => m.mortalidadeInfantilFetal),  higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  mortesTransito:    { avg: avg(m => m.mortesTransito),     min: min(m => m.mortesTransito),     max: max(m => m.mortesTransito),     higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  violenciaDomestica:{ avg: avg(m => m.violenciaDomestica), min: min(m => m.violenciaDomestica), max: max(m => m.violenciaDomestica), higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  violenciaInterpessoal: { avg: avg(m => m.violenciaInterpessoal), min: min(m => m.violenciaInterpessoal), max: max(m => m.violenciaInterpessoal), higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  dengue:            { avg: avg(m => m.dengue),             min: min(m => m.dengue),             max: max(m => m.dengue),             higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  esquistossomose:   { avg: avg(m => m.esquistossomose),    min: min(m => m.esquistossomose),    max: max(m => m.esquistossomose),    higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  sifilis:           { avg: avg(m => m.sifilis),            min: min(m => m.sifilis),            max: max(m => m.sifilis),            higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  sifiliGestante:    { avg: avg(m => m.sifiliGestante),     min: min(m => m.sifiliGestante),     max: max(m => m.sifiliGestante),     higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  hanseniase:        { avg: avg(m => m.hanseniase),         min: min(m => m.hanseniase),         max: max(m => m.hanseniase),         higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  tuberculose:       { avg: avg(m => m.tuberculose),        min: min(m => m.tuberculose),        max: max(m => m.tuberculose),        higherBetter: false, fmt: (v: number) => v.toFixed(0) },
  taxaPrevalenciaHipertensao: { avg: avg(m => m.taxaPrevalenciaHipertensao), min: min(m => m.taxaPrevalenciaHipertensao), max: max(m => m.taxaPrevalenciaHipertensao), higherBetter: false, fmt: (v: number) => `${v.toFixed(1)}%` },
  taxaPrevalenciaDiabetes:    { avg: avg(m => m.taxaPrevalenciaDiabetes),    min: min(m => m.taxaPrevalenciaDiabetes),    max: max(m => m.taxaPrevalenciaDiabetes),    higherBetter: false, fmt: (v: number) => `${v.toFixed(1)}%` },
};

// ── Componente principal ─────────────────────────────────────────────────────
export default function AbaMunicipio({ municipio: m }: Props) {
  const [subAba, setSubAba] = useState<SubAba>("dados");
  const cultura = culturaMunicipios[m.id];
  const activeSubAba = subAba;

  const rank = (fn: (m: Municipio) => number, asc = false) => {
    const sorted = [...municipiosVGeres].sort((a, b) => asc ? fn(a) - fn(b) : fn(b) - fn(a));
    return sorted.findIndex(x => x.id === m.id) + 1;
  };

  return (
    <div className="space-y-4">
      {/* Cabeçalho */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">{m.nome}</h2>
            <p className="text-blue-200 text-xs mt-0.5">Cód. IBGE: {m.codigoIBGE} • 5ª Região de Saúde de Pernambuco</p>
            <p className="text-blue-200 text-xs">Fonte: população, IBGE (Censo 2022); IDHM, PNUD/IPEA/FJP (Censo 2010)</p>
            <p className="text-blue-100 text-sm mt-1">{m.atividadeEconomica}</p>
          </div>
          <IDHBadge idh={m.idh} />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <MiniStat label="População" valor={m.populacaoTotal.toLocaleString("pt-BR")} />
          <MiniStat label="Pop. Urbana" valor={`${m.pctPopUrbana}%`} />
          <MiniStat label="Pop. Rural" valor={`${m.pctPopRural}%`} />
        </div>
      </div>

      {/* Sub-abas */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setSubAba("dados")} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeSubAba === "dados" ? "bg-blue-700 text-white shadow" : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700"}`}>
          Diagnóstico Situacional
        </button>
        <button onClick={() => setSubAba("rede")} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeSubAba === "rede" ? "bg-blue-700 text-white shadow" : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700"}`}>
          Rede de Saúde
        </button>
        <button onClick={() => setSubAba("comparativo")} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeSubAba === "comparativo" ? "bg-green-700 text-white shadow" : "bg-white border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700"}`}>
          Comparativo Regional
        </button>
        <button onClick={() => setSubAba("cultura")} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeSubAba === "cultura" ? "bg-amber-600 text-white shadow" : "bg-white border border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-700"}`}>
          Cultura e História
        </button>
        <button onClick={() => setSubAba("producoes")} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeSubAba === "producoes" ? "bg-violet-700 text-white shadow" : "bg-white border border-gray-200 text-gray-600 hover:border-violet-300 hover:text-violet-700"}`}>
          Produções dos residentes
        </button>
      </div>

      {activeSubAba === "dados"       && <DadosView m={m} />}
      {activeSubAba === "rede" && <RedeSaude nome={m.nome} />}
      {activeSubAba === "comparativo" && <ComparativoView m={m} rank={rank} />}
      {activeSubAba === "cultura"     && <CulturaView m={m} cultura={cultura} />}
      {activeSubAba === "producoes" && <ProducoesResidentes municipioId={m.id} municipioNome={m.nome} />}
    </div>
  );
}

// ── ABA DIAGNÓSTICO ──────────────────────────────────────────────────────────
function DadosView({ m }: { m: Municipio }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Secao titulo="Indicadores Socioeconômicos" fonte="Fonte: PIB per capita: IBGE. IDHM: PNUD/IPEA/FJP, com base no Censo 2010. Receita e despesa em saúde: SIOPS. Saneamento e extrema pobreza: BDE, Condepe/Fidem (2025). Analfabetismo: IBGE, Censo 2022. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)." icone="">
          <Linha label="IDH" valor={m.idh.toFixed(3)} destaque />
          <Linha label="PIB per capita" valor={`R$ ${m.pibPerCapita.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}`} />
          <Linha label="Receita própria em saúde" valor={`${m.receitaSaude}%`} />
          <Linha label="Despesa líquida/habitante" valor={`R$ ${m.despesaHabitante.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}`} />
          <Linha label="Saneamento adequado" valor={`${m.saneamentoAdequado}%`} />
          <Linha label="Analfabetismo" valor={`${m.analfabetismo}%`} />
          <Linha label="Extrema pobreza" valor={`${m.extremaPobreza}%`} />
        </Secao>

        <Secao titulo="População por Raça/Cor" fonte="Fonte: IBGE, Censo 2022. Dados quilombolas conforme o diagnóstico. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)." icone="">
          <RacaBar label="Parda"    valor={m.popParda}    total={m.populacaoTotal} cor="bg-amber-500" />
          <RacaBar label="Branca"   valor={m.popBranca}   total={m.populacaoTotal} cor="bg-blue-400" />
          <RacaBar label="Preta"    valor={m.popPreta}    total={m.populacaoTotal} cor="bg-gray-600" />
          <RacaBar label="Indígena" valor={m.popIndigena} total={m.populacaoTotal} cor="bg-green-600" />
          <RacaBar label="Amarela"  valor={m.popAmarela}  total={m.populacaoTotal} cor="bg-yellow-400" />
          <div className="pt-2 mt-1 border-t border-gray-100">
            {m.comunidadesIndigenas && <Linha label="Povo indígena" valor={m.comunidadesIndigenas} />}
            <Linha label="Comunidades quilombolas" valor={m.nrComunidadesQuilombolas.toString()} />
            <Linha label="Pop. quilombola" valor={m.popQuilombolas.toLocaleString("pt-BR")} />
            {m.comunidadesCredenciadas && (
              <div className="mt-1">
                <p className="text-xs text-gray-400 uppercase font-medium mb-0.5">Comunidades credenciadas</p>
                <p className="text-xs text-gray-600 leading-relaxed">{m.comunidadesCredenciadas}</p>
              </div>
            )}
          </div>
        </Secao>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Secao titulo="Mortalidade (2025)" fonte="Fonte: SIM, via TabNet/DATASUS (2025). Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)." icone="">
          <div className="grid grid-cols-2 gap-2 mb-3">
            <StatBox label="Óbitos Totais"          valor={m.obitosTotal}                 cor="gray"   />
            <StatBox label="Mort. Infantil/Fetal"   valor={m.mortalidadeInfantilFetal}    cor="red"    />
            <StatBox label="Mort. Crônicas"         valor={m.mortalidadeCronicas}         cor="orange" />
            <StatBox label="Causas Externas"        valor={m.mortalidadeCausasExternas}   cor="purple" />
            <StatBox label="Mortes no Trânsito"     valor={m.mortesTransito}              cor="yellow" />
            <StatBox label="Óbitos Maternos Dec."   valor={m.obitosMaternosDec}           cor="pink"   />
          </div>
          <Linha label="Óbitos mulheres em idade fértil" valor={m.obitosMulheresFerteis.toString()} />
        </Secao>

        <Secao titulo="Violências e Causas Externas (2025)" fonte="Fonte: SINAN, via TabNet/DATASUS (2025). Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)." icone="">
          <div className="grid grid-cols-2 gap-2 mb-2">
            <StatBox label="Violência Doméstica"                  valor={m.violenciaDomestica}   cor="red"    />
            <StatBox label="Violência Interpessoal/Autoprovocada" valor={m.violenciaInterpessoal} cor="orange" />
            <StatBox label="Violência LGBTQIAPN+"                 valor={m.violenciaLGBT}        cor="purple" />
          </div>
          <div className="pt-2 border-t border-gray-100 mt-1">
            <p className="text-xs text-gray-500 uppercase font-medium mb-1">Acidente de Trabalho (2025)</p>
            <Linha label="Investigação de acidente de trabalho" valor={m.acidenTrabalho.toString()} />
            <Linha label="Com exposição a mat. biológico"       valor={m.acidenTrabalhoBio.toString()} />
          </div>
        </Secao>
      </div>

      <Secao titulo="Doenças Crônicas" fonte="Fonte: dados de 2025; o diagnóstico não especifica o sistema de origem. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)." icone="">
        <div className="grid grid-cols-2 gap-3">
          <CronicoCard nome="Hipertensão" casos={m.hipertensao}  taxa={m.taxaPrevalenciaHipertensao} cor="red"  />
          <CronicoCard nome="Diabetes"    casos={m.diabetes}     taxa={m.taxaPrevalenciaDiabetes}    cor="blue" />
        </div>
      </Secao>

      <Secao titulo="Doenças Negligenciadas e ISTs" fonte="Fonte: SINAN, via TabNet/DATASUS. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)." icone="">
        <div className="mb-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Doenças Negligenciadas</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <AgravoCard nome="Dengue (2025)"            valor={m.dengue}          cor="orange" />
            <AgravoCard nome="Esquistossomose (2025)"   valor={m.esquistossomose} cor="teal"   />
            <AgravoCard nome="Hanseníase (2025)"        valor={m.hanseniase}      cor="indigo" />
            <AgravoCard nome="Tuberculose (2025)"       valor={m.tuberculose}     cor="gray"   />
            <AgravoCard nome="Sarampo/Rubéola (2025)"   valor={m.sarampRubeola}   cor="red"    />
          </div>
        </div>
        <div className="border-t border-gray-100 pt-3 mt-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">ISTs</p>
          <div className="grid grid-cols-2 gap-2">
            <AgravoCard nome="Sífilis adquirida (2024)"   valor={m.sifilis}        cor="purple" />
            <AgravoCard nome="Sífilis em gestante (2024)" valor={m.sifiliGestante} cor="pink"   />
          </div>
        </div>
      </Secao>
    </>
  );
}

// ── ABA COMPARATIVO REGIONAL ─────────────────────────────────────────────────
const FONTES_GRUPO: Record<string, string> = {"Indicadores Socioeconômicos": "Fonte: PIB per capita: IBGE. IDHM: PNUD/IPEA/FJP, com base no Censo 2010. Receita e despesa em saúde: SIOPS. Saneamento e extrema pobreza: BDE, Condepe/Fidem (2025). Analfabetismo: IBGE, Censo 2022. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026).", "Mortalidade (2025)": "Fonte: SIM, via TabNet/DATASUS (2025). Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026).", "Violências (2025)": "Fonte: SINAN, via TabNet/DATASUS (2025). Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026).", "Doenças Crônicas": "Fonte: dados de 2025; o diagnóstico não especifica o sistema de origem. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026).", "Doenças Negligenciadas": "Fonte: SINAN, via TabNet/DATASUS. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026).", "ISTs": "Fonte: SINAN, via TabNet/DATASUS. Compilado no Diagnóstico Situacional da V Região de Saúde (ESPPE, 2026)."};

function ComparativoView({ m, rank }: { m: Municipio; rank: (fn: (m: Municipio) => number, asc?: boolean) => number }) {

  const grupos: Array<{
    titulo: string; icone: string;
    itens: Array<{ label: string; campo: keyof typeof REG; valor: number }>;
  }> = [
    {
      titulo: "Indicadores Socioeconômicos", icone: "",
      itens: [
        { label: "IDH",                       campo: "idh",               valor: m.idh },
        { label: "PIB per capita",             campo: "pibPerCapita",      valor: m.pibPerCapita },
        { label: "Saneamento adequado",        campo: "saneamentoAdequado",valor: m.saneamentoAdequado },
        { label: "Receita própria em saúde",   campo: "receitaSaude",      valor: m.receitaSaude },
        { label: "Despesa líquida/habitante",  campo: "despesaHabitante",  valor: m.despesaHabitante },
        { label: "Analfabetismo",              campo: "analfabetismo",     valor: m.analfabetismo },
        { label: "Extrema pobreza",            campo: "extremaPobreza",    valor: m.extremaPobreza },
      ],
    },
    {
      titulo: "Mortalidade (2025)", icone: "",
      itens: [
        { label: "Óbitos totais",               campo: "obitosTotal",            valor: m.obitosTotal },
        { label: "Mortalidade por crônicas",    campo: "mortalidadeCronicas",    valor: m.mortalidadeCronicas },
        { label: "Causas externas",             campo: "mortalidadeCausasExternas", valor: m.mortalidadeCausasExternas },
        { label: "Mortalidade infantil/fetal",  campo: "mortalidadeInfantilFetal", valor: m.mortalidadeInfantilFetal },
        { label: "Mortes no trânsito",          campo: "mortesTransito",         valor: m.mortesTransito },
      ],
    },
    {
      titulo: "Violências (2025)", icone: "",
      itens: [
        { label: "Violência doméstica",           campo: "violenciaDomestica",   valor: m.violenciaDomestica },
        { label: "Violência interpessoal/autoprovocada", campo: "violenciaInterpessoal", valor: m.violenciaInterpessoal },
      ],
    },
    {
      titulo: "Doenças Crônicas", icone: "",
      itens: [
        { label: "Prevalência hipertensão",   campo: "taxaPrevalenciaHipertensao", valor: m.taxaPrevalenciaHipertensao },
        { label: "Prevalência diabetes",      campo: "taxaPrevalenciaDiabetes",    valor: m.taxaPrevalenciaDiabetes },
      ],
    },
    {
      titulo: "Doenças Negligenciadas", icone: "",
      itens: [
        { label: "Dengue (2025)",           campo: "dengue",          valor: m.dengue },
        { label: "Esquistossomose (2025)",  campo: "esquistossomose", valor: m.esquistossomose },
        { label: "Hanseníase",             campo: "hanseniase",      valor: m.hanseniase },
        { label: "Tuberculose",            campo: "tuberculose",     valor: m.tuberculose },
      ],
    },
    {
      titulo: "ISTs", icone: "",
      itens: [
        { label: "Sífilis adquirida (2024)",   campo: "sifilis",       valor: m.sifilis },
        { label: "Sífilis em gestante (2024)", campo: "sifiliGestante", valor: m.sifiliGestante },
      ],
    },
  ];

  // Contagem rápida de acima/abaixo favorável
  let favoraveis = 0, desfavoraveis = 0;
  grupos.forEach(g => g.itens.forEach(({ campo, valor }) => {
    const r = REG[campo];
    const aboveAvg = valor > r.avg;
    if ((aboveAvg && r.higherBetter) || (!aboveAvg && !r.higherBetter)) favoraveis++;
    else desfavoraveis++;
  }));
  const totalIndicadores = favoraveis + desfavoraveis;

  return (
    <div className="space-y-4">
      {/* Sumário */}
      <div className="bg-gradient-to-r from-green-700 to-teal-600 rounded-xl p-4 text-white flex items-center justify-between gap-4 shadow">
        <div>
          <p className="text-xs text-green-200 uppercase font-semibold tracking-wide">Posição na Regional</p>
          <p className="text-sm text-white/90 mt-1 leading-snug">
            <strong>{m.nome}</strong> está <strong className="text-green-200">{favoraveis}</strong> indicadores
            em situação favorável e <strong className="text-red-200">{desfavoraveis}</strong> desfavorável,
            comparado à média dos {n} municípios.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <div className="bg-green-600/60 rounded-lg px-3 py-2 text-center border border-green-400/40">
            <p className="text-2xl font-bold text-green-200">{favoraveis}</p>
            <p className="text-xs text-green-300">favoráveis</p>
          </div>
          <div className="bg-red-600/40 rounded-lg px-3 py-2 text-center border border-red-400/40">
            <p className="text-2xl font-bold text-red-200">{desfavoraveis}</p>
            <p className="text-xs text-red-300">desfavoráveis</p>
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div className="flex items-center gap-4 text-xs text-gray-500 px-1">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 inline-block" /> Favorável em relação à média</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Desfavorável em relação à média</span>
        <span className="flex items-center gap-1"><span className="w-8 h-1 bg-gray-300 inline-block" /><span className="w-1 h-3 bg-blue-500 inline-block -ml-0.5" /> Média regional</span>
      </div>

      {/* Grupos */}
      {grupos.map(grupo => (
        <div key={grupo.titulo} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            {grupo.titulo}
          </h3>
          <div className="space-y-3">
            {grupo.itens.map(({ label, campo, valor }) => {
              const r = REG[campo];
              const aboveAvg = valor > r.avg;
              const isGood = (aboveAvg && r.higherBetter) || (!aboveAvg && !r.higherBetter);
              const isEqual = Math.abs(valor - r.avg) < 0.001;

              // Posição na barra (0–100%)
              const range = r.max - r.min;
              const posVal  = range > 0 ? ((valor   - r.min) / range) * 100 : 50;
              const posAvg  = range > 0 ? ((r.avg   - r.min) / range) * 100 : 50;
              // ranking em sentido "melhor" (1 = melhor)
              const rankBetter = REG[campo].higherBetter
                ? rank(mm => (mm as any)[campo])
                : rank(mm => -(mm as any)[campo]);

              return (
                <div key={campo}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600 font-medium flex-1">{label}</span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-400">Média: {r.fmt(r.avg)}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                        isEqual ? "bg-gray-50 border-gray-200 text-gray-600" :
                        isGood  ? "bg-green-50 border-green-200 text-green-700" :
                                  "bg-red-50 border-red-200 text-red-700"
                      }`}>
                        {r.fmt(valor)}
                      </span>
                      <span className={`text-xs font-semibold ${
                        isEqual ? "text-gray-400" : isGood ? "text-green-600" : "text-red-500"
                      }`}>
                        {isEqual ? "=" : aboveAvg ? "–" : "+"}
                      </span>
                      <span className="text-xs text-gray-400 w-10 text-right">{rankBetter}º/{n}</span>
                    </div>
                  </div>

                  {/* Barra range */}
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-visible mx-1">
                    {/* Faixa colorida do mínimo ao município */}
                    <div
                      className={`absolute top-0 left-0 h-full rounded-full ${isGood ? "bg-green-200" : "bg-red-200"}`}
                      style={{ width: `${posVal}%` }}
                    />
                    {/* Marcador da média */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 bg-blue-500 z-10"
                      style={{ left: `${posAvg}%` }}
                      title={`Média: ${r.fmt(r.avg)}`}
                    />
                    {/* Marcador do município */}
                    <div
                      className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white shadow z-20 ${isGood ? "bg-green-600" : "bg-red-500"}`}
                      style={{ left: `calc(${posVal}% - 6px)` }}
                      title={`${m.nome}: ${r.fmt(valor)}`}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-gray-300 mt-0.5 px-1">
                    <span>{r.fmt(r.min)} (mín)</span>
                    <span>{r.fmt(r.max)} (máx)</span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-3">{FONTES_GRUPO[grupo.titulo]}</p>
        </div>
      ))}

      <p className="text-xs text-gray-400 text-center pb-1">
        Comparativo calculado em relação aos {n} municípios da 5ª Região de Saúde. Dados: 2024–2025.
      </p>
    </div>
  );
}

// ── ABA CULTURA ──────────────────────────────────────────────────────────────
function CulturaView({ m, cultura }: { m: Municipio; cultura: typeof culturaMunicipios[string] | undefined }) {
  if (!cultura) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center text-amber-700">
        <p className="text-lg"></p>
        <p className="font-medium mt-1">Conteúdo cultural não disponível para {m.nome}.</p>
      </div>
    );
  }

  const imgSrc = culturaImg(m.id);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden shadow-lg">
        <div className="relative h-52 bg-amber-100 overflow-hidden">
          <img src={imgSrc} alt={`Foto de ${m.nome}`} className="w-full h-full object-cover object-center"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-amber-200 text-xs font-semibold uppercase tracking-wide">Cultura e História</p>
            <h3 className="text-xl font-bold text-white">{m.nome}</h3>
            <p className="text-amber-100 text-sm font-medium italic">{cultura.subtitulo}</p>
          </div>
        </div>
        <div className="bg-amber-700 px-5 py-4">
          <p className="text-white/90 text-sm leading-relaxed">{cultura.resumo}</p>
        </div>
      </div>

      <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm">
        <h4 className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-3 flex items-center gap-2">
          <span></span> Destaques Culturais
        </h4>
        <div className="flex flex-wrap gap-2">
          {cultura.destaques.map((d, i) => (
            <span key={i} className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium px-3 py-1.5 rounded-full">{d}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span></span> Diversidade Territorial
          </h4>
          {m.comunidadesIndigenas && (
            <div className="mb-3 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
              <p className="text-xs text-green-700 font-semibold uppercase">Povo Indígena</p>
              <p className="text-sm font-bold text-green-900 mt-0.5">{m.comunidadesIndigenas}</p>
            </div>
          )}
          {m.nrComunidadesQuilombolas > 0 && (
            <div className="mb-3 bg-purple-50 border border-purple-200 rounded-lg px-3 py-2">
              <p className="text-xs text-purple-700 font-semibold uppercase">Comunidades Quilombolas</p>
              <p className="text-sm font-bold text-purple-900 mt-0.5">
                {m.nrComunidadesQuilombolas} comunidade{m.nrComunidadesQuilombolas > 1 ? "s" : ""} •{" "}
                {m.popQuilombolas.toLocaleString("pt-BR")} pessoas
              </p>
              {m.comunidadesCredenciadas && (
                <p className="text-xs text-purple-700 mt-1 leading-relaxed">{m.comunidadesCredenciadas}</p>
              )}
            </div>
          )}
          <div className="space-y-1">
            {[
              { label: "Pop. Parda",    val: m.popParda,    cor: "text-amber-700" },
              { label: "Pop. Branca",   val: m.popBranca,   cor: "text-blue-700" },
              { label: "Pop. Preta",    val: m.popPreta,    cor: "text-gray-700" },
              { label: "Pop. Indígena", val: m.popIndigena, cor: "text-green-700", hide: m.popIndigena === 0 },
            ].filter(x => !x.hide).map(x => (
              <div key={x.label} className="flex justify-between text-xs">
                <span className="text-gray-500">{x.label}</span>
                <span className={`font-medium ${x.cor}`}>{((x.val / m.populacaoTotal) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span></span> Contexto Regional
          </h4>
          <div className="space-y-2">
            {[
              { label: "Atividade econômica principal", val: m.atividadeEconomica, cor: "text-blue-700" },
              { label: "Zona rural", val: `${m.pctPopRural}% da população`, cor: "text-gray-700" },
              { label: "Zona urbana", val: `${m.pctPopUrbana}% da população`, cor: "text-gray-700" },
              { label: "IDH municipal", val: m.idh.toFixed(3), cor: "text-gray-700" },
              { label: "PIB per capita", val: `R$ ${m.pibPerCapita.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`, cor: "text-gray-700" },
            ].map(x => (
              <div key={x.label} className="flex justify-between items-center py-1 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-500">{x.label}</span>
                <span className={`text-xs font-semibold ${x.cor}`}>{x.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center">
        Fonte: Cards Culturais da 5ª Região de Saúde — Secretaria Estadual de Saúde de Pernambuco.
      </p>
    </div>
  );
}

// ── COMPONENTES AUXILIARES ───────────────────────────────────────────────────
function IDHBadge({ idh }: { idh: number }) {
  const cor = idh >= 0.65 ? "bg-green-100 text-green-800" : idh >= 0.55 ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800";
  const label = idh >= 0.65 ? "IDH Médio Alto" : idh >= 0.55 ? "IDH Médio" : "IDH Baixo";
  return (
    <div className={`${cor} rounded-lg px-3 py-1.5 text-center flex-shrink-0`}>
      <p className="text-xl font-bold">{idh.toFixed(3)}</p>
      <p className="text-xs font-medium">{label}</p>
    </div>
  );
}

function MiniStat({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="bg-white/15 rounded-lg px-2 py-1.5">
      <p className="text-xs text-blue-200">{label}</p>
      <p className="text-sm font-bold text-white">{valor}</p>
    </div>
  );
}

function Secao({ titulo, icone, children, fonte }: { titulo: string; icone: string; children: React.ReactNode; fonte: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
        {titulo}
      </h3>
      {children}
      <p className="text-xs text-gray-400 mt-3">{fonte}</p>
    </div>
  );
}

function Linha({ label, valor, destaque }: { label: string; valor: string; destaque?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
      <span className="text-xs text-gray-500">{label}</span>
      <span className={`text-xs font-bold ${destaque ? "text-blue-700" : "text-gray-700"}`}>{valor}</span>
    </div>
  );
}

function RacaBar({ label, valor, total, cor }: { label: string; valor: number; total: number; cor: string }) {
  const pct = total > 0 ? ((valor / total) * 100).toFixed(1) : "0.0";
  const width = total > 0 ? (valor / total) * 100 : 0;
  return (
    <div className="mb-1.5">
      <div className="flex justify-between mb-0.5">
        <span className="text-xs text-gray-600">{label}</span>
        <span className="text-xs font-semibold text-gray-700">{pct}% ({valor.toLocaleString("pt-BR")})</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full ${cor} rounded-full`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function StatBox({ label, valor, cor }: { label: string; valor: number; cor: string }) {
  const cores: Record<string, string> = {
    gray:   "bg-gray-50 border-gray-200 text-gray-700",
    red:    "bg-red-50 border-red-200 text-red-700",
    orange: "bg-orange-50 border-orange-200 text-orange-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-700",
    pink:   "bg-pink-50 border-pink-200 text-pink-700",
    blue:   "bg-blue-50 border-blue-200 text-blue-700",
  };
  return (
    <div className={`${cores[cor]} border rounded-lg p-2 text-center`}>
      <p className="text-xl font-bold">{valor}</p>
      <p className="text-xs leading-tight mt-0.5">{label}</p>
    </div>
  );
}

function AgravoCard({ nome, valor, cor }: { nome: string; valor: number; cor: string }) {
  const cores: Record<string, string> = {
    orange: "bg-orange-50 border-orange-200 text-orange-700",
    red:    "bg-red-50 border-red-200 text-red-700",
    blue:   "bg-blue-50 border-blue-200 text-blue-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    pink:   "bg-pink-50 border-pink-200 text-pink-700",
    teal:   "bg-teal-50 border-teal-200 text-teal-700",
    indigo: "bg-indigo-50 border-indigo-200 text-indigo-700",
    gray:   "bg-gray-50 border-gray-200 text-gray-700",
  };
  return (
    <div className={`${cores[cor]} border rounded-xl p-3 text-center`}>
      <p className="text-2xl font-bold">{valor}</p>
      <p className="text-xs mt-1 leading-tight">{nome}</p>
    </div>
  );
}

function CronicoCard({ nome, casos, taxa, cor }: { nome: string; casos: number; taxa: number | null; cor: string }) {
  const cores: Record<string, string> = {
    red:    "bg-red-50 border-red-200 text-red-700",
    blue:   "bg-blue-50 border-blue-200 text-blue-700",
    orange: "bg-orange-50 border-orange-200 text-orange-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
  };
  return (
    <div className={`${cores[cor]} border rounded-xl p-3 text-center`}>
      <p className="text-2xl font-bold">{casos.toLocaleString("pt-BR")}</p>
      {taxa !== null && <p className="text-sm font-semibold mt-0.5">{taxa.toFixed(1)}%</p>}
      <p className="text-xs mt-1 leading-tight">{nome}</p>
      {taxa !== null && <p className="text-xs opacity-70">prevalência</p>}
    </div>
  );
}
