import ibge from "./ibge.json";
export interface Municipio {
  id: string;
  nome: string;
  codigoIBGE: number;
  idh: number;
  pibPerCapita: number;
  atividadeEconomica: string;
  saneamentoAdequado: number;
  receitaSaude: number;
  despesaHabitante: number;
  analfabetismo: number;
  extremaPobreza: number;
  populacaoTotal: number;
  popBranca: number;
  popPreta: number;
  popAmarela: number;
  popParda: number;
  popIndigena: number;
  popUrbana: number;
  pctPopUrbana: number;
  popRural: number;
  pctPopRural: number;
  nrComunidadesQuilombolas: number;
  popQuilombolas: number;
  comunidadesIndigenas: string;
  comunidadesCredenciadas: string;
  obitosTotal: number;
  mortalidadeCronicas: number;
  mortalidadeCausasExternas: number;
  violenciaDomestica: number;
  violenciaLGBT: number;
  obitosMaternosDec: number;
  obitosMulheresFerteis: number;
  mortalidadeInfantilFetal: number;
  mortesTransito: number;
  violenciaInterpessoal: number;
  acidenTrabalho: number;
  acidenTrabalhoBio: number;
  dengue: number;
  sarampRubeola: number;
  esquistossomose: number;
  sifilis: number;
  sifiliGestante: number;
  hanseniase: number;
  tuberculose: number;
  hipertensao: number;
  taxaPrevalenciaHipertensao: number;
  diabetes: number;
  taxaPrevalenciaDiabetes: number;
}

