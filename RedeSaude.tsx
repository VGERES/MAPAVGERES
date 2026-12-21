// @ts-nocheck
import { jsx as j, jsxs as J } from "react/jsx-runtime";
import {REDE,SJ_C,SJ_B,SJ_U} from "../data/redeSaude";

export default function RedeSaude({nome:n}){const d=REDE[n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase()];if(!d)return null;
const f=x=>x.toLocaleString("pt-BR"),nm={"CENTRO DE SAUDE/UNIDADE BASICA":"Centro de saúde / UBS","POSTO DE SAUDE":"Posto de saúde","CONSULTORIO ISOLADO":"Consultório isolado","CLINICA/CENTRO DE ESPECIALIDADE":"Clínica / especialidade","UNIDADE DE APOIO DIAGNOSE E TERAPIA (SADT ISOLADO)":"Apoio diagnóstico (SADT)","UNIDADE MOVEL DE NIVEL PRE-HOSPITALAR NA AREA DE URGENCIA":"Móvel de urgência","CENTRO DE ATENCAO PSICOSSOCIAL":"CAPS","FARMACIA":"Farmácia","POLICLINICA":"Policlínica","CENTRAL DE GESTAO EM SAUDE":"Central de gestão","UNIDADE DE VIGILANCIA EM SAUDE":"Vigilância em saúde","POLO ACADEMIA DA SAUDE":"Academia da Saúde"},cap=x=>nm[x]||x.charAt(0)+x.slice(1).toLowerCase(),g=(...k)=>d.e.filter(([x])=>k.includes(x)).reduce((a,[,v])=>a+v,0),
card=(t,ic,ch,nota)=>J("div",{className:"bg-white border border-gray-200 rounded-xl p-4 shadow-sm",children:[J("h3",{className:"text-sm font-bold text-gray-700",style:{marginBottom:12},children:[ic+"  ",t]}),ch,nota&&j("p",{className:"text-xs text-gray-400",style:{marginTop:10},children:nota})]},t),
barras=(l,cor)=>{const s=[...l].sort((a,b)=>b[1]-a[1]),m=Math.max(1,...s.map(x=>x[1]));return j("div",{children:s.map(([k,v])=>J("div",{style:{marginBottom:8},children:[J("div",{className:"flex justify-between gap-2 text-xs",children:[j("span",{className:"text-gray-600",children:k}),j("span",{className:"font-bold text-gray-700",children:f(v)})]}),j("div",{style:{height:8,background:"#f1f5f9",borderRadius:99,marginTop:3},children:j("div",{style:{height:8,borderRadius:99,background:cor,width:v/m*100+"%"}})})]},k))})},
kpis=l=>j("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:10},children:l.map(([ic,t,v,c])=>J("div",{style:{background:c,color:"#fff",borderRadius:16,padding:14},children:[j("div",{style:{fontSize:22},children:ic}),j("div",{style:{fontSize:26,fontWeight:700,lineHeight:1.2},children:f(v)}),j("div",{style:{fontSize:12},children:t})]},t))}),
pct=d.lt?Math.round(d.ls/d.lt*100):0,sj=n==="São João";
return J("div",{className:"space-y-4",children:[
kpis([["🏥","UBS e postos",g("CENTRO DE SAUDE/UNIDADE BASICA","POSTO DE SAUDE"),"#1d4ed8"],["🚑","Hospitais",g("HOSPITAL GERAL","HOSPITAL ESPECIALIZADO"),"#b91c1c"],["🛏️","Leitos de internação",d.lt,"#6d28d9"],["🩺","Profissionais (nível superior)",d.p.reduce((a,[,v])=>a+v,0),"#047857"]]),
card("Leitos: SUS e não SUS","🛏️",J("div",{children:[j("div",{style:{height:16,borderRadius:99,background:"#f59e0b",overflow:"hidden"},children:j("div",{style:{height:16,background:"#2563eb",width:pct+"%"}})}),J("div",{className:"flex justify-between text-xs text-gray-600",style:{marginTop:6},children:[j("span",{children:"🔵 SUS: "+f(d.ls)+" ("+pct+"%)"}),j("span",{children:"🟠 Não SUS: "+f(d.lt-d.ls)})]})]})),
card("Estabelecimentos ("+f(d.et)+")","🏢",barras(d.e.map(([k,v])=>[cap(k),v]),"#2563eb"),"Inclui serviços públicos e privados."),
card("Profissionais de nível superior","👩‍⚕️",barras(d.p,"#059669"),"Não inclui técnicos, auxiliares nem agentes comunitários. Uma pessoa pode aparecer em mais de uma ocupação."),
j("p",{className:"text-xs text-gray-500",children:"Fonte: CNES/DATASUS (TabNet), competência Nov/2026."}),
sj&&kpis(SJ_B[0][1].map(([t,v],i)=>[["🧑‍⚕️","🦷","💉","🏠"][i],t,v,["#0f766e","#0369a1","#7c3aed","#c2410c"][i]])),
sj&&j("p",{className:"text-xs text-gray-500",children:SJ_B[0][2]}),
sj&&SJ_B.slice(1).map(([t,l,nt],i)=>card(t,["👥","💬","🤸"][i],barras(l,["#7c3aed","#db2777","#ea580c"][i]),nt)),
sj&&card("Pessoas cadastradas por PSF","📋",barras(SJ_C,"#0891b2"),"SISAB, abril de 2025 (24.612 no total). Indicador descontinuado; não representa a situação atual."),
sj&&card("Cadastros no município em 2025","📈",barras([["Janeiro",25045],["Fevereiro",24586],["Março",24655],["Abril",24612]],"#64748b"),"SISAB, indicador descontinuado."),
sj&&SJ_U.map(([t,l])=>card(t,"📍",j("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:l.map(x=>j("span",{className:"text-xs",style:{background:"#eff6ff",color:"#1e40af",border:"1px solid #bfdbfe",borderRadius:99,padding:"4px 10px"},children:x},x))}),"CNES, consulta por gestão municipal, dez. 2026."))
]})}
