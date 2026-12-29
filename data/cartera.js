// Composición de cartera, tenencia de bonos e instrumentos.
// Investigación al 28-dic-2026. Las cifras de 2026 vienen de prensa que cita a CONSAR: confirmar en SISET.
window.AFORES = window.AFORES || {};

AFORES.cartera = {
  // % de activos netos, a valor de mercado.
  sistema: {
    columnas: ["sep-2019", "sep-2025", "oct-2026"],
    filas: [
      { clase: "Deuda gubernamental", v: [54.7, 51.5, 51.0] },
      { clase: "Renta variable internacional", v: [11.9, 13.1, 14.7] },
      { clase: "Deuda privada nacional", v: [18.0, 12.1, 11.1] },
      { clase: "Estructurados (CKD + CERPI)", v: [6.0, 7.9, 8.1] },
      { clase: "Renta variable nacional", v: [5.6, 6.8, 6.9] },
      { clase: "FIBRAs", v: [2.5, 3.0, 3.1] },
      { clase: "Mercancías", v: [0.2, 1.2, null] },
      { clase: "Deuda internacional", v: [1.0, 0.6, null] }
    ],
    fuentes: [
      "sep-2019: https://gaceta.diputados.gob.mx/Gaceta/64/2019/nov/Consar-20191126.pdf",
      "sep-2025: CONSAR, Informe al Congreso 3T25, cuadro 3-2",
      "oct-2026: https://elceo.com/mercados/afores-diversifican-inversiones-fibras-ckds-cerpis-ganan-terreno/"
    ],
    nota: "El resto, hasta 100%, son derivados, reportos y depósitos (3.8% en sep-2025). En oct-2026 los estructurados se dividen en CERPI 5.9% y CKD 2.2%."
  },

  lecturas: [
    "La deuda gubernamental se mantiene estable en torno a 51%. Es el ancla de la cartera.",
    "La deuda privada nacional cayó de 18% a 11%: el mercado corporativo local no ha ofrecido suficiente oferta.",
    "Los alternativos (CKD + CERPI + FIBRA) subieron de 8.5% a 11.2%, y dentro de ellos el CERPI desplazó al CKD.",
    "La renta variable internacional subió a 14.7% y es la clase que más crece. En el 1S-2026 generó 46.7% de las ganancias del sistema.",
    "El plazo promedio ponderado subió de 10.5 años (mar-24) a 11.3 años (~feb-26), contra 7.6 años de la deuda federal. Compran el largo."
  ],

  // % de activos, sep-2026. null = sin dato.
  porAfore: {
    corte: "sep-2026",
    columnas: ["Gubernamental", "RV total", "RV internacional", "Privada nacional", "Estructurados"],
    filas: [
      { afore: "Profuturo", v: [60.37, 19.23, 13.28, null, 4.62], nota: "La más conservadora. Mercancías 2.02%." },
      { afore: "Principal", v: [54.94, 19.30, 13.47, 7.37, 9.16] },
      { afore: "Banamex", v: [53.53, 21.12, null, 11.16, 8.45], nota: "Mercancías 1.95%." },
      { afore: "XXI Banorte", v: [52.39, 20.77, null, 9.21, 7.54], nota: "Mercancías 2.45%." },
      { afore: "Inbursa", v: [51.44, 17.00, 6.86, null, 5.95], nota: "La que menos RV internacional tiene y la que más deuda internacional (7.56%)." },
      { afore: "PensionISSSTE", v: [49.21, 24.85, 16.28, 9.48, 6.90], nota: "FIBRAs 3.64%." },
      { afore: "Invercap", v: [49.03, 22.77, 16.97, 10.29, 8.20] },
      { afore: "SURA", v: [45.69, 22.66, null, 14.02, 9.75] },
      { afore: "Azteca", v: [42.47, 26.75, 19.19, 14.00, 8.01], nota: "La más cargada a acciones y al extranjero." },
      { afore: "Coppel", v: [27.86, null, null, 20.31, 13.50], nota: "La menos gubernamental: FIBRAs 7.32%, estructurados 13.5%, privada 20.3%." }
    ],
    fuente: "https://www.fundssociety.com/es/?p=313019"
  },

  // % de activos, sep-2025.
  porSiefore: {
    corte: "sep-2025",
    columnas: ["Inicial", "95-99", "85-89", "75-79", "65-69", "60-64", "Pensiones"],
    filas: [
      { clase: "Gubernamental", v: [47.5, 46.8, 46.5, 49.2, 56.7, 59.7, 75.3] },
      { clase: "RV internacional", v: [14.2, 14.6, 14.8, 13.9, 11.5, 7.3, 5.5] },
      { clase: "CKD + CERPI", v: [5.0, 6.9, 9.2, 9.6, 6.2, 5.9, 0.5] },
      { clase: "RV nacional", v: [8.2, 8.5, 8.2, 7.3, 5.2, 3.6, 2.0] }
    ],
    fuente: "CONSAR, Informe al Congreso 3T25, cuadro 3-2 (https://cronica.diputados.gob.mx/PDF/66/2025/nov/251125-3.pdf)"
  },

  // Composición completa por SIEFORE, mar-2026 (Informe al Congreso 1T26, cuadro 3-2). % de activos netos.
  porSiefore26: {
    corte: "mar-2026",
    siefores: ["Inicial", "95-99", "90-94", "85-89", "80-84", "75-79", "70-74", "65-69", "60-64", "Pensiones"],
    clases: [
      { clase: "Deuda gubernamental", v: [46.9, 47.2, 46.1, 46.7, 47.9, 49.2, 51.4, 57.4, 60.9, 75.0] },
      { clase: "Privados nacionales", v: [13.9, 13.5, 13.1, 12.5, 12.2, 12.3, 12.2, 11.3, 14.2, 7.8] },
      { clase: "CKD + CERPI", v: [4.8, 7.2, 9.4, 9.8, 10.1, 9.9, 8.5, 6.5, 6.1, 0.5] },
      { clase: "FIBRAs", v: [4.0, 3.6, 3.7, 3.5, 3.3, 3.1, 3.0, 2.9, 3.2, 2.2] },
      { clase: "RV nacional", v: [9.6, 9.3, 9.0, 8.9, 8.5, 7.7, 6.9, 5.5, 3.4, 2.1] },
      { clase: "RV internacional", v: [14.8, 14.4, 14.0, 13.8, 13.0, 12.8, 12.8, 10.9, 6.7, 5.9] },
      { clase: "Deuda internacional", v: [0.3, 0.3, 0.4, 0.4, 0.4, 0.6, 0.9, 1.1, 1.5, 2.3] },
      { clase: "Mercancías y otros", v: [5.6, 4.5, 4.3, 4.3, 4.6, 4.4, 4.4, 4.1, 4.2, 4.1] }
    ],
    fuente: "https://www.gob.mx/cms/uploads/attachment/file/1081744/INFORME_TRIMESTRAL_1T26.pdf"
  },

  // Participación de las SIEFOREs en el saldo en circulación de cada bono. Banxico vía SHCP, 24-abr-2026.
  tenencia: {
    corte: "24-abr-2026",
    filas: [
      { bono: "Udibonos", siefores: 58, circulacion: "4,586 mil mdp", otros: "Aseguradoras 17%, otros 16%, fondos 5%, bancos 3%, extranjeros 1%" },
      { bono: "Bonos M", siefores: 25, circulacion: "", otros: "Extranjeros 27%, otros 21%, bancos 17%, fondos 6%, aseguradoras 4%" },
      { bono: "Cetes", siefores: 13, circulacion: "2,415 mil mdp", otros: "Fondos 26%, otros 34%, bancos 13%, extranjeros 9%" },
      { bono: "Bondes F", siefores: 4, circulacion: "2,522 mil mdp", otros: "Fondos 56%, otros 23%, bancos 15%" }
    ],
    fuente: "https://www.finanzaspublicas.hacienda.gob.mx/work/models/Finanzas_Publicas/docs/ori/Espanol/guias/PPT_Government_Securities_May26.pdf",
    nota: "Porcentajes leídos de gráficas de pastel, así que son aproximados. Sobre el total de valores gubernamentales, las SIEFOREs pasaron de 18.5% (mar-2016) a 26.7% (mar-2026) según Banxico. En mar-2026 vendieron ~US$1.38 mil mn de Bonos M y compraron Udibonos (BBVA Research)."
  },

  instrumentos: [
    { instrumento: "Udibonos", rol: "El activo central: calza con el pasivo, que es inflación más plazo largo. Las SIEFOREs tienen 58% del saldo en circulación.", oportunidad: "Subastas primarias, secundario de largo plazo, switches y análisis de la curva real." },
    { instrumento: "Bonos M", rol: "Duración nominal larga. Tienen 25% del saldo; compiten con los extranjeros.", oportunidad: "Liquidez de bloques, ideas de valor relativo y switches de subasta." },
    { instrumento: "Cetes, Bondes F/G", rol: "Liquidez y colateral de reporto. Peso pequeño.", oportunidad: "Reporto y manejo de caja en días de aportación." },
    { instrumento: "Deuda corporativa y bancaria", rol: "Infraestructura, banca de desarrollo, Pemex/CFE, telecom. Su peso viene cayendo (18% → 11%).", oportunidad: "Originación y colocación. Las SIEFOREs no pueden comprar si el sindicato es de su grupo: ahí entra un colocador externo." },
    { instrumento: "Acciones BMV/BIVA", rol: "6.9% de activos. Se quedaron con 50.6% de las OPIs del 3T25.", oportunidad: "Bloques, ECM, acceso corporativo, research local." },
    { instrumento: "RV internacional (ETFs, índices, mandatos, acciones directas)", rol: "14.7% y la clase que más crece. 56% EUA, 15% índices globales, 88% en USD.", oportunidad: "Aquí es donde el SIC compite contra la ejecución directa (ver la pestaña del SIC)." },
    { instrumento: "FIBRAs y FIBRA E", rol: "Tienen 27.5% del float de las FIBRAs y 53% del de las FIBRA E.", oportunidad: "Colocaciones subsecuentes, bloques, research inmobiliario." },
    { instrumento: "CKDs", rol: "Capital privado e infraestructura local, en fase de salida (2.2% de activos).", oportunidad: "Secundarios y llamadas de capital." },
    { instrumento: "CERPIs", rol: "Sobre todo fondos de fondos y feeders internacionales (5.9% de activos). Ahí está el crecimiento.", oportunidad: "Estructuración y colocación. El límite subió a 30%, pero el 10% adicional es ~80% local." },
    { instrumento: "Mercancías", rol: "Vía ETFs, hasta 5%.", oportunidad: "Acceso a ETFs de oro y commodities." },
    { instrumento: "Derivados (swaps TIIE, forwards FX, futuros)", rol: "Cobertura cambiaria de la parte en USD y manejo de duración. Junto con reportos suman ~3.8%.", oportunidad: "Forwards USD/MXN, swaps TIIE y futuros MexDer." },
    { instrumento: "Reporto y préstamo de valores", rol: "Solo como reportador o prestamista, bajo reglas de Banxico.", oportunidad: "Préstamo de sus Udibonos y Bonos M a mesas que necesitan cubrir cortos." }
  ],

  estructurados: {
    texto: "En oct-2026 había CERPIs por 548 mil mdp (5.9%) y CKDs por 204 mil mdp (2.2%), en total 752 mil mdp (8.1% de los activos). Los compromisos a fin de 2024 eran de US$39.6 mil mn en CERPIs y US$26.7 mil mn en CKDs, equivalentes a 19.9% de los activos. 82% del capital nuevo de los últimos tres años fue a CERPIs (155 de 161 fondos). Las SIEFOREs son prácticamente el único comprador.",
    gestores: "CERPIs: Blackstone, KKR, BlackRock, General Atlantic, Partners Group, HarbourVest, Lock Capital, Capital Global, Hamilton Lane; Blue Owl y Ares están entrando. CKDs: INFRACK, Promecap, Balam.",
    fuente: "https://www.fundssociety.com/es/opinion/nuevo-limite-en-estructurados-alternativos-de-las-afores-hacia-donde-se-inclinara-la-balanza/"
  }
};