export const municipiosVGeres: Municipio[] = [
  {
    id: "aguas-belas", nome: "Águas Belas", codigoIBGE: 2600500,
    idh: 0.526, pibPerCapita: 9132.13, atividadeEconomica: "Comércio Varejista",
    saneamentoAdequado: 45.51, receitaSaude: 17.22, despesaHabitante: 4043.83,
    analfabetismo: 29.8, extremaPobreza: 31.96, populacaoTotal: 41548,
    popBranca: 10723, popPreta: 2594, popAmarela: 34, popParda: 23446, popIndigena: 4745,
    popUrbana: 26976, pctPopUrbana: 65, popRural: 14572, pctPopRural: 37,
    nrComunidadesQuilombolas: 7, popQuilombolas: 2304,
    comunidadesIndigenas: "Fulni-ô",
    comunidadesCredenciadas: "Quilombo; Sítio Bastiões; Sítio Macambira; Sítio Menino de Fora; Sítio Pinhão; Sítio Serra Preta; Tanquinhos.",
    obitosTotal: 364, mortalidadeCronicas: 65, mortalidadeCausasExternas: 37,
    violenciaDomestica: 157, violenciaLGBT: 1, obitosMaternosDec: 1, obitosMulheresFerteis: 15,
    mortalidadeInfantilFetal: 10, mortesTransito: 11, violenciaInterpessoal: 102,
    acidenTrabalho: 8, acidenTrabalhoBio: 1,
    dengue: 6, sarampRubeola: 0, esquistossomose: 1, sifilis: 3, sifiliGestante: 4,
    hanseniase: 11, tuberculose: 9, hipertensao: 6654, taxaPrevalenciaHipertensao: 16.01, diabetes: 2497, taxaPrevalenciaDiabetes: 6.0,
  },
  {
    id: "angelim", nome: "Angelim", codigoIBGE: 2601003,
    idh: 0.572, pibPerCapita: 12588.25, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 64.69, receitaSaude: 17.92, despesaHabitante: 5522.31,
    analfabetismo: 23.2, extremaPobreza: 27.85, populacaoTotal: 10241,
    popBranca: 3677, popPreta: 784, popAmarela: 11, popParda: 5755, popIndigena: 14,
    popUrbana: 6572, pctPopUrbana: 64, popRural: 3669, pctPopRural: 36,
    nrComunidadesQuilombolas: 2, popQuilombolas: 330,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Chapéu de Palha; Poço do Boi.",
    obitosTotal: 96, mortalidadeCronicas: 14, mortalidadeCausasExternas: 20,
    violenciaDomestica: 17, violenciaLGBT: 2, obitosMaternosDec: 0, obitosMulheresFerteis: 4,
    mortalidadeInfantilFetal: 0, mortesTransito: 2, violenciaInterpessoal: 18,
    acidenTrabalho: 9, acidenTrabalhoBio: 1,
    dengue: 1, sarampRubeola: 0, esquistossomose: 1, sifilis: 1, sifiliGestante: 0,
    hanseniase: 2, tuberculose: 1, hipertensao: 2376, taxaPrevalenciaHipertensao: 23.2, diabetes: 1151, taxaPrevalenciaDiabetes: 11.23,
  },
  {
    id: "bom-conselho", nome: "Bom Conselho", codigoIBGE: 2602100,
    idh: 0.563, pibPerCapita: 13132.22, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 57.25, receitaSaude: 26.02, despesaHabitante: 3836.78,
    analfabetismo: 25.5, extremaPobreza: 27.22, populacaoTotal: 44294,
    popBranca: 12537, popPreta: 3358, popAmarela: 84, popParda: 28182, popIndigena: 133,
    popUrbana: 30460, pctPopUrbana: 69, popRural: 13834, pctPopRural: 31,
    nrComunidadesQuilombolas: 11, popQuilombolas: 6477,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Angico; Angico de Cima; Barrocão; Isabel; Lagoa Cumprida; Macacos; Mocós; Sítio Amargoso; Sítio Flores; Sítio Lagoa Primeira; Sítio Queimada Grande.",
    obitosTotal: 311, mortalidadeCronicas: 63, mortalidadeCausasExternas: 29,
    violenciaDomestica: 117, violenciaLGBT: 4, obitosMaternosDec: 0, obitosMulheresFerteis: 15,
    mortalidadeInfantilFetal: 6, mortesTransito: 6, violenciaInterpessoal: 78,
    acidenTrabalho: 110, acidenTrabalhoBio: 5,
    dengue: 18, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 2,
    hanseniase: 5, tuberculose: 15, hipertensao: 8010, taxaPrevalenciaHipertensao: 18.08, diabetes: 3107, taxaPrevalenciaDiabetes: 7.01,
  },
  {
    id: "brejao", nome: "Brejão", codigoIBGE: 2602407,
    idh: 0.547, pibPerCapita: 20451.9, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 27.55, receitaSaude: 17.13, despesaHabitante: 7028.57,
    analfabetismo: 24.0, extremaPobreza: 19.77, populacaoTotal: 9079,
    popBranca: 3000, popPreta: 828, popAmarela: 7, popParda: 5222, popIndigena: 22,
    popUrbana: 3721, pctPopUrbana: 41, popRural: 5358, pctPopRural: 59,
    nrComunidadesQuilombolas: 2, popQuilombolas: 1590,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Batinga; Curiquinha dos Negros.",
    obitosTotal: 91, mortalidadeCronicas: 14, mortalidadeCausasExternas: 6,
    violenciaDomestica: 36, violenciaLGBT: 1, obitosMaternosDec: 0, obitosMulheresFerteis: 4,
    mortalidadeInfantilFetal: 0, mortesTransito: 7, violenciaInterpessoal: 13,
    acidenTrabalho: 9, acidenTrabalhoBio: 1,
    dengue: 4, sarampRubeola: 0, esquistossomose: 1, sifilis: 0, sifiliGestante: 5,
    hanseniase: 0, tuberculose: 0, hipertensao: 2594, taxaPrevalenciaHipertensao: 28.57, diabetes: 963, taxaPrevalenciaDiabetes: 10.6,
  },
  {
    id: "caetes", nome: "Caetés", codigoIBGE: 2603207,
    idh: 0.522, pibPerCapita: 14578.59, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 29.41, receitaSaude: 19.76, despesaHabitante: 3970.7,
    analfabetismo: 26.0, extremaPobreza: 42.77, populacaoTotal: 28827,
    popBranca: 10939, popPreta: 1463, popAmarela: 24, popParda: 16391, popIndigena: 10,
    popUrbana: 8769, pctPopUrbana: 30, popRural: 20058, pctPopRural: 70,
    nrComunidadesQuilombolas: 1, popQuilombolas: 1752,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Atoleiro.",
    obitosTotal: 185, mortalidadeCronicas: 19, mortalidadeCausasExternas: 16,
    violenciaDomestica: 92, violenciaLGBT: 0, obitosMaternosDec: 1, obitosMulheresFerteis: 5,
    mortalidadeInfantilFetal: 7, mortesTransito: 10, violenciaInterpessoal: 21,
    acidenTrabalho: 2, acidenTrabalhoBio: 1,
    dengue: 5, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 2, hipertensao: 3823, taxaPrevalenciaHipertensao: 13.26, diabetes: 1484, taxaPrevalenciaDiabetes: 5.14,
  },
  {
    id: "calcado", nome: "Calçado", codigoIBGE: 2603306,
    idh: 0.566, pibPerCapita: 10497.94, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 38.14, receitaSaude: 16.35, despesaHabitante: 4835.13,
    analfabetismo: 24.0, extremaPobreza: 30.24, populacaoTotal: 11093,
    popBranca: 3569, popPreta: 553, popAmarela: 3, popParda: 6961, popIndigena: 7,
    popUrbana: 3759, pctPopUrbana: 29, popRural: 7334, pctPopRural: 71,
    nrComunidadesQuilombolas: 0, popQuilombolas: 13,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 72, mortalidadeCronicas: 12, mortalidadeCausasExternas: 5,
    violenciaDomestica: 25, violenciaLGBT: 0, obitosMaternosDec: 0, obitosMulheresFerteis: 6,
    mortalidadeInfantilFetal: 0, mortesTransito: 1, violenciaInterpessoal: 21,
    acidenTrabalho: 8, acidenTrabalhoBio: 3,
    dengue: 11, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 1, hipertensao: 1864, taxaPrevalenciaHipertensao: 16.8, diabetes: 807, taxaPrevalenciaDiabetes: 7.27,
  },
  {
    id: "canhotinho", nome: "Canhotinho", codigoIBGE: 2603702,
    idh: 0.541, pibPerCapita: 10232.04, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 54.47, receitaSaude: 18.57, despesaHabitante: 4389.91,
    analfabetismo: 24.6, extremaPobreza: 23.79, populacaoTotal: 24329,
    popBranca: 8675, popPreta: 1504, popAmarela: 8, popParda: 14120, popIndigena: 22,
    popUrbana: 16451, pctPopUrbana: 67, popRural: 7878, pctPopRural: 32,
    nrComunidadesQuilombolas: 0, popQuilombolas: 0,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 184, mortalidadeCronicas: 27, mortalidadeCausasExternas: 23,
    violenciaDomestica: 112, violenciaLGBT: 11, obitosMaternosDec: 0, obitosMulheresFerteis: 7,
    mortalidadeInfantilFetal: 3, mortesTransito: 6, violenciaInterpessoal: 11,
    acidenTrabalho: 9, acidenTrabalhoBio: 4,
    dengue: 5, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 0,
    hanseniase: 1, tuberculose: 16, hipertensao: 4616, taxaPrevalenciaHipertensao: 18.97, diabetes: 2173, taxaPrevalenciaDiabetes: 8.93,
  },
  {
    id: "capoeiras", nome: "Capoeiras", codigoIBGE: 2603801,
    idh: 0.549, pibPerCapita: 12173.46, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 36.05, receitaSaude: 15.25, despesaHabitante: 5007.36,
    analfabetismo: 24.5, extremaPobreza: 26.23, populacaoTotal: 18338,
    popBranca: 8375, popPreta: 969, popAmarela: 15, popParda: 8957, popIndigena: 22,
    popUrbana: 6734, pctPopUrbana: 37, popRural: 11604, pctPopRural: 63,
    nrComunidadesQuilombolas: 3, popQuilombolas: 1293,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Fidelão; Sítio Cascavel; Sítio Imbé.",
    obitosTotal: 128, mortalidadeCronicas: 24, mortalidadeCausasExternas: 15,
    violenciaDomestica: 45, violenciaLGBT: 2, obitosMaternosDec: 0, obitosMulheresFerteis: 7,
    mortalidadeInfantilFetal: 1, mortesTransito: 5, violenciaInterpessoal: 38,
    acidenTrabalho: 9, acidenTrabalhoBio: 0,
    dengue: 1, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 0,
    hanseniase: 1, tuberculose: 3, hipertensao: 3353, taxaPrevalenciaHipertensao: 18.28, diabetes: 1261, taxaPrevalenciaDiabetes: 6.87,
  },
  {
    id: "correntes", nome: "Correntes", codigoIBGE: 2604700,
    idh: 0.536, pibPerCapita: 10477.19, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 60.3, receitaSaude: 22.53, despesaHabitante: 4481.53,
    analfabetismo: 23.7, extremaPobreza: 20.16, populacaoTotal: 17131,
    popBranca: 6203, popPreta: 826, popAmarela: 25, popParda: 10055, popIndigena: 22,
    popUrbana: 10365, pctPopUrbana: 61, popRural: 6766, pctPopRural: 39,
    nrComunidadesQuilombolas: 0, popQuilombolas: 2,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 125, mortalidadeCronicas: 20, mortalidadeCausasExternas: 7,
    violenciaDomestica: 37, violenciaLGBT: 1, obitosMaternosDec: 1, obitosMulheresFerteis: 5,
    mortalidadeInfantilFetal: 1, mortesTransito: 2, violenciaInterpessoal: 15,
    acidenTrabalho: 9, acidenTrabalhoBio: 4,
    dengue: 5, sarampRubeola: 0, esquistossomose: 3, sifilis: 0, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 3, hipertensao: 3025, taxaPrevalenciaHipertensao: 17.65, diabetes: 1307, taxaPrevalenciaDiabetes: 7.62,
  },
  {
    id: "garanhuns", nome: "Garanhuns", codigoIBGE: 2606002,
    idh: 0.664, pibPerCapita: 21769.91, atividadeEconomica: "Comércio Varejista",
    saneamentoAdequado: 59.57, receitaSaude: 15.4, despesaHabitante: 3669.63,
    analfabetismo: 12.16, extremaPobreza: 12.07, populacaoTotal: 142506,
    popBranca: 54794, popPreta: 11901, popAmarela: 200, popParda: 75171, popIndigena: 433,
    popUrbana: 129585, pctPopUrbana: 91, popRural: 12921, pctPopRural: 9,
    nrComunidadesQuilombolas: 6, popQuilombolas: 5938,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Caluete; Castainho; Estiva; Estrela; Tigre; Timbó.",
    obitosTotal: 1014, mortalidadeCronicas: 210, mortalidadeCausasExternas: 93,
    violenciaDomestica: 763, violenciaLGBT: 61, obitosMaternosDec: 0, obitosMulheresFerteis: 45,
    mortalidadeInfantilFetal: 14, mortesTransito: 22, violenciaInterpessoal: 481,
    acidenTrabalho: 63, acidenTrabalhoBio: 29,
    dengue: 79, sarampRubeola: 6, esquistossomose: 2, sifilis: 5, sifiliGestante: 13,
    hanseniase: 6, tuberculose: 94, hipertensao: 9691, taxaPrevalenciaHipertensao: 6.8, diabetes: 21387, taxaPrevalenciaDiabetes: 15.0,
  },
  {
    id: "iati", nome: "Iati", codigoIBGE: 2606507,
    idh: 0.528, pibPerCapita: 10153.51, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 35.78, receitaSaude: 30.52, despesaHabitante: 5777.47,
    analfabetismo: 24.74, extremaPobreza: 34.12, populacaoTotal: 17165,
    popBranca: 5545, popPreta: 1062, popAmarela: 16, popParda: 10518, popIndigena: 24,
    popUrbana: 8063, pctPopUrbana: 47, popRural: 9102, pctPopRural: 53,
    nrComunidadesQuilombolas: 2, popQuilombolas: 1052,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Limpo do Feijão; Sítio Retiro.",
    obitosTotal: 108, mortalidadeCronicas: 20, mortalidadeCausasExternas: 14,
    violenciaDomestica: 28, violenciaLGBT: 1, obitosMaternosDec: 0, obitosMulheresFerteis: 3,
    mortalidadeInfantilFetal: 1, mortesTransito: 3, violenciaInterpessoal: 17,
    acidenTrabalho: 7, acidenTrabalhoBio: 0,
    dengue: 2, sarampRubeola: 0, esquistossomose: 0, sifilis: 1, sifiliGestante: 0,
    hanseniase: 1, tuberculose: 0, hipertensao: 3258, taxaPrevalenciaHipertensao: 18.98, diabetes: 1427, taxaPrevalenciaDiabetes: 8.32,
  },
  {
    id: "itaiba", nome: "Itaíba", codigoIBGE: 2607505,
    idh: 0.51, pibPerCapita: 10789.31, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 32.07, receitaSaude: 16.33, despesaHabitante: 3627.96,
    analfabetismo: 29.66, extremaPobreza: 27.48, populacaoTotal: 32650,
    popBranca: 9459, popPreta: 1357, popAmarela: 9, popParda: 21797, popIndigena: 28,
    popUrbana: 11140, pctPopUrbana: 34, popRural: 21510, pctPopRural: 66,
    nrComunidadesQuilombolas: 6, popQuilombolas: 2888,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Cacimba de Negras e Mocambo; Caraíbas; Estreito; Flores e Vilãozinho; Lagoa do Bento; Riacho Seco e Caboclo.",
    obitosTotal: 172, mortalidadeCronicas: 32, mortalidadeCausasExternas: 25,
    violenciaDomestica: 76, violenciaLGBT: 2, obitosMaternosDec: 1, obitosMulheresFerteis: 7,
    mortalidadeInfantilFetal: 2, mortesTransito: 14, violenciaInterpessoal: 27,
    acidenTrabalho: 10, acidenTrabalhoBio: 0,
    dengue: 8, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 1,
    hanseniase: 10, tuberculose: 4, hipertensao: 5161, taxaPrevalenciaHipertensao: 15.8, diabetes: 1755, taxaPrevalenciaDiabetes: 5.37,
  },
  {
    id: "jucati", nome: "Jucati", codigoIBGE: 2608255,
    idh: 0.55, pibPerCapita: 11197.05, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 42.16, receitaSaude: 22.02, despesaHabitante: 5325.12,
    analfabetismo: 22.94, extremaPobreza: 24.71, populacaoTotal: 11517,
    popBranca: 4430, popPreta: 783, popAmarela: 27, popParda: 6273, popIndigena: 4,
    popUrbana: 5250, pctPopUrbana: 46, popRural: 6267, pctPopRural: 54,
    nrComunidadesQuilombolas: 0, popQuilombolas: 111,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 77, mortalidadeCronicas: 10, mortalidadeCausasExternas: 9,
    violenciaDomestica: 16, violenciaLGBT: 0, obitosMaternosDec: 0, obitosMulheresFerteis: 1,
    mortalidadeInfantilFetal: 1, mortesTransito: 5, violenciaInterpessoal: 12,
    acidenTrabalho: 6, acidenTrabalhoBio: 0,
    dengue: 0, sarampRubeola: 0, esquistossomose: 2, sifilis: 1, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 1, hipertensao: 2235, taxaPrevalenciaHipertensao: 19.4, diabetes: 1010, taxaPrevalenciaDiabetes: 8.76,
  },
  {
    id: "jupi", nome: "Jupi", codigoIBGE: 2608305,
    idh: 0.575, pibPerCapita: 14274.96, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 56.41, receitaSaude: 15.76, despesaHabitante: 6306.0,
    analfabetismo: 21.71, extremaPobreza: 23.09, populacaoTotal: 15329,
    popBranca: 5382, popPreta: 793, popAmarela: 13, popParda: 9117, popIndigena: 24,
    popUrbana: 10022, pctPopUrbana: 65, popRural: 5307, pctPopRural: 35,
    nrComunidadesQuilombolas: 0, popQuilombolas: 90,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 128, mortalidadeCronicas: 23, mortalidadeCausasExternas: 21,
    violenciaDomestica: 49, violenciaLGBT: 3, obitosMaternosDec: 0, obitosMulheresFerteis: 7,
    mortalidadeInfantilFetal: 1, mortesTransito: 4, violenciaInterpessoal: 35,
    acidenTrabalho: 0, acidenTrabalhoBio: 1,
    dengue: 2, sarampRubeola: 4, esquistossomose: 0, sifilis: 0, sifiliGestante: 1,
    hanseniase: 0, tuberculose: 4, hipertensao: 3556, taxaPrevalenciaHipertensao: 23.19, diabetes: 1683, taxaPrevalenciaDiabetes: 10.97,
  },
  {
    id: "lagoa-do-ouro", nome: "Lagoa do Ouro", codigoIBGE: 2608602,
    idh: 0.525, pibPerCapita: 10467.09, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 50.29, receitaSaude: 22.73, despesaHabitante: 6091.26,
    analfabetismo: 27.6, extremaPobreza: 26.09, populacaoTotal: 11933,
    popBranca: 4941, popPreta: 482, popAmarela: 8, popParda: 6499, popIndigena: 3,
    popUrbana: 6816, pctPopUrbana: 57, popRural: 5117, pctPopRural: 43,
    nrComunidadesQuilombolas: 0, popQuilombolas: 2,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 85, mortalidadeCronicas: 16, mortalidadeCausasExternas: 5,
    violenciaDomestica: 31, violenciaLGBT: 2, obitosMaternosDec: 0, obitosMulheresFerteis: 5,
    mortalidadeInfantilFetal: 1, mortesTransito: 2, violenciaInterpessoal: 39,
    acidenTrabalho: 6, acidenTrabalhoBio: 4,
    dengue: 4, sarampRubeola: 1, esquistossomose: 1, sifilis: 0, sifiliGestante: 1,
    hanseniase: 3, tuberculose: 4, hipertensao: 2910, taxaPrevalenciaHipertensao: 24.38, diabetes: 1000, taxaPrevalenciaDiabetes: 8.38,
  },
  {
    id: "lajedo", nome: "Lajedo", codigoIBGE: 2608800,
    idh: 0.611, pibPerCapita: 14323.21, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 59.31, receitaSaude: 27.74, despesaHabitante: 4856.02,
    analfabetismo: 18.1, extremaPobreza: 13.16, populacaoTotal: 39582,
    popBranca: 15839, popPreta: 1816, popAmarela: 43, popParda: 21848, popIndigena: 36,
    popUrbana: 31894, pctPopUrbana: 81, popRural: 7688, pctPopRural: 19,
    nrComunidadesQuilombolas: 0, popQuilombolas: 166,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 351, mortalidadeCronicas: 49, mortalidadeCausasExternas: 49,
    violenciaDomestica: 175, violenciaLGBT: 8, obitosMaternosDec: 0, obitosMulheresFerteis: 11,
    mortalidadeInfantilFetal: 8, mortesTransito: 19, violenciaInterpessoal: 64,
    acidenTrabalho: 6, acidenTrabalhoBio: 1,
    dengue: 15, sarampRubeola: 2, esquistossomose: 0, sifilis: 1, sifiliGestante: 7,
    hanseniase: 3, tuberculose: 16, hipertensao: 4758, taxaPrevalenciaHipertensao: 12.02, diabetes: 2077, taxaPrevalenciaDiabetes: 5.24,
  },
  {
    id: "palmeirina", nome: "Palmeirina", codigoIBGE: 2610103,
    idh: 0.549, pibPerCapita: 10648.42, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 40.15, receitaSaude: 21.67, despesaHabitante: 6395.36,
    analfabetismo: 24.9, extremaPobreza: 22.85, populacaoTotal: 7031,
    popBranca: 2559, popPreta: 423, popAmarela: 12, popParda: 4019, popIndigena: 18,
    popUrbana: 4559, pctPopUrbana: 65, popRural: 2472, pctPopRural: 35,
    nrComunidadesQuilombolas: 0, popQuilombolas: 13,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 62, mortalidadeCronicas: 15, mortalidadeCausasExternas: 5,
    violenciaDomestica: 20, violenciaLGBT: 0, obitosMaternosDec: 0, obitosMulheresFerteis: 4,
    mortalidadeInfantilFetal: 0, mortesTransito: 8, violenciaInterpessoal: 4,
    acidenTrabalho: 8, acidenTrabalhoBio: 0,
    dengue: 0, sarampRubeola: 0, esquistossomose: 0, sifilis: 1, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 0, hipertensao: 1600, taxaPrevalenciaHipertensao: 22.75, diabetes: 775, taxaPrevalenciaDiabetes: 11.02,
  },
  {
    id: "paranatama", nome: "Paranatama", codigoIBGE: 2610301,
    idh: 0.537, pibPerCapita: 24618.65, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 3.0, receitaSaude: 31.3, despesaHabitante: 6272.06,
    analfabetismo: 24.0, extremaPobreza: 34.36, populacaoTotal: 12199,
    popBranca: 4253, popPreta: 280, popAmarela: 16, popParda: 7634, popIndigena: 16,
    popUrbana: 2537, pctPopUrbana: 21, popRural: 9662, pctPopRural: 79,
    nrComunidadesQuilombolas: 0, popQuilombolas: 26,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 133, mortalidadeCronicas: 31, mortalidadeCausasExternas: 14,
    violenciaDomestica: 15, violenciaLGBT: 0, obitosMaternosDec: 0, obitosMulheresFerteis: 9,
    mortalidadeInfantilFetal: 2, mortesTransito: 4, violenciaInterpessoal: 22,
    acidenTrabalho: 4, acidenTrabalhoBio: 0,
    dengue: 6, sarampRubeola: 0, esquistossomose: 0, sifilis: 1, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 7, hipertensao: 3208, taxaPrevalenciaHipertensao: 26.29, diabetes: 1194, taxaPrevalenciaDiabetes: 9.78,
  },
  {
    id: "saloa", nome: "Saloá", codigoIBGE: 2612307,
    idh: 0.559, pibPerCapita: 10771.47, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 49.76, receitaSaude: 19.33, despesaHabitante: 6142.52,
    analfabetismo: 25.8, extremaPobreza: 29.48, populacaoTotal: 13836,
    popBranca: 4748, popPreta: 935, popAmarela: 26, popParda: 8096, popIndigena: 29,
    popUrbana: 8108, pctPopUrbana: 59, popRural: 5728, pctPopRural: 41,
    nrComunidadesQuilombolas: 1, popQuilombolas: 268,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "Serra de São Pedro.",
    obitosTotal: 150, mortalidadeCronicas: 18, mortalidadeCausasExternas: 19,
    violenciaDomestica: 60, violenciaLGBT: 3, obitosMaternosDec: 0, obitosMulheresFerteis: 2,
    mortalidadeInfantilFetal: 3, mortesTransito: 26, violenciaInterpessoal: 10,
    acidenTrabalho: 2, acidenTrabalhoBio: 0,
    dengue: 0, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 0,
    hanseniase: 0, tuberculose: 2, hipertensao: 3447, taxaPrevalenciaHipertensao: 24.91, diabetes: 1237, taxaPrevalenciaDiabetes: 8.94,
  },
  {
    id: "sao-joao", nome: "São João", codigoIBGE: 2613206,
    idh: 0.57, pibPerCapita: 16964.2, atividadeEconomica: "Agricultura",
    saneamentoAdequado: 24.31, receitaSaude: 24.9, despesaHabitante: 4532.74,
    analfabetismo: 22.6, extremaPobreza: 25.34, populacaoTotal: 23837,
    popBranca: 7986, popPreta: 1092, popAmarela: 7, popParda: 14745, popIndigena: 5,
    popUrbana: 12922, pctPopUrbana: 54, popRural: 10915, pctPopRural: 46,
    nrComunidadesQuilombolas: 0, popQuilombolas: 23,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 171, mortalidadeCronicas: 31, mortalidadeCausasExternas: 14,
    violenciaDomestica: 44, violenciaLGBT: 4, obitosMaternosDec: 1, obitosMulheresFerteis: 7,
    mortalidadeInfantilFetal: 1, mortesTransito: 10, violenciaInterpessoal: 34,
    acidenTrabalho: 5, acidenTrabalhoBio: 2,
    dengue: 6, sarampRubeola: 0, esquistossomose: 0, sifilis: 3, sifiliGestante: 1,
    hanseniase: 5, tuberculose: 2, hipertensao: 4476, taxaPrevalenciaHipertensao: 18.77, diabetes: 2108, taxaPrevalenciaDiabetes: 8.84,
  },
  {
    id: "terezinha", nome: "Terezinha", codigoIBGE: 2615102,
    idh: 0.545, pibPerCapita: 10463.31, atividadeEconomica: "Agropecuária",
    saneamentoAdequado: 43.2, receitaSaude: 18.62, despesaHabitante: 6875.57,
    analfabetismo: 28.0, extremaPobreza: 26.1, populacaoTotal: 6513,
    popBranca: 2292, popPreta: 359, popAmarela: 7, popParda: 3845, popIndigena: 8,
    popUrbana: 3273, pctPopUrbana: 50, popRural: 3240, pctPopRural: 50,
    nrComunidadesQuilombolas: 0, popQuilombolas: 14,
    comunidadesIndigenas: "",
    comunidadesCredenciadas: "",
    obitosTotal: 51, mortalidadeCronicas: 10, mortalidadeCausasExternas: 5,
    violenciaDomestica: 5, violenciaLGBT: 1, obitosMaternosDec: 0, obitosMulheresFerteis: 1,
    mortalidadeInfantilFetal: 0, mortesTransito: 3, violenciaInterpessoal: 35,
    acidenTrabalho: 16, acidenTrabalhoBio: 0,
    dengue: 7, sarampRubeola: 0, esquistossomose: 0, sifilis: 0, sifiliGestante: 1,
    hanseniase: 1, tuberculose: 1, hipertensao: 1723, taxaPrevalenciaHipertensao: 26.45, diabetes: 621, taxaPrevalenciaDiabetes: 9.53,
  },
];

export const getMunicipioById = (id: string) =>
  municipiosVGeres.find((m) => m.id === id);

// PIB per capita atualizado automaticamente (scripts/fetch-ibge.mjs); sem dado, fica o valor acima
for (const m of municipiosVGeres) {
  const v = (ibge.pib as Record<string, number>)[String(m.codigoIBGE).slice(0, 6)];
  if (v) m.pibPerCapita = v;
}
