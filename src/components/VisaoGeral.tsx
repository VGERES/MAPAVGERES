import ProducoesResidentes from "./ProducoesResidentes";
import ibge from "../data/ibge.json";
import PainelDocumentosGestao from "./PainelDocumentosGestao";
import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer,
} from "recharts";
import { municipiosVGeres } from "../data/municipios";
import type { Municipio } from "../data/municipios";

export default function VisaoGeral({ onSelecionarMunicipio }: { onSelecionarMunicipio: (id: string) => void }) {
  const n = municipiosVGeres.length;

  // População
  const totalPop       = municipiosVGeres.reduce((s, m) => s + m.populacaoTotal, 0);
  const totalPopUrbana = municipiosVGeres.reduce((s, m) => s + m.popUrbana, 0);
  const totalPopRural  = municipiosVGeres.reduce((s, m) => s + m.popRural, 0);
  const pctUrbana      = ((totalPopUrbana / totalPop) * 100).toFixed(1);
  const pctRural       = ((totalPopRural / totalPop) * 100).toFixed(1);

  // Raça / cor
  const totalBranca   = municipiosVGeres.reduce((s, m) => s + m.popBranca, 0);
  const totalPreta    = municipiosVGeres.reduce((s, m) => s + m.popPreta, 0);
  const totalAmarela  = municipiosVGeres.reduce((s, m) => s + m.popAmarela, 0);
  const totalParda    = municipiosVGeres.reduce((s, m) => s + m.popParda, 0);
  const totalIndigena = municipiosVGeres.reduce((s, m) => s + m.popIndigena, 0);

  // Quilombolas
  const totalComQuilombolas = municipiosVGeres.reduce((s, m) => s + m.nrComunidadesQuilombolas, 0);
  const totalPopQuilombolas = municipiosVGeres.reduce((s, m) => s + m.popQuilombolas, 0);

  // Médias socioeconômicas
  const mediaIDH        = (municipiosVGeres.reduce((s, m) => s + m.idh, 0) / n).toFixed(3);
  const mediaPIB        = (municipiosVGeres.reduce((s, m) => s + m.pibPerCapita, 0) / n).toFixed(0);
  const mediaAnalfab    = (municipiosVGeres.reduce((s, m) => s + m.analfabetismo, 0) / n).toFixed(1);
  const mediaPobreza    = (municipiosVGeres.reduce((s, m) => s + m.extremaPobreza, 0) / n).toFixed(1);
  const mediaSaneamento = (municipiosVGeres.reduce((s, m) => s + m.saneamentoAdequado, 0) / n).toFixed(1);
  const mediaReceitaSaude = (municipiosVGeres.reduce((s, m) => s + m.receitaSaude, 0) / n).toFixed(1);
  const mediaDespHab    = (municipiosVGeres.reduce((s, m) => s + m.despesaHabitante, 0) / n).toFixed(0);

  // Mortalidade
  const totalObitos          = municipiosVGeres.reduce((s, m) => s + m.obitosTotal, 0);
  const totalMortCronicas    = municipiosVGeres.reduce((s, m) => s + m.mortalidadeCronicas, 0);
  const totalMortExternas    = municipiosVGeres.reduce((s, m) => s + m.mortalidadeCausasExternas, 0);
  const totalObitosMaternos  = municipiosVGeres.reduce((s, m) => s + m.obitosMaternosDec, 0);
  const totalMulheresFerteis = municipiosVGeres.reduce((s, m) => s + m.obitosMulheresFerteis, 0);
  const totalMortInfantil    = municipiosVGeres.reduce((s, m) => s + m.mortalidadeInfantilFetal, 0);
  const totalMortTransito    = municipiosVGeres.reduce((s, m) => s + m.mortesTransito, 0);

  // Violências
  const totalViolDom      = municipiosVGeres.reduce((s, m) => s + m.violenciaDomestica, 0);
  const totalViolLGBT     = municipiosVGeres.reduce((s, m) => s + m.violenciaLGBT, 0);
  const totalViolInterp   = municipiosVGeres.reduce((s, m) => s + m.violenciaInterpessoal, 0);
  const totalAcidTrab     = municipiosVGeres.reduce((s, m) => s + m.acidenTrabalho, 0);
  const totalAcidTrabBio  = municipiosVGeres.reduce((s, m) => s + m.acidenTrabalhoBio, 0);

  // Agravos infecciosos
  const totalDengue        = municipiosVGeres.reduce((s, m) => s + m.dengue, 0);
  const totalSaramp        = municipiosVGeres.reduce((s, m) => s + m.sarampRubeola, 0);
  const totalEsquisto      = municipiosVGeres.reduce((s, m) => s + m.esquistossomose, 0);
  const totalSifilis       = municipiosVGeres.reduce((s, m) => s + m.sifilis, 0);
  const totalSifilisGest   = municipiosVGeres.reduce((s, m) => s + m.sifiliGestante, 0);
  const totalHanseniase    = municipiosVGeres.reduce((s, m) => s + m.hanseniase, 0);
  const totalTuberculose   = municipiosVGeres.reduce((s, m) => s + m.tuberculose, 0);

  // Doenças crônicas
  const totalHipertensao    = municipiosVGeres.reduce((s, m) => s + m.hipertensao, 0);
  const totalDiabetes       = municipiosVGeres.reduce((s, m) => s + m.diabetes, 0);
  const prevHipertensao     = ((totalHipertensao / totalPop) * 100).toFixed(1);
  const prevDiabetes        = ((totalDiabetes / totalPop) * 100).toFixed(1);
  const mediaPrevalHipert   = (municipiosVGeres.reduce((s, m) => s + m.taxaPrevalenciaHipertensao, 0) / n).toFixed(1);
  const mediaPrevalDiab     = (municipiosVGeres.reduce((s, m) => s + m.taxaPrevalenciaDiabetes, 0) / n).toFixed(1);

  // Rankings
  const rankIDH         = [...municipiosVGeres].sort((a, b) => b.idh - a.idh);
  const rankPop         = [...municipiosVGeres].sort((a, b) => b.populacaoTotal - a.populacaoTotal);
  const rankMortInfantil = [...municipiosVGeres].sort((a, b) => b.mortalidadeInfantilFetal - a.mortalidadeInfantilFetal);
  const rankPobreza     = [...municipiosVGeres].sort((a, b) => b.extremaPobreza - a.extremaPobreza);
  const rankQuilombolas = [...municipiosVGeres].filter(m => m.nrComunidadesQuilombolas > 0).sort((a, b) => b.nrComunidadesQuilombolas - a.nrComunidadesQuilombolas);
  const rankHipertensao = [...municipiosVGeres].sort((a, b) => b.taxaPrevalenciaHipertensao - a.taxaPrevalenciaHipertensao);
  const rankDiabetes    = [...municipiosVGeres].sort((a, b) => b.taxaPrevalenciaDiabetes - a.taxaPrevalenciaDiabetes);

  return (
    <div className="space-y-5">
      {/* Cabeçalho */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h2 className="text-xl font-bold">5ª Região de Saúde de Pernambuco</h2>
            <p className="text-blue-200 text-xs mt-0.5">5ª Região de Saúde de Pernambuco • Sede: Garanhuns</p>
          </div>
          <div className="bg-white/20 rounded-xl px-4 py-2 text-center flex-shrink-0">
            <p className="text-3xl font-bold">{n}</p>
            <p className="text-xs text-blue-200">Municípios</p>
          </div>
        </div>
        <p className="text-blue-100 text-sm leading-relaxed mt-2">
          A 5ª Região de Saúde de Pernambuco abrange municípios do Agreste Meridional e parte do Sertão pernambucano,
          com Garanhuns como polo regional e referência para serviços de saúde da região. Dados: 2024–2025.
        </p>
      </div>

      <Retratil titulo="Documentos de gestão (DigiSUS)"><PainelDocumentosGestao onSelecionarMunicipio={onSelecionarMunicipio} /></Retratil>

      {/* ── POPULAÇÃO ── */}
      <Retratil titulo="Produções dos residentes"><ProducoesResidentes municipioId="todos" municipioNome="V GERES" /></Retratil>
      <SecaoTitulo icone="" titulo="População" fonte="Fonte: IBGE, Censo 2022. Dados quilombolas e de comunidades indígenas conforme o diagnóstico. Compilado no Diagnóstico Situacional (ESPPE, 2026)." />

      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { icone: "", label: "Total",      val: totalPop,            pct: "100%",                                                   cor: "bg-blue-50 border-blue-200 text-blue-800" },
            { icone: "", label: "Urbana",     val: totalPopUrbana,      pct: `${pctUrbana}%`,                                          cor: "bg-blue-50 border-blue-200 text-blue-800" },
            { icone: "", label: "Rural",      val: totalPopRural,       pct: `${pctRural}%`,                                           cor: "bg-green-50 border-green-200 text-green-800" },
            { icone: "", label: "Quilombola", val: totalPopQuilombolas, pct: `${((totalPopQuilombolas / totalPop) * 100).toFixed(1)}%`, cor: "bg-purple-50 border-purple-200 text-purple-800" },
            { icone: "", label: "Indígena",   val: totalIndigena,       pct: `${((totalIndigena / totalPop) * 100).toFixed(1)}%`,       cor: "bg-green-50 border-green-200 text-green-800" },
          ].map(r => (
            <div key={r.label} className={`${r.cor} border rounded-xl p-3 text-center`}>
              <p className="text-xl font-bold">{r.val.toLocaleString("pt-BR")}</p>
              <p className="text-xs font-medium mt-0.5">{r.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{r.pct}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Raça / cor */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <span></span> Distribuição por Raça / Cor
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Branca",   val: totalBranca,   pct: ((totalBranca / totalPop)*100).toFixed(1),   cor: "bg-yellow-50 border-yellow-200 text-yellow-800" },
            { label: "Preta",    val: totalPreta,    pct: ((totalPreta  / totalPop)*100).toFixed(1),   cor: "bg-gray-50 border-gray-300 text-gray-800" },
            { label: "Amarela",  val: totalAmarela,  pct: ((totalAmarela/totalPop)*100).toFixed(1),    cor: "bg-amber-50 border-amber-200 text-amber-800" },
            { label: "Parda",    val: totalParda,    pct: ((totalParda  / totalPop)*100).toFixed(1),   cor: "bg-orange-50 border-orange-200 text-orange-800" },
            { label: "Indígena", val: totalIndigena, pct: ((totalIndigena/totalPop)*100).toFixed(1),   cor: "bg-green-50 border-green-200 text-green-800" },
          ].map(r => (
            <div key={r.label} className={`${r.cor} border rounded-xl p-3 text-center`}>
              <p className="text-lg font-bold">{r.val.toLocaleString("pt-BR")}</p>
              <p className="text-xs font-medium mt-0.5">{r.label}</p>
              <p className="text-xs text-gray-500">{r.pct}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Comunidades quilombolas + indígenas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Quilombolas */}
        <div className="bg-white border border-purple-200 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-bold text-purple-800 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span></span> Comunidades Quilombolas
          </h3>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 text-center">
              <p className="text-xl font-bold text-purple-800">{totalComQuilombolas}</p>
              <p className="text-xs text-purple-600 mt-0.5">Comunidades</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 text-center">
              <p className="text-xl font-bold text-purple-800">{totalPopQuilombolas.toLocaleString("pt-BR")}</p>
              <p className="text-xs text-purple-600 mt-0.5">Pessoas</p>
            </div>
          </div>
          <div className="space-y-1">
            {rankQuilombolas.map((m, i) => (
              <button key={m.id} onClick={() => onSelecionarMunicipio(m.id)}
                className="w-full flex items-center gap-2 text-left hover:bg-purple-50 rounded px-1 py-0.5 transition-colors">
                <span className="text-xs text-gray-400 w-4 shrink-0">{i+1}º</span>
                <span className="text-xs font-medium text-blue-700 hover:underline flex-1">{m.nome}</span>
                <span className="text-xs font-bold text-purple-700">{m.nrComunidadesQuilombolas} com.</span>
                <span className="text-xs text-gray-400">{m.popQuilombolas.toLocaleString("pt-BR")} hab.</span>
              </button>
            ))}
          </div>
        </div>

        {/* Indígenas */}
        <div className="bg-white border border-green-200 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-bold text-green-800 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span></span> Comunidades Indígenas
          </h3>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-green-50 border border-green-200 rounded-lg p-2 text-center">
              <p className="text-xl font-bold text-green-800">
                {municipiosVGeres.filter(m => m.comunidadesIndigenas !== "").length}
              </p>
              <p className="text-xs text-green-600 mt-0.5">Municípios c/ comunidades</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-2 text-center">
              <p className="text-xl font-bold text-green-800">{totalIndigena.toLocaleString("pt-BR")}</p>
              <p className="text-xs text-green-600 mt-0.5">Pop. autodeclarada indígena</p>
            </div>
          </div>
          {/* Municípios com comunidades nomeadas */}
          {municipiosVGeres.filter(m => m.comunidadesIndigenas !== "").map(m => (
            <div key={m.id} className="bg-green-50 border border-green-100 rounded-lg px-3 py-2 mb-2">
              <button onClick={() => onSelecionarMunicipio(m.id)}
                className="text-xs font-bold text-blue-700 hover:underline">{m.nome}</button>
              <p className="text-xs text-green-800 mt-0.5">{m.comunidadesIndigenas}</p>
              <p className="text-xs text-gray-500">{m.popIndigena.toLocaleString("pt-BR")} pessoas autodeclaradas indígenas</p>
            </div>
          ))}
          {/* Ranking por pop. indígena */}
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-3 mb-1">Ranking — pop. indígena</p>
          <div className="space-y-1">
            {[...municipiosVGeres].sort((a, b) => b.popIndigena - a.popIndigena).slice(0, 5).map((m, i) => (
              <button key={m.id} onClick={() => onSelecionarMunicipio(m.id)}
                className="w-full flex items-center gap-2 text-left hover:bg-green-50 rounded px-1 py-0.5 transition-colors">
                <span className="text-xs text-gray-400 w-4 shrink-0">{i+1}º</span>
                <span className="text-xs font-medium text-blue-700 hover:underline flex-1">{m.nome}</span>
                <span className="text-xs font-bold text-green-700">{m.popIndigena.toLocaleString("pt-BR")} hab.</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* ── SOCIOECONÔMICO ── */}
      <SecaoTitulo icone="" titulo="Indicadores Socioeconômicos — Médias Regionais" fonte="Fonte: indicada em cada quadro. Compilado no Diagnóstico Situacional (ESPPE, 2026)." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MediaCard titulo="IDH Médio" fonte={"PNUD/IPEA/FJP, Censo 2010"} valor={mediaIDH} sub="Índice de 0 a 1" cor="blue" />
        <MediaCard titulo="PIB per capita médio" fonte={`IBGE, PIB dos Municípios${ibge.ano ? " " + ibge.ano : ""}`} valor={`R$ ${Number(mediaPIB).toLocaleString("pt-BR")}`} sub="Média regional" cor="green" />
        <MediaCard titulo="Saneamento Adequado" fonte={"BDE, Condepe/Fidem, 2025"} valor={`${mediaSaneamento}%`} sub="Média dos municípios" cor="blue" />
        <MediaCard titulo="Receita em Saúde" fonte={"SIOPS"} valor={`${mediaReceitaSaude}%`} sub="% da receita municipal" cor="green" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <MediaCard titulo="Analfabetismo Médio" fonte={"IBGE, Censo 2022"} valor={`${mediaAnalfab}%`} sub="% da população" cor="orange" />
        <MediaCard titulo="Extrema Pobreza Média" fonte={"BDE, Condepe/Fidem, 2025"} valor={`${mediaPobreza}%`} sub="% da população" cor="red" />
        <MediaCard titulo="Despesa por Habitante" fonte={"SIOPS"} valor={`R$ ${Number(mediaDespHab).toLocaleString("pt-BR")}`} sub="Média dos municípios" cor="green" />
      </div>

      {/* ── MORTALIDADE ── */}
      <SecaoTitulo icone="" titulo="Mortalidade (2025)" fonte="Fonte: SIM, via TabNet/DATASUS (2025). Compilado no Diagnóstico Situacional (ESPPE, 2026)." />

      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          <TotalCard label="Óbitos Totais"       val={totalObitos}          cor="text-gray-700" bg="bg-gray-50 border-gray-200" />
          <TotalCard label="Doenças Crônicas"    val={totalMortCronicas}    cor="text-rose-700" bg="bg-rose-50 border-rose-200" />
          <TotalCard label="Causas Externas"     val={totalMortExternas}    cor="text-orange-700" bg="bg-orange-50 border-orange-200" />
          <TotalCard label="Mortalidade Infantil/Fetal" val={totalMortInfantil} cor="text-red-700" bg="bg-red-50 border-red-200" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <TotalCard label="Óbitos Maternos (Declarados)" val={totalObitosMaternos}  cor="text-pink-700"   bg="bg-pink-50 border-pink-200" />
          <TotalCard label="Óbitos Mulheres em Idade Fértil" val={totalMulheresFerteis} cor="text-purple-700" bg="bg-purple-50 border-purple-200" />
          <TotalCard label="Mortes no Trânsito"  val={totalMortTransito}    cor="text-yellow-700" bg="bg-yellow-50 border-yellow-200" />
        </div>
      </div>

      {/* ── DOENÇAS CRÔNICAS ── */}
      <SecaoTitulo icone="" titulo="Doenças Crônicas" fonte="Fonte: Diagnóstico Situacional." />

      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Hipertensão */}
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-rose-600 uppercase font-semibold tracking-wide">Hipertensão Arterial</p>
                <p className="text-2xl font-bold text-rose-700 mt-0.5">{totalHipertensao.toLocaleString("pt-BR")}</p>
                <p className="text-xs text-gray-500">casos acompanhados na APS</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase font-medium">Prevalência regional</p>
                <p className="text-3xl font-bold text-rose-600">{prevHipertensao}%</p>
                <p className="text-xs text-gray-400">da população total</p>
              </div>
            </div>
            <div className="border-t border-rose-200 pt-3 mb-2">
              <p className="text-xs text-gray-500 mb-2 font-medium">Maiores prevalências por município (%)</p>
              <div className="space-y-1.5">
                {rankHipertensao.slice(0, 5).map((m, i) => (
                  <div key={m.id} className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-4">{i + 1}º</span>
                    <button onClick={() => onSelecionarMunicipio(m.id)} className="text-xs text-blue-700 font-medium hover:underline flex-1 text-left">{m.nome}</button>
                    <span className="text-xs font-bold text-rose-600">{m.taxaPrevalenciaHipertensao.toFixed(1)}%</span>
                    <span className="text-xs text-gray-400">({m.hipertensao.toLocaleString("pt-BR")} casos)</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-400">Média das prevalências municipais: <strong>{mediaPrevalHipert}%</strong></p>
          </div>

          {/* Diabetes */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-amber-600 uppercase font-semibold tracking-wide">Diabetes Mellitus</p>
                <p className="text-2xl font-bold text-amber-700 mt-0.5">{totalDiabetes.toLocaleString("pt-BR")}</p>
                <p className="text-xs text-gray-500">casos acompanhados na APS</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase font-medium">Prevalência regional</p>
                <p className="text-3xl font-bold text-amber-600">{prevDiabetes}%</p>
                <p className="text-xs text-gray-400">da população total</p>
              </div>
            </div>
            <div className="border-t border-amber-200 pt-3 mb-2">
              <p className="text-xs text-gray-500 mb-2 font-medium">Maiores prevalências por município (%)</p>
              <div className="space-y-1.5">
                {rankDiabetes.slice(0, 5).map((m, i) => (
                  <div key={m.id} className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-4">{i + 1}º</span>
                    <button onClick={() => onSelecionarMunicipio(m.id)} className="text-xs text-blue-700 font-medium hover:underline flex-1 text-left">{m.nome}</button>
                    <span className="text-xs font-bold text-amber-600">{m.taxaPrevalenciaDiabetes.toFixed(1)}%</span>
                    <span className="text-xs text-gray-400">({m.diabetes.toLocaleString("pt-BR")} casos)</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-400">Média das prevalências municipais: <strong>{mediaPrevalDiab}%</strong></p>
          </div>
        </div>
      </div>

      {/* ── VIOLÊNCIAS ── */}
      <SecaoTitulo icone="" titulo="Violências e Acidentes (2025)" fonte="Fonte: SINAN, via TabNet/DATASUS (2025). Compilado no Diagnóstico Situacional (ESPPE, 2026)." />

      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
          <TotalCard label="Violência Doméstica"         val={totalViolDom}     cor="text-red-700"    bg="bg-red-50 border-red-200" />
          <TotalCard label="Violência Interpessoal/Autoprovocada" val={totalViolInterp}  cor="text-red-700"    bg="bg-red-50 border-red-200" />
          <TotalCard label="Violência LGBTQIAPN+"        val={totalViolLGBT}    cor="text-purple-700" bg="bg-purple-50 border-purple-200" />
          <TotalCard label="Acidente de Trabalho"        val={totalAcidTrab}    cor="text-orange-700" bg="bg-orange-50 border-orange-200" />
          <TotalCard label="Acidente de Trabalho Biológico" val={totalAcidTrabBio} cor="text-yellow-700" bg="bg-yellow-50 border-yellow-200" />
        </div>
        {/* rankings violência */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MiniRank titulo="Violência Doméstica" icone="" municipios={[...municipiosVGeres].sort((a,b)=>b.violenciaDomestica-a.violenciaDomestica).slice(0,5)} campo={(m)=>m.violenciaDomestica} corTexto="text-red-600" onClick={onSelecionarMunicipio} />
          <MiniRank titulo="Violência Interpessoal/Autoprovocada" icone="" municipios={[...municipiosVGeres].sort((a,b)=>b.violenciaInterpessoal-a.violenciaInterpessoal).slice(0,5)} campo={(m)=>m.violenciaInterpessoal} corTexto="text-red-600" onClick={onSelecionarMunicipio} />
        </div>
      </div>

      {/* ── DOENÇAS NEGLIGENCIADAS ── */}
      <SecaoTitulo icone="" titulo="Doenças Negligenciadas e ISTs" fonte="Fonte: SINAN, via TabNet/DATASUS (2025; sífilis, 2024). Compilado no Diagnóstico Situacional (ESPPE, 2026)." />

      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-4">
        {/* Doenças negligenciadas */}
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Doenças Negligenciadas</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-3">
            <TotalCard label="Dengue (2025)"             val={totalDengue}      cor="text-orange-700" bg="bg-orange-50 border-orange-200" sub="casos notificados" />
            <TotalCard label="Esquistossomose (2025)"    val={totalEsquisto}    cor="text-teal-700"   bg="bg-teal-50 border-teal-200" />
            <TotalCard label="Hanseníase"                val={totalHanseniase}  cor="text-indigo-700" bg="bg-indigo-50 border-indigo-200" />
            <TotalCard label="Tuberculose"               val={totalTuberculose} cor="text-gray-700"   bg="bg-gray-50 border-gray-200" />
            <TotalCard label="Sarampo / Rubéola (2025)"  val={totalSaramp}      cor="text-red-700"    bg="bg-red-50 border-red-200" />
          </div>
        </div>
        {/* ISTs */}
        <div className="border-t border-gray-100 pt-3">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">ISTs — Infecções Sexualmente Transmissíveis</p>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <TotalCard label="Sífilis Adquirida (2024)"   val={totalSifilis}     cor="text-blue-700"   bg="bg-blue-50 border-blue-200" />
            <TotalCard label="Sífilis em Gestante (2024)" val={totalSifilisGest} cor="text-pink-700"   bg="bg-pink-50 border-pink-200" />
          </div>
        </div>
        {/* rankings */}
        <div className="border-t border-gray-100 pt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          <MiniRank titulo="Dengue (2025)" icone="" municipios={[...municipiosVGeres].sort((a,b)=>b.dengue-a.dengue).slice(0,5)} campo={(m)=>m.dengue} corTexto="text-orange-600" onClick={onSelecionarMunicipio} />
          <MiniRank titulo="Esquistossomose (2025)" icone="" municipios={[...municipiosVGeres].sort((a,b)=>b.esquistossomose-a.esquistossomose).slice(0,5)} campo={(m)=>m.esquistossomose} corTexto="text-teal-600" onClick={onSelecionarMunicipio} />
        </div>
      </div>

      {/* ── COMPARATIVO REGIONAL ── */}
      <SecaoTitulo icone="" titulo="Comparativo Regional — Todos os Municípios" fonte="Fonte: IBGE (população, PIB, analfabetismo); PNUD/IPEA/FJP (IDH); SIOPS (receita e despesa); BDE/Condepe-Fidem (saneamento e pobreza); SIM e SINAN (mortalidade e agravos). Compilado no Diagnóstico Situacional (ESPPE, 2026)." />

      <ComparativoRegional onSelecionarMunicipio={onSelecionarMunicipio} />

      {/* Lista de todos os municípios */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Todos os Municípios</h3>
        <p className="text-xs text-gray-400 mb-3">Fonte: IDH, PNUD/IPEA/FJP (Censo 2010); população, IBGE (Censo 2022).</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {[...municipiosVGeres].sort((a,b)=>a.nome.localeCompare(b.nome)).map((m) => (
            <button key={m.id} onClick={()=>onSelecionarMunicipio(m.id)}
              className="text-left px-3 py-2 rounded-lg border border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm text-gray-700 hover:text-blue-700 font-medium">
              {m.nome}
              <span className="block text-xs text-gray-400 font-normal">IDH {m.idh.toFixed(3)} • Pop {m.populacaoTotal.toLocaleString("pt-BR")}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Componentes auxiliares ──────────────────────────────────────────

function Retratil({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <details className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <summary className="cursor-pointer select-none px-5 py-4 text-sm font-bold text-gray-700 uppercase tracking-wide">
        {titulo} <span className="text-xs font-normal normal-case text-blue-700">(clique para abrir ou fechar)</span>
      </summary>
      <div className="px-3 pb-3">{children}</div>
    </details>
  );
}

function SecaoTitulo({ titulo, fonte }: { icone: string; titulo: string; fonte: string }) {
  return (
    <div className="pt-1">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider">{titulo}</h2>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      <p className="text-xs text-gray-400 mt-1">{fonte}</p>
    </div>
  );
}

function TotalCard({ label, val, cor, bg, sub }: { label: string; val: number; cor: string; bg: string; sub?: string }) {
  return (
    <div className={`${bg} border rounded-xl p-3 text-center`}>
      <p className={`text-2xl font-bold ${cor}`}>{val.toLocaleString("pt-BR")}</p>
      <p className="text-xs text-gray-600 font-medium mt-0.5 leading-tight">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}

function MiniRank({ titulo, icone, municipios, campo, corTexto, onClick }: {
  titulo: string; icone: string; municipios: any[]; campo: (m: any) => number; corTexto: string; onClick: (id: string) => void;
}) {
  return (
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1">{titulo}</p>
      <div className="space-y-1.5">
        {municipios.map((m, i) => (
          <div key={m.id} className="flex items-center gap-2">
            <span className="text-xs text-gray-400 w-4">{i+1}º</span>
            <button onClick={() => onClick(m.id)} className="text-xs text-blue-700 font-medium hover:underline flex-1 text-left">{m.nome}</button>
            <span className={`text-xs font-bold ${corTexto}`}>{campo(m).toLocaleString("pt-BR")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardResumo({ icone, titulo, valor, cor }: { icone: string; titulo: string; valor: string; cor: string }) {
  const cores: Record<string, string> = {
    azul:    "bg-blue-50 border-blue-200 text-blue-800",
    verde:   "bg-green-50 border-green-200 text-green-800",
    cinza:   "bg-gray-50 border-gray-200 text-gray-700",
    roxo:    "bg-purple-50 border-purple-200 text-purple-800",
    laranja: "bg-orange-50 border-orange-200 text-orange-800",
  };
  return (
    <div className={`${cores[cor]} border rounded-xl p-3 text-center shadow-sm`}>
      <p className="text-xl font-bold">{valor}</p>
      <p className="text-xs text-gray-500 mt-0.5 leading-tight">{titulo}</p>
    </div>
  );
}

function MediaCard({ titulo, valor, sub, cor, fonte }: { titulo: string; valor: string; sub: string; cor: string; fonte: string }) {
  const cores: Record<string, string> = {
    blue:   "bg-blue-50 border-blue-200 text-blue-800",
    green:  "bg-green-50 border-green-200 text-green-800",
    orange: "bg-orange-50 border-orange-200 text-orange-800",
    red:    "bg-red-50 border-red-200 text-red-800",
  };
  return (
    <div className={`${cores[cor]} border rounded-xl p-3 shadow-sm`}>
      <p className="text-xs text-gray-500 uppercase font-medium">{titulo}</p>
      <p className="text-2xl font-bold mt-0.5">{valor}</p>
      <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
      <p className="text-gray-400 mt-1" style={{ fontSize: 10 }}>Fonte: {fonte}</p>
    </div>
  );
}

// ── Comparativo Regional Interativo ─────────────────────────────────

type RankOpcao = {
  value: keyof Municipio;
  label: string;
  grupo: string;
  higherBetter: boolean;
  fmt: (v: number) => string;
};

const RANK_OPCOES: RankOpcao[] = [
  // Socioeconômico
  { value: "idh",                      label: "IDH",                           grupo: "Socioeconômico",          higherBetter: true,  fmt: v => v.toFixed(3) },
  { value: "pibPerCapita",             label: "PIB per capita (R$)",           grupo: "Socioeconômico",          higherBetter: true,  fmt: v => `R$ ${v.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}` },
  { value: "saneamentoAdequado",       label: "Saneamento Adequado (%)",       grupo: "Socioeconômico",          higherBetter: true,  fmt: v => `${v.toFixed(1)}%` },
  { value: "receitaSaude",             label: "Receita em Saúde (%)",          grupo: "Socioeconômico",          higherBetter: true,  fmt: v => `${v.toFixed(2)}%` },
  { value: "despesaHabitante",         label: "Despesa por Habitante (R$)",    grupo: "Socioeconômico",          higherBetter: true,  fmt: v => `R$ ${v.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}` },
  { value: "extremaPobreza",           label: "Extrema Pobreza (%)",           grupo: "Socioeconômico",          higherBetter: false, fmt: v => `${v.toFixed(1)}%` },
  { value: "analfabetismo",            label: "Analfabetismo (%)",             grupo: "Socioeconômico",          higherBetter: false, fmt: v => `${v.toFixed(1)}%` },
  // População
  { value: "populacaoTotal",           label: "População Total",               grupo: "População",               higherBetter: true,  fmt: v => v.toLocaleString("pt-BR") },
  { value: "pctPopUrbana",             label: "Pop. Urbana (%)",               grupo: "População",               higherBetter: true,  fmt: v => `${v.toFixed(0)}%` },
  { value: "popQuilombolas",           label: "Pop. Quilombola",               grupo: "População",               higherBetter: true,  fmt: v => v.toLocaleString("pt-BR") },
  { value: "popIndigena",              label: "Pop. Indígena",                 grupo: "População",               higherBetter: true,  fmt: v => v.toLocaleString("pt-BR") },
  // Mortalidade
  { value: "obitosTotal",              label: "Óbitos Totais",                 grupo: "Mortalidade",             higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "mortalidadeInfantilFetal", label: "Mortalidade Infantil/Fetal",    grupo: "Mortalidade",             higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "mortalidadeCronicas",      label: "Óbitos por Crônicas",           grupo: "Mortalidade",             higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "mortalidadeCausasExternas",label: "Causas Externas",               grupo: "Mortalidade",             higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "mortesTransito",           label: "Mortes no Trânsito",            grupo: "Mortalidade",             higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  // Doenças Crônicas
  { value: "hipertensao",              label: "Hipertensão (casos)",           grupo: "Doenças Crônicas",        higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "taxaPrevalenciaHipertensao", label: "Prevalência Hipertensão (%)", grupo: "Doenças Crônicas",        higherBetter: false, fmt: v => `${v.toFixed(1)}%` },
  { value: "diabetes",                 label: "Diabetes (casos)",              grupo: "Doenças Crônicas",        higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "taxaPrevalenciaDiabetes",  label: "Prevalência Diabetes (%)",      grupo: "Doenças Crônicas",        higherBetter: false, fmt: v => `${v.toFixed(1)}%` },
  // Doenças Negligenciadas
  { value: "dengue",                   label: "Dengue (2025)",                 grupo: "Doenças Negligenciadas",  higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "esquistossomose",          label: "Esquistossomose (2025)",        grupo: "Doenças Negligenciadas",  higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "hanseniase",               label: "Hanseníase",                    grupo: "Doenças Negligenciadas",  higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "tuberculose",              label: "Tuberculose",                   grupo: "Doenças Negligenciadas",  higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  // ISTs
  { value: "sifilis",                  label: "Sífilis Adquirida (2024)",      grupo: "ISTs",                    higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "sifiliGestante",           label: "Sífilis em Gestante (2024)",    grupo: "ISTs",                    higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  // Violências
  { value: "violenciaDomestica",       label: "Violência Doméstica",           grupo: "Violências",              higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "violenciaLGBT",            label: "Violência LGBTQIAPN+",          grupo: "Violências",              higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
  { value: "violenciaInterpessoal",    label: "Violência Interpessoal",        grupo: "Violências",              higherBetter: false, fmt: v => v.toLocaleString("pt-BR") },
];

const GRUPOS = [...new Set(RANK_OPCOES.map(o => o.grupo))];

function corPorPosicao(rank: number, total: number, higherBetter: boolean): string {
  const pct = rank / total;
  if (higherBetter) {
    if (pct <= 0.33) return "#16a34a";
    if (pct <= 0.67) return "#d97706";
    return "#dc2626";
  } else {
    if (pct <= 0.33) return "#16a34a";
    if (pct <= 0.67) return "#d97706";
    return "#dc2626";
  }
}

interface TooltipPayloadItem {
  value: number;
  name: string;
  payload: { nomeCompleto: string; rank: number; valor: number };
}

function CustomTooltip({ active, payload, opcao }: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  opcao: RankOpcao;
}) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 text-sm">
      <p className="font-bold text-gray-800">{d.nomeCompleto}</p>
      <p className="text-gray-600">{opcao.label}: <span className="font-bold text-blue-700">{opcao.fmt(d.valor)}</span></p>
      <p className="text-xs text-gray-400">Posição: {d.rank}º de 21</p>
    </div>
  );
}

function ComparativoRegional({ onSelecionarMunicipio }: { onSelecionarMunicipio: (id: string) => void }) {
  const [indicador, setIndicador] = useState<keyof Municipio>("idh");

  const opcao = RANK_OPCOES.find(o => o.value === indicador)!;

  const dados = [...municipiosVGeres]
    .sort((a, b) => {
      const va = a[indicador] as number;
      const vb = b[indicador] as number;
      return opcao.higherBetter ? vb - va : va - vb;
    })
    .map((m, i) => ({
      nomeCompleto: m.nome,
      nome: m.nome,
      valor: m[indicador] as number,
      id: m.id,
      rank: i + 1,
    }));

  const maxVal = Math.max(...dados.map(d => d.valor));

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      {/* Seletor de indicador */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">Indicador:</label>
        <select
          value={indicador as string}
          onChange={e => setIndicador(e.target.value as keyof Municipio)}
          className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {GRUPOS.map(grupo => (
            <optgroup key={grupo} label={grupo}>
              {RANK_OPCOES.filter(o => o.grupo === grupo).map(o => (
                <option key={o.value as string} value={o.value as string}>{o.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${opcao.higherBetter ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {opcao.higherBetter ? "↑ maior = melhor" : "↓ menor = melhor"}
        </span>
      </div>

      {/* Legenda de cores */}
      <div className="flex items-center gap-4 mb-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#16a34a" }} />1º–7º (melhor)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#d97706" }} />8º–14º</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#dc2626" }} />15º–21º (pior)</span>
        <span className="text-gray-400 ml-auto italic">Clique na barra para ver ficha do município</span>
      </div>

      {/* Gráfico */}
      <ResponsiveContainer width="100%" height={560}>
        <BarChart
          data={dados}
          layout="vertical"
          margin={{ top: 2, right: 60, left: 4, bottom: 2 }}
          barCategoryGap="18%"
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
          <XAxis
            type="number"
            domain={[0, maxVal * 1.08]}
            tickFormatter={v => opcao.fmt(v)}
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={false}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <YAxis
            type="category"
            dataKey="nome"
            width={112}
            tick={{ fontSize: 11, fill: "#374151" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip opcao={opcao} />} cursor={{ fill: "#f3f4f6" }} />
          <Bar
            dataKey="valor"
            radius={[0, 5, 5, 0]}
            onClick={(d: { id: string }) => onSelecionarMunicipio(d.id)}
            style={{ cursor: "pointer" }}
            label={{
              position: "right",
              fontSize: 10,
              fill: "#6b7280",
              formatter: (v: number) => opcao.fmt(v),
            }}
          >
            {dados.map(d => (
              <Cell key={d.id} fill={corPorPosicao(d.rank, dados.length, opcao.higherBetter)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function RankCard({ titulo, icone, municipios, campo, max, allMax, allMin, cor, onClick }: {
  titulo: string; icone: string; municipios: any[]; campo: (m: any) => string;
  max: (m: any) => number; allMax: number; allMin: number; cor: string; onClick: (id: string) => void;
}) {
  const barCores: Record<string, string> = { blue: "bg-blue-600", orange: "bg-orange-500", red: "bg-red-500" };
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
         {titulo}
      </h3>
      <div className="space-y-2">
        {municipios.map((m, i) => {
          const pct = allMax === allMin ? 100 : ((max(m) - allMin) / (allMax - allMin)) * 100;
          return (
            <button key={m.id} onClick={() => onClick(m.id)} className="w-full text-left group">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-gray-400 w-4">{i+1}º</span>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-blue-700 transition-colors">{m.nome}</span>
                </div>
                <span className="text-xs font-bold text-gray-600">{campo(m)}</span>
              </div>
              <div className="ml-6 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${barCores[cor]} rounded-full`} style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
