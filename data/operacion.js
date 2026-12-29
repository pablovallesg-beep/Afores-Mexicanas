// Cómo se mueven, qué publican y cómo servirlas.
window.AFORES = window.AFORES || {};

AFORES.operacion = {
  // Calendario de publicaciones: qué sale, cada cuánto y dónde.
  publicaciones: [
    { que: "Tenencia de valores gubernamentales por sector (SIEFOREs × Cetes, Bondes, Udibonos, Bonos M)", quien: "Banxico", frecuencia: "Semanal (jueves)", rezago: "~1 semana", url: "https://www.banxico.org.mx/valores/portada_tenencia_gub.html", uso: "La señal más rápida que hay de qué compran o venden. Serie desde 1999." },
    { que: "SISET: recursos, cartera por SIEFORE, traspasos, cuentas, comisiones y rendimientos", quien: "CONSAR", frecuencia: "Mensual", rezago: "2–6 semanas", url: "https://www.consar.gob.mx/gobmx/aplicativo/siset/Enlace.aspx", uso: "Composición por AFORE y por SIEFORE. Base del tablero." },
    { que: "IRN (Indicador de Rendimiento Neto)", quien: "CONSAR", frecuencia: "Mensual", rezago: "~2 semanas", url: "https://www.gob.mx/consar", uso: "El marcador que persiguen: define traspasos e imagen." },
    { que: "Retiros por desempleo, aportaciones, minusvalías (comunicados)", quien: "CONSAR / prensa", frecuencia: "Mensual", rezago: "~2 semanas", url: "https://www.gob.mx/consar/prensa", uso: "Liquidez que sale y contexto de mercado." },
    { que: "Informe trimestral al H. Congreso", quien: "CONSAR", frecuencia: "Trimestral", rezago: "~8 semanas", url: "https://www.gob.mx/consar", uso: "Valores extranjeros por país y divisa, límites vigentes y detalle por SIEFORE." },
    { que: "Folleto explicativo de cada SIEFORE", quien: "Cada AFORE", frecuencia: "Trimestral (mar, jun, sep, dic)", rezago: "Variable", url: "", uso: "Trayectoria contra posición real: quién está lejos de su meta y va a rebalancear." },
    { que: "Prospecto de información", quien: "Cada AFORE (autoriza CONSAR)", frecuencia: "Cuando cambia", rezago: "", url: "", uso: "Criterios para elegir gestores, contrapartes y vehículos. Léelo antes de ir a una AFORE." },
    { que: "Estados financieros y carteras de cada SIEFORE", quien: "Cada AFORE", frecuencia: "Trimestral / mensual", rezago: "Variable", url: "https://www.xxi-banorte.com/wp-content/themes/banorte-xxi/assets/inv-pdfs/Estados/2026/1/XXINTEA.pdf", uso: "Posiciones por emisión y ETFs concretos." },
    { que: "Comisiones del año siguiente", quien: "Junta de Gobierno CONSAR", frecuencia: "Anual (noviembre)", rezago: "", url: "https://www.gob.mx/consar/prensa/nueva-reduccion-de-las-comisiones-de-las-afores-para-2027", uso: "Presión de costos del año que viene." },
    { que: "Reportes trimestrales de Grupo BMV", quien: "BMV", frecuencia: "Trimestral", rezago: "~4 semanas", url: "https://www.bmv.com.mx", uso: "Volumen del SIC y custodia en Indeval." }
  ],

  // Cómo entra y sale el dinero.
  flujos: [
    { evento: "Aportaciones IMSS (RCV)", cuando: "Bimestral: el patrón paga a más tardar el día 17 de ene, mar, may, jul, sep y nov", efecto: "Entra caja en los días siguientes. El día exacto de liquidación a las AFOREs (vía Procesar) no está documentado en público. 3T25: 470 mil mdp en el trimestre.", tipo: "documentado + supuesto" },
    { evento: "Aportaciones ISSSTE y voluntarias", cuando: "Mensual / continuo", efecto: "Menor (3T25: ISSSTE 37.8, voluntario 31.1 mil mdp).", tipo: "documentado" },
    { evento: "Aumento de la cuota patronal CEAV", cuando: "Cada 1 de enero hasta 2030", efecto: "Escalón de flujo nuevo cada año: la aportación total pasa de 6.5% a 15%.", tipo: "documentado" },
    { evento: "Retiros por desempleo", cuando: "Continuo", efecto: "Récord en 2026: 45.6 mil mdp en ene–nov (+26% real). Sale liquidez.", tipo: "documentado" },
    { evento: "Traspasos entre AFOREs", cuando: "Continuo", efecto: "1.58 mn de cuentas y 320 mil mdp en ene–sep 2025. La AFORE que pierde vende y la que gana compra. CONSAR los ha frenado en momentos de volatilidad.", tipo: "documentado" },
    { evento: "Bajada de riesgo generacional", cuando: "Trimestral (al moverse los límites)", efecto: "Gradual, no de golpe: las SIEFOREs de cohortes mayores reducen RV y estructurados en cada escalón. Rebalanceos chicos pero predecibles.", tipo: "documentado" },
    { evento: "Asignación de cuentas", cuando: "Eventos puntuales", efecto: "Oct-2026: 9.4 mn de cuentas no asignadas (>121 mil mdp) pasaron a XXI Banorte.", tipo: "documentado" },
    { evento: "Fondo de Pensiones para el Bienestar", cuando: "Anual", efecto: "Saca los saldos de cuentas inactivas de personas de 70+ (5,559 mdp en el 1S-2026). Marginal.", tipo: "documentado" }
  ],

  // Cómo piensan: los incentivos que explican su conducta.
  mentalidad: [
    { idea: "Viven del IRN y de no quedar últimas", texto: "El IRN se mide en ventanas largas y los trabajadores (y los promotores) se cambian a las de mayor IRN. Por eso el riesgo real no es rendir poco, es rendir distinto al grupo. De ahí el comportamiento de manada: salvo Coppel, todas tienen 45–60% en gubernamental." },
    { idea: "Ingreso topado, costo bajo la lupa", texto: "La comisión baja cada año por ley (0.81% → 0.53%). El margen se defiende con escala y con costos. Pagan por ejecución solo lo que pueden justificar ante el Comité de Inversión y el contralor." },
    { idea: "Horizonte largo de verdad", texto: "No venden en minusvalías: en 2022 aguantaron una pérdida récord y en mar-2026 un mes de -417 mil mdp. Su pasivo es a décadas y por eso compran el largo y el real (Udibonos)." },
    { idea: "Todo pasa por comité", texto: "Un bróker, una contraparte, un mandato, un CKD/CERPI o un derivado nuevo necesita aprobación del Comité de Inversión o del de Riesgos, con voto de independientes. Los ciclos de venta son largos y documentales." },
    { idea: "Les sobra dinero y les falta oferta local", texto: "La deuda privada nacional pasó de 18% a 11% por falta de emisiones. Entran a 50% de las OPIs y absorben casi todos los CKD/CERPI. Quien trae papel nuevo y elegible tiene su atención." },
    { idea: "El límite de 20% en extranjero muerde", texto: "Usan ~14.4–14.9%. Esa holgura (~5 pp, unos 450 mil mdp) es la frontera de crecimiento del extranjero. Si la ley sube el límite, el SIC y la ejecución directa compiten por un flujo enorme." },
    { idea: "Presión política", texto: "Plan de infraestructura 2026–30, el Fondo de Pensiones para el Bienestar, reformas a la LSAR. La ley de infraestructura no las obliga a invertir, pero sí espera que lo hagan." }
  ],

  // Oportunidades para una casa de bolsa mexicana.
  servir: [
    { linea: "Deuda gubernamental (Udibonos y Bonos M)", porque: "51% de la cartera y 58% de los Udibonos en circulación. Es el negocio más grande y más recurrente.", como: "Liquidez en bloques de largo plazo, cotizar rápido y con evidencia (lo exige la regla de mejor ejecución), ideas de switches y valor relativo de la curva real, y préstamo de valores." , prioridad: "alta" },
    { linea: "Originación local: deuda privada, OPIs, FIBRAs", porque: "Les falta oferta y la regla les impide comprar si el sindicato es de su propio grupo.", como: "Ser el colocador no ligado que necesitan. Llevarles emisiones simplificadas o corporativos nuevos que encajen en los límites de 5% por emisor y 35% por emisión.", prioridad: "alta" },
    { linea: "CKD / CERPI e infraestructura", porque: "8.1% de los activos con un límite de 30%. El 10% adicional es local y viene el Plan de Infraestructura 2026–30.", como: "Estructurar, colocar y dar seguimiento (TIR/DPI/PME ahora son obligatorios), y armar secundarios.", prioridad: "alta" },
    { linea: "Acciones locales: bloques y research", porque: "Desde ago-2025, lo que está fuera del índice de su comité tiene tope de 4% del límite de RV.", como: "Bloques en BMV/BIVA, acceso corporativo, research de emisoras del índice y argumentos para que una emisora entre al índice del comité.", prioridad: "media" },
    { linea: "FX y derivados", porque: "88% de la RV internacional está en USD y hay que cubrirla y rebalancearla.", como: "Forwards USD/MXN, swaps TIIE, futuros MexDer, coberturas de duración. Contratos ISDA/CSA listos y aprobados por su Comité de Riesgos.", prioridad: "media" },
    { linea: "RV internacional (el SIC)", porque: "Es la clase que más crece, pero también donde más fácil es saltarse a un bróker local.", como: "Competir de frente: costo total (BMV + Indeval + FX) contra su alternativa directa, tarifa institucional, algoritmos o VWAP con el corresponsal y reporte de ejecución. O ser su puente con un bróker global.", prioridad: "media" },
    { linea: "Inteligencia de flujos", porque: "Banxico publica cada semana qué tienen y CONSAR cada mes. Casi nadie lo junta en un solo lugar.", como: "Un reporte para cada AFORE: dónde está frente a sus límites, su trayectoria y sus pares; quién se acerca a qué límite; quién va a recibir caja.", prioridad: "alta" }
  ],

  // Preguntas para la primera reunión con una AFORE.
  preguntas: [
    "¿Quién es su custodio internacional y con qué brókers globales operan RV internacional?",
    "¿Qué parte de su RV internacional va por mandato, por ETF directo, por ETF vía SIC y por acciones individuales?",
    "¿Cuántas cotizaciones pide su Manual de Inversión por operación, y en qué formato quieren la evidencia de mejor ejecución?",
    "¿Qué contrapartes tienen aprobadas el Comité de Inversión y el de Riesgos, y cómo se da de alta una nueva?",
    "¿Qué índice usa su Comité para la renta variable local?",
    "¿Qué tan cerca están de sus límites por SIEFORE (RV, estructurados, extranjero)?",
    "¿Qué tipo de originación local les falta: plazo, sector, calificación?",
    "¿Qué tan lejos están de su trayectoria objetivo según el último folleto?"
  ]
};
