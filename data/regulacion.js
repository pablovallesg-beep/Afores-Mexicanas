// Marco legal y límites de inversión.
// Fuentes principales:
//   LSAR, última reforma DOF 14-11-2025: https://www.diputados.gob.mx/LeyesBiblio/pdf/LSAR.pdf
//   CUF (Disposiciones de carácter general en materia financiera), compilada al 22-05-2024
//   CONSAR, Informe al Congreso 4T25, cuadro 3-1 (límites vigentes a dic-2025)
// Ojo: la numeración de la CUF puede haber cambiado con la reforma del 21-07-2025.
window.AFORES = window.AFORES || {};

AFORES.regulacion = {
  fuentes: {
    lsar: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LSAR.pdf",
    cuf: "https://www.consar.gob.mx/gobmx/recursos/INAI/Normas/CUF%20COMPILADA%2020240522.pdf",
    informe4t25: "https://www.gob.mx/cms/uploads/attachment/file/1059629/6.4_INFORME_TRIMESTRAL_4T25_Com_JM.pdf",
    informe1t26: "https://www.gob.mx/cms/uploads/attachment/file/1081744/INFORME_TRIMESTRAL_1T26.pdf",
    limites: "https://www.consar.gob.mx/gobmx/Aplicativo/Limites_Inversion/"
  },

  autoridades: [
    { quien: "Junta de Gobierno de CONSAR", rol: "Emite el régimen de inversión, previa opinión favorable del CCV. Autoriza AFOREs y SIEFOREs, puede intervenirlas y tiene facultades extraordinarias para ajustar el régimen tras minusvalías. La preside el titular de SHCP; también la integran el gobernador de Banxico, los presidentes de CNBV y CNSF y representantes de trabajadores y patrones.", ref: "LSAR 7, 8-IV, 44 Bis" },
    { quien: "CONSAR (órgano)", rol: "Fija el régimen oyendo a Banxico, CNBV y el CCV. Puede prohibir valores que considere muy riesgosos y ordenar rebalanceos de cartera, oyendo al CAR.", ref: "LSAR 43" },
    { quien: "Comité Consultivo y de Vigilancia (CCV)", rol: "19 miembros: trabajadores, patrones, SHCP, STPS, IMSS, ISSSTE, INFONAVIT y Banxico. Opina sobre el régimen y aprueba los nombramientos de consejeros independientes y contralores normativos.", ref: "LSAR 15, 16" },
    { quien: "Comité de Análisis de Riesgos (CAR)", rol: "Integrado por CONSAR, SHCP, Banxico, CNBV y CNSF. Fija criterios de riesgo de crédito y de elegibilidad de vehículos, mandatarios, custodios e índices. Puede ajustar el límite de DCVaR (diferencial de VaR condicional).", ref: "LSAR 45" },
    { quien: "Comité de Valuación", rol: "Lo preside la CNBV. Fija los criterios de valuación.", ref: "LSAR 46" },
    { quien: "Banxico", rol: "Autoriza derivados, reporto, préstamo de valores y endeudamiento de las SIEFOREs.", ref: "LSAR 48-VI, VII, IX" },
    { quien: "SHCP", rol: "Preside la Junta de Gobierno y nombra al presidente de CONSAR.", ref: "LSAR 7, 10" }
  ],

  gobierno: [
    { organo: "Consejo de Administración", quien: "Al menos 5 consejeros, 2 o más independientes. Sesiona cada trimestre y requiere a un independiente presente.", decide: "Contratos con partes relacionadas, prospectos y sus cambios, programa de autorregulación. Para eso necesita mayoría más el voto de los independientes.", ref: "LSAR 29, 49" },
    { organo: "Comité de Inversión", quien: "Al menos 5: un independiente, el director general, un consejero no independiente y el responsable de inversiones. Sesiona cada mes con 80% de quórum.", decide: "Estrategia, asset mix y trayectoria. Nombra operadores y custodios. Aprueba políticas de mercados, contrapartes, intermediarios y plataformas, y aprueba inversiones en fondos, estructurados y componentes de renta variable. Es la puerta de entrada de un bróker.", ref: "LSAR 42; CUF 20–23, 29–31, 36, 45" },
    { organo: "Comité de Riesgos Financieros", quien: "Director general, responsable de riesgos, un independiente y un no independiente. Sesiona cada mes.", decide: "Límites prudenciales por activo, emisor y contraparte; apalancamiento y colaterales; metodologías de valuación y atribución.", ref: "LSAR 42 bis; CUF 3, 5, 7" },
    { organo: "UAIR (Unidad de Administración Integral de Riesgos)", quien: "Solo personal de la AFORE, independiente del área de inversiones.", decide: "Mide y vigila el riesgo a diario y reporta al Comité de Riesgos, al de Inversión, al director general y al contralor normativo.", ref: "CUF 8–12" },
    { organo: "Contralor Normativo", quien: "Lo nombra la asamblea de accionistas y solo reporta al consejo y a la asamblea.", decide: "Vigila los conflictos de interés. Tiene voz sin voto en los comités. Encarga un estudio independiente de precios con partes relacionadas.", ref: "LSAR 30, 64 bis/ter; CUF 47, 69" }
  ],

  // Límites máximos (% del activo total) por SIEFORE Básica Generacional, valores a dic-2025.
  // Los límites bajan cada trimestre conforme el cohorte se acerca al retiro.
  limites: {
    corte: "dic-2025 (vigentes desde el 28-oct-2024)",
    siefores: ["Inicial", "95-99", "90-94", "85-89", "80-84", "75-79", "70-74", "65-69", "60-64", "Pensiones"],
    filas: [
      { clase: "Renta variable (nacional + internacional)", v: [60.00, 59.77, 57.93, 55.58, 52.64, 48.58, 42.27, 32.18, 17.08, 15.00] },
      { clase: "Estructurados (CKD/CERPI)", v: [30.00, 30.00, 29.78, 28.28, 26.43, 22.61, 18.79, 14.97, 11.15, 10.00] },
      { clase: "Instrumentos en divisas", v: [35.00, 34.95, 34.52, 33.97, 33.27, 32.20, 30.09, 26.75, 21.06, 20.00] },
      { clase: "Bursatilizados", v: [40.00, 39.80, 37.95, 35.41, 32.55, 29.73, 26.06, 22.70, 20.47, 20.00] },
      { clase: "FIBRAs y vehículos inmobiliarios", v: [12.50, 12.50, 12.50, 12.50, 12.50, 12.18, 10.04, 7.89, 5.75, 5.00] },
      { clase: "DCVaR (diferencial de VaR condicional)", v: [1.30, 1.30, 1.27, 1.23, 1.15, 1.00, 0.74, 0.47, 0.19, 0.10] }
    ],
    fuente: "CONSAR, Informe al Congreso 4T25, cuadro 3-1 (CONSAR lo llama \"explicativo, no normativo\")"
  },

  limitesUniformes: [
    { limite: "Valores extranjeros", valor: "20%", nota: "Igual para todas las SIEFOREs. Lo fija la propia ley (LSAR 48-XI) y lo que se tiene vía mandatos cuenta. Uso actual: ~14.4–14.9%, o sea quedan ~5 pp de holgura." },
    { limite: "Mercancías", valor: "5%", nota: "Normalmente vía ETFs." },
    { limite: "Deuda del Gobierno Federal", valor: "100%", nota: "Sin límite." },
    { limite: "Protección inflacionaria", valor: "mínimo 51%", nota: "Solo SB Pensiones. Explica la demanda de Udibonos." },
    { limite: "Coeficiente de liquidez", valor: "80%", nota: "En activos de alta calidad." },
    { limite: "Error de seguimiento", valor: "5%", nota: "Desviación contra la trayectoria." },
    { limite: "Emisoras mexicanas fuera del índice del Comité de Inversión", valor: "4% del límite de RV", nota: "Desde el 1-ago-2025. Una emisora chica fuera del índice tiene un techo muy bajo." }
  ],

  concentracion: [
    { exposicion: "Un solo emisor nacional", generacionales: "5% (mxBBB a AAA); 1% (mxBB+ a mxBBB-)", pensiones: "5% (mxA- a AAA)" },
    { exposicion: "Empresas Públicas del Estado (Pemex, CFE)", generacionales: "10%", pensiones: "10%" },
    { exposicion: "Un solo emisor extranjero", generacionales: "5% (BBB- a AAA)", pensiones: "5% (BBB+ a AAA)" },
    { exposicion: "Una misma emisión", generacionales: "máx(35%, 120 mn UDIs), sumando todas las SIEFOREs de la AFORE", pensiones: "igual" },
    { exposicion: "FIBRA o vehículo, por emisor", generacionales: "2%", pensiones: "—" },
    { exposicion: "Estructurado, por emisor", generacionales: "3%", pensiones: "—" },
    { exposicion: "Deuda subordinada / híbrida", generacionales: "1% / 2%", pensiones: "no permitida" },
    { exposicion: "Partes relacionadas entre sí", generacionales: "15%", pensiones: "15%" },
    { exposicion: "Emisor con nexo patrimonial con la AFORE", generacionales: "5% (CONSAR puede subirlo a 10%)", pensiones: "igual" },
    { exposicion: "Intermediario con nexo patrimonial", generacionales: "0%: no le pueden comprar papel ni operar con él", pensiones: "0%" }
  ],

  // Reglas que afectan directamente a una casa de bolsa.
  reglasBroker: [
    { regla: "Intermediario elegible", texto: "Basta con estar regulado y supervisado en un \"País Elegible para Inversiones\". No hay preferencia por casas de bolsa mexicanas.", ref: "CUF 2-XXII, 58" },
    { regla: "Mejor ejecución", texto: "El Manual de Inversión fija el número mínimo de cotizaciones, los tiempos para cotizar y para asignar, las reglas para paquetes y órdenes ciegas, y la evidencia del mejor precio. El bróker que no da evidencia de ejecución estorba.", ref: "CUF 52, 59, 61" },
    { regla: "Bloques y dark pools", texto: "Las órdenes de concertación en paquete (block trades) y las órdenes ciegas están reconocidas. El Comité de Inversión aprueba su política.", ref: "CUF 24" },
    { regla: "Prohibición con su propio grupo", texto: "La SIEFORE no puede operar con intermediarios ligados a su AFORE, y sus mandatarios tampoco. Leída la regla, eso significa por ejemplo que XXI Banorte no puede usar a Casa de Bolsa Banorte (interpretación propia; confirmar con cumplimiento). Para cada AFORE, los brókers independientes o de otros grupos son la única opción local.", ref: "CUF 67-II, 68" },
    { regla: "Colocaciones con sindicato ligado", texto: "No puede entrar a OPIs ni colocaciones primarias donde participe un banco o casa de bolsa de su grupo. En deuda privada hay excepción si el sindicato tiene al menos 2 casas de bolsa no ligadas y lo aprueba el consejo con independientes.", ref: "CUF 67-IV, V" },
    { regla: "Custodio internacional", texto: "Un único custodio internacional para lo que la SIEFORE opera por cuenta propia, conectado a los sistemas de CONSAR antes de operar. Como ya lo pagan, comprar directo en el extranjero no les cuesta custodia adicional.", ref: "CUF 113–121" },
    { regla: "Mandatarios", texto: "El Comité de Inversión aprueba el contrato, con mayoría de independientes, previo RFP, opinión legal y aviso a CONSAR. El mandatario opera con su propia mesa global, así que esos flujos no pasan por México.", ref: "CUF 105–112" },
    { regla: "Acciones extranjeras individuales", texto: "Permitidas desde el DOF del 7-sep-2020 (países del Grupo I). Quien selecciona necesita 10 años de experiencia, o 5 años más certificación.", ref: "CUF (reforma 2020)" },
    { regla: "Derivados", texto: "Solo en bolsas de países elegibles, o OTC con ISDA y CSA y contrapartes con calificación. Requieren la no objeción de CONSAR.", ref: "CUF 122–130" }
  ],

  reformas: [
    { fecha: "25-oct-2024", cambio: "Régimen de inversión: estructurados de 20% a 30%, FIBRAs a 12.5%, límite de divisas con trayectoria, más DCVaR para cohortes jóvenes y la figura de \"Emisiones Simplificadas\".", url: "https://expansion.mx/economia/2024/10/28/nuevas-reglas-de-inversion-afores" },
    { fecha: "21-jul-2025", cambio: "CUF: reglas para Emisiones Simplificadas; para estructurados, subcomités especializados, políticas de desinversión, métricas TIR/DPI/PME y límites por proyecto y por administrador.", url: "https://sidof.segob.gob.mx/notas/docFuente/5763403" },
    { fecha: "1-ago-2025", cambio: "\"Empresas Públicas del Estado\" reemplaza a EPE; tope de 4% para emisoras mexicanas fuera del índice; tope de 51% para financiar emisoras listadas vía estructurados.", url: "https://sidof.segob.gob.mx/notas/docFuente/5764410" },
    { fecha: "4-nov-2025", cambio: "Nueva definición de deuda extranjera: la bursatilización con más de 20% de flujos externos cuenta como extranjera, y la deuda con garantía expresa del Gobierno Federal queda fuera. SB Pensiones solo puede tener FIBRAs vía vehículos.", url: "https://sidof.segob.gob.mx/notas/docFuente/5771761" },
    { fecha: "9-abr-2026", cambio: "Ley de Fomento a la Inversión en Infraestructura Estratégica, ligada al Plan 2026–30 (~US$314.8 mil mn). Usa CKD, CERPI y FIBRA-E. No cambia los límites de las SIEFOREs, y AMAFORE subraya que no obliga a invertir.", url: "https://expansion.mx/economia/2026/04/09/afores-explican-impacto-nueva-ley-de-infraestructura" },
    { fecha: "2026, otras", cambio: "Reglas del IRN (DOF 2-sep-2026) y reglas operativas (DOF 3-dic-2026). No se encontró ninguna reforma al régimen de inversión en 2026.", url: "" }
  ],

  siefores: {
    texto: "Desde dic-2019 hay 10 SIEFOREs Básicas Generacionales (fondos de fecha objetivo). Cada trabajador se queda de por vida en la de su año de nacimiento y es el fondo el que reduce su riesgo con la edad: sus límites bajan cada trimestre. Ya no existe el traspaso masivo de cuentas por cumpleaños que había con las SB1 a SB4. Las SIEFOREs Adicionales (ahorro voluntario, por ejemplo SURA AV1–AV3) cobran lo mismo que las básicas desde 2022. El saldo voluntario era de 354,262 mdp en may-2026.",
    lista: ["Básica Inicial", "95-99", "90-94", "85-89", "80-84", "75-79", "70-74", "65-69", "60-64", "Básica de Pensiones (SB0)"]
  },

  divulgacion: [
    { que: "Prospecto de información", detalle: "CONSAR lo autoriza antes de publicarse. Trae políticas, riesgos, comisiones, trayectoria y, en un anexo, los límites prudenciales del Comité de Riesgos. Ahí están los criterios para elegir gestores (ej. XXI Banorte pide 10+ años de experiencia y US$50 mil mn de AUM).", ref: "LSAR 47 bis; CUF 175–181, Anexo P" },
    { que: "Folleto explicativo", detalle: "Se actualiza cada trimestre (mar, jun, sep, dic) con composición, trayectoria contra posición real, desviación y error de seguimiento.", ref: "CUF 175, Anexo Q" },
    { que: "Envíos a CONSAR", detalle: "Diarios, a través de custodios e Indeval (Circular 19-8 y modificaciones). Más un reporte anual de sustentabilidad.", ref: "CUF 109, 121, 66 quinquies" },
    { que: "Informe trimestral al Congreso", detalle: "Carteras, valores extranjeros por SIEFORE, país y divisa, rendimientos, comisiones y minusvalías.", ref: "LSAR 5-XIII" }
  ]
};
