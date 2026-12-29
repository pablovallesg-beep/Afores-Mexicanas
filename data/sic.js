// ¿Por qué las AFOREs operarían en el extranjero directo y no por el SIC?
// Cada punto dice si está documentado o si es inferencia nuestra.
window.AFORES = window.AFORES || {};

AFORES.sic = {
  veredicto: "No encontramos evidencia pública de una salida masiva de las AFOREs del SIC. Las reglas les permiten operar directo en el extranjero desde 2019–2022, y el volumen del SIC sigue creciendo, aunque ese crecimiento lo explica el menudeo. Si tu mesa está viendo menos flujo de AFOREs en el SIC, es probable que sea real, pero ni BMV ni CONSAR lo separan por tipo de cliente. Hay que probarlo con datos propios.",

  // Volumen operado en el SIC (Grupo BMV).
  volumen: [
    { periodo: "2025", importe: 7363, cambio: "+27%", participacion: "43%", url: "https://bmv.com.mx/docs-pub/reporteTrimestral/GBMV-doc-BMV_4T25_esp.pdf" },
    { periodo: "9M-2026", importe: 8853, cambio: "+18%", participacion: "45–46%", url: "https://bmv.com.mx/docs-pub/reporteTrimestral/GBMV-doc-BMV_3T26_esp.pdf" },
    { periodo: "3T-2026", importe: 7833, cambio: "+7%", participacion: "", url: "https://bmv.com.mx/docs-pub/reporteTrimestral/GBMV-doc-BMV_3T26_esp.pdf" }
  ],
  volumenNota: "Importe promedio diario operado, en millones de pesos. La participación es la proporción del importe accionario de BMV. Los ingresos de Indeval por operación transfronteriza del SIC cayeron 5% a/a en el 3T26. La custodia de valores SIC en Indeval subió 17% (2.9 bn).",

  // Cómo se llegó aquí: lo que permite operar directo.
  habilitadores: [
    { fecha: "~2011", hecho: "Mandatos con gestores globales. Lo operado por el mandatario sale por su propia mesa, fuera del SIC por construcción.", tipo: "documentado", url: "https://forbes.com.mx/a-donde-va-el-dinero-de-las-afores/" },
    { fecha: "5-ene-2018", hecho: "Se suman los fondos mutuos de gestión activa, sin cambiar los límites.", tipo: "documentado", url: "https://www.gob.mx/consar/prensa/modificaciones-al-regimen-de-inversion-amplian-opciones-de-inversion-y-diversificacion-para-las-afores?idiom=es-MX" },
    { fecha: "18-sep-2019", hecho: "La nueva CUF define al \"Intermediario Financiero\" como cualquier entidad supervisada en un país elegible, no necesariamente mexicana. Reconoce bloques y órdenes ciegas y exige evidencia de mejor ejecución.", tipo: "documentado", url: "https://www.gob.mx/cms/uploads/attachment/file/768164/COMPILACIO_N_20220927.pdf" },
    { fecha: "7-sep-2020", hecho: "Se permite invertir directamente en acciones individuales de emisores extranjeros (Grupo I).", tipo: "documentado", url: "https://www.gob.mx/cms/uploads/attachment/file/768164/COMPILACIO_N_20220927.pdf" },
    { fecha: "2022", hecho: "Fondos mutuos vía plataformas de distribución o directo con la gestora, sin custodio de por medio.", tipo: "documentado", url: "https://www.gob.mx/cms/uploads/attachment/file/768164/COMPILACIO_N_20220927.pdf" },
    { fecha: "2025–2026", hecho: "ETFs activos aprobados en principio. Se esperaba que las primeras compras de 2026 vinieran de AFOREs con custodio en EUA, como Profuturo y XXI Banorte.", tipo: "documentado", url: "https://finance.yahoo.com/news/mexican-etf-market-set-growth-120000392.html" }
  ],

  // Razones, ordenadas por peso estimado.
  razones: [
    { razon: "La comisión topada aprieta el margen", texto: "El tope pasó de ~0.81% en 2021 a 0.53% en 2027. Con ingresos topados, cada punto base de costo de ejecución y custodia que se ahorran va directo a utilidad, y al IRN que define los traspasos.", tipo: "inferencia" },
    { razon: "El costo del SIC se paga dos veces", texto: "Una orden por el SIC va a la casa de bolsa mexicana, de ahí a su corresponsal extranjero, y además paga la cuota de BMV, la transferencia transfronteriza y la custodia de Indeval, y la conversión de divisas. La exención de cuota de Indeval de jun-2025 aplica solo a operaciones de US$5,000 o menos (menudeo). El custodio internacional es obligatorio y ya lo pagan.", tipo: "documentado + inferencia", url: "https://www.bmv.com.mx/docs-pub/SALA_PRENSA/CTEN_BOLE/Grupo%20BMV_Exenta%20tarifas%20en%20el%20SIC%2004.06.25.pdf" },
    { razon: "Mejor ejecución está en la regla", texto: "La CUF les exige documentar la mejor ejecución. Directo tienen VWAP, algoritmos, bloques de riesgo y creación y redención de ETFs con participantes autorizados. Por el SIC, la liquidez sigue estando afuera y la orden la ejecuta un tercero de todos modos.", tipo: "documentado + inferencia" },
    { razon: "Sin ventaja fiscal", texto: "El atractivo del SIC (régimen de 10% de ISR) es para personas físicas. Las SIEFOREs están exentas, así que el SIC no les da beneficio fiscal.", tipo: "inferencia (verificar con fiscalista)" },
    { razon: "Cobertura de instrumentos", texto: "El SIC tiene ~2,130 acciones y ~1,615 ETFs (nov-2025). Los UCITS, ETFs activos y fondos de plataforma muchas veces solo se consiguen directo.", tipo: "documentado + inferencia", url: "https://www.cronista.com/mexico/finanzas-economia/de-microsoft-a-nvidia-citi-casa-de-bolsa-se-aduena-del-apetito-mexicano-por-acciones-de-firmas-extranjeras/" },
    { razon: "Tamaño contra profundidad local", texto: "El mercado mexicano no tiene profundidad para su tamaño (Ernesto O'Farrill, Bursamétrica). Con 14.7% de 9 bn en RV internacional (~1.3 bn), un rebalanceo de 1 pp equivale a ~90 mil mdp.", tipo: "documentado + cálculo", url: "https://www.pensionpolicyinternational.com/mexico-afores-prefieren-invertir-en-eu/" },
    { razon: "Mandatos y fondos", texto: "Lo que se gestiona vía mandato o fondo mutuo nunca pasa por un bróker mexicano.", tipo: "documentado" }
  ],

  // Qué medir para probar la hipótesis.
  medir: [
    "El ticket promedio del SIC: si cae mientras sube el número de operaciones, el institucional se está yendo y el menudeo lo tapa.",
    "Los rankings de casas de bolsa en el SIC (PIP/BMV) a lo largo del tiempo. Citi México tenía ~20% del importe a fin de abril de 2026.",
    "Las líneas de ETF en las carteras mensuales de cada SIEFORE: el mismo ETF puede figurar como valor del SIC o como valor extranjero.",
    "La razón custodia del SIC en Indeval / RV internacional de las AFOREs.",
    "Preguntarle directo a cada AFORE quién es su custodio internacional y con qué brókers globales opera."
  ],

  reaccion: [
    { quien: "BMV", hecho: "Exentó la cuota de Indeval a operaciones SIC menudeo (4-jun-2025), propuso bajar la cuota de conversión (1T25) y lanzó en MexDer futuros y opciones sobre valores del SIC (2T26)." },
    { quien: "BIVA", hecho: "El SIC fue 53.1% de su importe operado a mar-2026. No encontramos recortes de tarifas institucionales." },
    { quien: "AMIB", hecho: "No encontramos nada público." },
    { quien: "Casas de bolsa", hecho: "Alianza VanEck–Finamex (fecha no confirmada). El sistema de Banorte acepta órdenes SIC de institucionales. No encontramos ningún caso documentado de una casa de bolsa mexicana que ofrezca a las AFOREs acceso global directo (DMA) o una alianza con un prime broker." }
  ]
};
