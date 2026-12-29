// Tamaño, estructura y crecimiento del SAR.
// Cada cifra lleva su fecha de corte y su fuente. "estado" distingue lo oficial de lo estimado.
// Investigación al 28-dic-2026. Antes de citar una cifra, revisarla contra CONSAR (SISET).
window.AFORES = window.AFORES || {};

AFORES.mercado = {
  corte: "sep-2026",

  kpis: [
    { id: "aum", etiqueta: "Recursos administrados", valor: "9.08 billones", unidad: "MXN", corte: "sep-2026",
      nota: "+19% a/a a junio (7.52 → 8.95 bn). Ya supera al crédito bancario (8.3 bn).",
      fuente: "https://www.fundssociety.com/es/?p=313019", estado: "prensa citando CONSAR" },
    { id: "pib", etiqueta: "Como % del PIB", valor: "~25%", unidad: "", corte: "jun-2026",
      nota: "23.3% según SHCP (may-26). La diferencia viene de qué PIB usa cada fuente como base.",
      fuente: "https://expansion.mx/economia/2026/07/16/las-afores-administran-8-95-billones-de-pesos-y-ya-superan-al-credito-de-la-banca", estado: "prensa" },
    { id: "cuentas", etiqueta: "Cuentas administradas", valor: "70.4 millones", unidad: "", corte: "1S-2026",
      nota: "~17.4 mn asignadas a una AFORE pero nunca registradas por el trabajador.",
      fuente: "El Financiero / Monitor Afore (1S-2026)", estado: "prensa" },
    { id: "comision", etiqueta: "Comisión máxima 2027", valor: "0.53%", unidad: "", corte: "30-nov-2026",
      nota: "PensionISSSTE 0.52%. Promedio 0.529%. Era ~0.81% en 2021.",
      fuente: "https://www.gob.mx/consar/prensa/nueva-reduccion-de-las-comisiones-de-las-afores-para-2027", estado: "oficial" },
    { id: "rend", etiqueta: "Rendimiento histórico real", valor: "5.04% anual", unidad: "", corte: "may-2026",
      nota: "10.72% nominal desde 1997. ~56% del saldo del sistema son rendimientos acumulados.",
      fuente: "SHCP, mayo 2026 (vía Excélsior)", estado: "oficial" },
    { id: "proy", etiqueta: "Proyección 2030", valor: "12–15.8 billones", unidad: "MXN", corte: "2025–2026",
      nota: "Rango entre CONSAR (12 bn) y AMAFORE (15.8 bn). Ver la pestaña de crecimiento.",
      fuente: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/", estado: "proyección" }
  ],

  // Activos netos del sistema al cierre de cada año, en billones de pesos (10^12).
  aumHistoria: [
    { periodo: "2018", aum: 3.31, estado: "estimado", nota: "US$168.6 mil mn convertidos a 19.65", fuente: "https://www.fundssociety.com/es/opinion/10ychallenge-for-the-mexican-pension-funds-aum/" },
    { periodo: "2020", aum: 4.71, estado: "estimado", nota: "Derivado de 2021 menos el crecimiento anual reportado", fuente: "CONSAR, Informe de labores 2021" },
    { periodo: "2021", aum: 5.24, estado: "oficial", nota: "5,235,892 mdp", fuente: "CONSAR, Informe de labores 2021" },
    { periodo: "2022", aum: 5.22, estado: "oficial", nota: "5,224,293 mdp; 18.84% del PIB. Año de minusvalías", fuente: "https://www.gob.mx/cms/uploads/attachment/file/802074/BP_01_2023__El_SAR_al_cierre_de_2022_VF.pdf" },
    { periodo: "2023", aum: 5.95, estado: "estimado", nota: "+721,681 mdp a/a; nivel aproximado", fuente: "CONSAR BP 12/2023" },
    { periodo: "2024", aum: 6.8, estado: "oficial", nota: "Recursos SAR, cifra redondeada", fuente: "CONSAR, Informe al Congreso 4T24" },
    { periodo: "2025", aum: 8.3, estado: "oficial", nota: "+1.5 bn (+22%); 23.8% del PIB", fuente: "Forbes MX / Mexico Business News citando CONSAR 4T25" },
    { periodo: "sep-26", aum: 9.08, estado: "prensa", nota: "Último total del sistema localizado", fuente: "https://www.fundssociety.com/es/?p=313019" }
  ],

  // Proyecciones de activos (billones de pesos). Ninguna es meta oficial vinculante.
  proyecciones: [
    { fuente: "CONSAR (nov-2025, Encuentro AMAFORE)", corto: "CONSAR 2025", y2030: 12.0, y2040: null, y2050: 30.0, nota: "2050: más de 30 bn y más de 50% del PIB", url: "https://www.tusbuenasnoticias.com/noticias/economia/2025/11/13/53325-afores-mexicanas-alcanzaran-12-billones-de-pesos-en-2030-consar" },
    { fuente: "CONSAR, escenario conservador (ago-2026)", corto: "CONSAR conservador", y2030: 14.1, y2040: 28.6, y2050: 44.7, nota: "Funds Society aclara que no es proyección oficial", url: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/" },
    { fuente: "AMAFORE (jul-2026)", corto: "AMAFORE", y2030: 15.8, y2040: null, y2050: null, nota: "Declaración de Guillermo Zamarripa", url: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/" },
    { fuente: "J.P. Morgan AM (nov-2025)", corto: "J.P. Morgan AM", y2030: 15.45, y2040: null, y2050: null, nota: "Visto vía Funds Society, sin consultar el original", url: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/" },
    { fuente: "BBVA (mar-2023)", corto: "BBVA", y2030: 15.1, y2040: null, y2050: null, nota: "Visto vía Funds Society, sin consultar el original", url: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/" },
    { fuente: "Hanono, base (ago-2026)", corto: "Hanono base", y2030: 15.1, y2040: 40.2, y2050: null, nota: "2035: 24.7 bn", url: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/" },
    { fuente: "Hanono, conservador (ago-2026)", corto: "Hanono conserv.", y2030: 13.4, y2040: 28.9, y2050: null, nota: "2035: 19.6 bn", url: "https://www.fundssociety.com/es/opinion/afores-hacia-2040-de-us500-000-millones-a-mas-de-us15-billones/" }
  ],

  // Las 10 AFOREs. aum en billones de pesos; participación calculada sobre 8.95 bn (jun-2026) salvo nota.
  afores: [
    { afore: "Profuturo", dueno: "Grupo Bal", tipo: "Grupo industrial/asegurador", aum: 1.76, corte: "jun-2026", cuentas: null, nota: "1º en IRN en 8 de 10 SIEFOREs (oct-26). La más conservadora: 60% en deuda gubernamental." },
    { afore: "XXI Banorte", dueno: "GF Banorte", tipo: "Banco", aum: 1.70, corte: "jun-2026", cuentas: null, nota: "Desde oct-2026 es la prestadora de servicios: recibió 9.4 mn de cuentas no asignadas (>121 mil mdp)." },
    { afore: "SURA", dueno: "Grupo Sura (Colombia)", tipo: "Grupo financiero extranjero", aum: 1.46, corte: "jun-2026", cuentas: null, nota: "Ganadora neta de traspasos en 2025 (+17.4 mil mdp)." },
    { afore: "Banamex", dueno: "Grupo Financiero Banamex", tipo: "Banco", aum: 1.30, corte: "jun-2026", cuentas: null, nota: "Junto con XXI Banorte concentra 36% de las utilidades de la industria (ene–oct 2026)." },
    { afore: "Coppel", dueno: "Grupo Coppel", tipo: "Retail", aum: 0.657, corte: "jun-2026", cuentas: 12.1, nota: "Compra Invercap (ago-2026, 4,620 mdp). Combinadas: ~1.0 bn y ~14 mn de cuentas. Falta la autorización de CONSAR." },
    { afore: "Invercap", dueno: "Advent International (62.2%)", tipo: "Private equity", aum: 0.349, corte: "2026", cuentas: 1.9, nota: "En proceso de fusionarse con Coppel." },
    { afore: "PensionISSSTE", dueno: "Gobierno (ISSSTE)", tipo: "Pública", aum: null, corte: "", cuentas: null, nota: "AUM no localizado en esta investigación." },
    { afore: "Inbursa", dueno: "GF Inbursa (Slim)", tipo: "Banco", aum: null, corte: "", cuentas: null, nota: "La de menor renta variable internacional y mayor deuda internacional." },
    { afore: "Principal", dueno: "Principal Financial Group (EUA)", tipo: "Grupo financiero extranjero", aum: null, corte: "", cuentas: null, nota: "AUM no localizado." },
    { afore: "Azteca", dueno: "Grupo Salinas", tipo: "Retail/banco", aum: null, corte: "", cuentas: 17.81, nota: "1ª por número de cuentas. La más cargada a renta variable internacional." }
  ],
  aforesResidual: { etiqueta: "PensionISSSTE + Inbursa + Principal + Azteca", aum: 1.7, nota: "Residual: 8.95 bn menos las seis AFOREs con dato" },
  aforesBase: 8.95,

  comisiones: [
    { anio: 2021, tope: 0.81, nota: "Promedio ~0.808%, sin verificar" },
    { anio: 2022, tope: 0.57, nota: "Primer año con el tope del Art. 37 LSAR" },
    { anio: 2023, tope: 0.566, nota: "Nivel promedio" },
    { anio: 2024, tope: 0.57, nota: "8 AFOREs en 0.57%; Coppel 0.566%; PensionISSSTE 0.53%" },
    { anio: 2025, tope: 0.55, nota: "Promedio del sistema 0.547%" },
    { anio: 2026, tope: 0.54, nota: "PensionISSSTE 0.52%; promedio 0.538%" },
    { anio: 2027, tope: 0.53, nota: "PensionISSSTE 0.52%; promedio 0.529%" }
  ],

  // Cuota patronal de Cesantía y Vejez (CEAV), % del salario base de cotización, por rango salarial.
  // Reforma a la LSS, DOF 16-dic-2020. Sube cada enero.
  ceav: {
    anios: [2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030],
    filas: [
      { rango: "1.00 SM", v: [3.150, 3.150, 3.150, 3.150, 3.150, 3.150, 3.150, 3.150] },
      { rango: "1.01 SM – 1.50 UMA", v: [3.281, 3.413, 3.544, 3.676, 3.807, 3.939, 4.070, 4.202] },
      { rango: "1.51 – 2.00 UMA", v: [3.575, 4.000, 4.426, 4.851, 5.276, 5.701, 6.126, 6.552] },
      { rango: "2.01 – 2.50 UMA", v: [3.751, 4.353, 4.954, 5.556, 6.157, 6.759, 7.360, 7.962] },
      { rango: "2.51 – 3.00 UMA", v: [3.869, 4.588, 5.307, 6.026, 6.745, 7.464, 8.183, 8.902] },
      { rango: "3.01 – 3.50 UMA", v: [3.953, 4.756, 5.559, 6.361, 7.164, 7.967, 8.770, 9.573] },
      { rango: "3.51 – 4.00 UMA", v: [4.016, 4.882, 5.747, 6.613, 7.479, 8.345, 9.211, 10.077] },
      { rango: "4.01 UMA en adelante", v: [4.241, 5.331, 6.422, 7.513, 8.603, 9.694, 10.784, 11.875] }
    ],
    fuente: "https://www.elcontribuyente.mx/2025/11/asi-cambiaran-las-cuotas-patronales-del-imss-en-2026-tablas-y-ajustes-clave/",
    nota: "La tabla viene del transitorio del DOF; se cotejó contra BDO, IDC y El Contribuyente. Aportación total: 6.5% → 15% en 2030. La cuota del trabajador (1.125%) no cambia."
  },

  // Flujos anuales, miles de millones de pesos.
  flujos: [
    { anio: "2022", aportaciones: 336, retirosDesempleo: 23.2, rendimientos: null },
    { anio: "2023", aportaciones: 363, retirosDesempleo: null, rendimientos: null },
    { anio: "2024", aportaciones: 412.5, retirosDesempleo: null, rendimientos: 556.8 },
    { anio: "2025", aportaciones: null, retirosDesempleo: 38.9, rendimientos: 1142 },
    { anio: "2026*", aportaciones: null, retirosDesempleo: 45.6, rendimientos: 718.3 }
  ],
  flujosNota: "2026 = enero a noviembre. Ene–may 2026: 300.9 mil mdp de aportaciones (93% obligatorias). CONSAR (2023) estimaba ~707.8 mil mdp de aportaciones anuales hacia 2030. Retiros por desempleo de 2026: récord, +26% real.",
  flujosFuente: "https://expansion.mx/economia/2026/12/15/retiros-por-desempleo-en-afores-crecen-26-entre-enero-y-noviembre-informo-consar",

  minusvalias: [
    { periodo: "oct-2018", monto: -131, nota: "Aproximado" },
    { periodo: "mar-2020", monto: -120.3, nota: "COVID; -156.5 mil mdp medido sobre inversiones de SIEFOREs" },
    { periodo: "2022 (año)", monto: -215.5, nota: "Récord anual: -4.1% de los activos. No vendieron; esperaron.", url: "https://expansion.mx/economia/2023/01/23/afores-registran-minusvalias-historicas-2022" },
    { periodo: "mar-2026", monto: -417.3, nota: "Conflicto en Medio Oriente; peor mes registrado. En abril recuperaron +347.5 mil mdp.", url: "https://expansion.mx/economia/2026/04/15/conflicto-en-medio-oriente-impacta-a-afores-minusvalias-registran-record-de-417-321-mdp" }
  ],

  // IRN (Indicador de Rendimiento Neto), % nominal, corte oct-2026. Publicado por CONSAR el 13-nov-2026.
  irn: {
    corte: "oct-2026",
    siefores: ["95-99", "85-89", "75-79", "65-69", "60-64", "SB0"],
    filas: [
      { afore: "Profuturo", v: [9.75, 9.68, 9.37, 8.61, 7.92, 7.41] },
      { afore: "XXI Banorte", v: [9.43, 9.05, 8.69, 8.07, 6.95, 7.46] },
      { afore: "SURA", v: [9.24, 9.15, 8.95, 8.40, 7.82, 7.54] },
      { afore: "Inbursa", v: [9.07, 8.94, 8.87, 8.33, 8.13, 7.74] },
      { afore: "Invercap", v: [8.78, 8.66, 8.38, 8.01, 7.23, 7.77] },
      { afore: "Banamex", v: [8.47, 8.65, 8.16, 7.58, 7.00, 6.82] },
      { afore: "Principal", v: [8.14, 8.30, 8.25, 7.73, 7.25, 7.32] },
      { afore: "Azteca", v: [7.98, 7.75, 7.59, 7.56, 7.34, 7.96] },
      { afore: "Coppel", v: [7.77, 7.65, 7.51, 7.33, 7.23, 8.01] },
      { afore: "PensionISSSTE", v: [7.73, 7.41, 7.41, 7.76, 7.35, 7.86] }
    ],
    promedio: [8.69, 8.75, 8.60, 8.09, 7.42, 7.59],
    fuente: "https://www.rankia.mx/blog/mejores-afores/7554957-que-afore-rinde-mas-profuturo-sube-9-75-rendimiento-neto-mejora-10-siefores"
  },

  traspasos: {
    periodo: "ene–sep 2025",
    cuentas: "1.58 millones",
    monto: "320 mil mdp",
    netos: [
      { afore: "Profuturo", neto: 22.4 }, { afore: "SURA", neto: 17.4 },
      { afore: "Azteca", neto: -9.3 }, { afore: "Banamex", neto: -9.6 }, { afore: "Coppel", neto: -17.7 }
    ],
    fuente: "CONSAR, Informe al Congreso 3T25, cuadros 7-2 y 7-3",
    nota: "Mil millones de pesos. Solo se listan las AFOREs con flujo neto relevante."
  },

  fpb: {
    titulo: "Fondo de Pensiones para el Bienestar (2024)",
    texto: "Recibe los saldos de cuentas inactivas de personas de 70+ (IMSS) o 75+ (ISSSTE). Traspaso inicial en jul-2024: 24.2 mil mdp. Traspaso anual en el 1S-2026: 5,559 mdp. Saldo al 29-jun-2026: 61,616 mdp. Es un goteo pequeño frente a 9 bn: no mueve la cartera, pero sí la conversación política.",
    fuente: "https://www.excelsior.com.mx/nacional/fondo-pensiones-para-bienestar-devuelve-5-940-mdp"
  }
};
