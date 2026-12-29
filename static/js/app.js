// Pinta el tablero a partir de window.AFORES (data/*.js).
(function () {
  const D = window.AFORES;
  const C = window.Charts;
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 2) => n == null ? "s/d" : n.toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });

  function el(tag, props = {}, kids = []) {
    const e = document.createElement(tag);
    for (const k in props) {
      if (k === "class") e.className = props[k];
      else if (k === "text") e.textContent = props[k];
      else e.setAttribute(k, props[k]);
    }
    for (const c of [].concat(kids)) if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    return e;
  }

  // Un enlace solo si la URL es http(s); si no, texto.
  function link(url, text) {
    if (url && /^https?:\/\//.test(url)) return el("a", { href: url, target: "_blank", rel: "noopener" }, text || "fuente");
    return document.createTextNode(url || "");
  }

  // Tabla genérica: cols = [{h, k | f(row), cls}]
  function table(id, cols, rows) {
    const t = $(id);
    t.replaceChildren();
    const thead = el("thead", {}, el("tr", {}, cols.map((c) => el("th", { class: c.cls || "", text: c.h }))));
    const tbody = el("tbody");
    rows.forEach((r, i) => {
      const tr = el("tr");
      cols.forEach((c) => {
        const v = c.f ? c.f(r, i) : r[c.k];
        const td = el("td", { class: c.cls || "" });
        if (v instanceof Node) td.appendChild(v);
        else td.textContent = v == null ? "" : String(v);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    t.append(thead, tbody);
  }

  function tag(tipo) {
    const t = (tipo || "").toLowerCase();
    const cls = t.startsWith("inferencia") ? "tag inf" : t.startsWith("documentado") ? "tag doc" : "tag";
    return el("span", { class: cls, text: tipo });
  }

  // ---------- Pestañas ----------
  const buttons = [...document.querySelectorAll("nav.tabs button")];
  const sections = [...document.querySelectorAll("section.tab")];
  function show(id) {
    if (!sections.some((s) => s.id === id)) id = "resumen";
    sections.forEach((s) => { s.hidden = s.id !== id; });
    buttons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
    C.redrawAll();
  }
  buttons.forEach((b) => b.addEventListener("click", () => { show(b.dataset.tab); window.scrollTo({ top: 0 }); }));

  // ---------- Resumen ----------
  const M = D.mercado;
  $("kpis").replaceChildren(...M.kpis.map((k) => el("div", { class: "card kpi", id: "kpi-" + k.id }, [
    el("div", { class: "lbl", text: k.etiqueta }),
    el("div", { class: "val", text: k.valor + (k.unidad ? " " + k.unidad : "") }),
    el("div", { class: "note", text: k.nota }),
    el("div", { class: "src" }, [`${k.corte} · ${k.estado} · `, link(k.fuente, /^https?:/.test(k.fuente) ? "fuente" : k.fuente)])
  ])));

  C.register(() => C.vbar($("ch-aum"), M.aumHistoria.map((r) => ({
    label: r.periodo, value: r.aum, text: fmt(r.aum, r.aum < 10 ? 2 : 1),
    opacity: r.estado === "estimado" ? 0.45 : 1,
    tip: `${r.periodo}: ${fmt(r.aum)} bn (${r.estado}). ${r.nota}`
  })), { aria: "Activos del sistema por año, en billones de pesos" }));

  C.register(() => {
    const rows = M.afores.filter((a) => a.aum != null).map((a) => ({
      label: a.afore, value: a.aum,
      text: `${fmt(a.aum)} · ${fmt((a.aum / M.aforesBase) * 100, 1)}%`,
      tip: `${a.afore} (${a.dueno}) · ${a.corte}`
    }));
    rows.push({ label: "Otras 4", value: M.aforesResidual.aum, text: `~${fmt(M.aforesResidual.aum, 1)} · ${fmt((M.aforesResidual.aum / M.aforesBase) * 100, 1)}%`, opacity: 0.45, tip: M.aforesResidual.etiqueta + ". " + M.aforesResidual.nota });
    C.hbar($("ch-afores"), rows, { aria: "Activos por AFORE" });
  });

  table("tb-afores", [
    { h: "AFORE", k: "afore" },
    { h: "Dueño", k: "dueno" },
    { h: "Tipo", k: "tipo" },
    { h: "Activos (bn)", cls: "num", f: (r) => r.aum == null ? "s/d" : fmt(r.aum) },
    { h: "Cuentas (mn)", cls: "num", f: (r) => r.cuentas == null ? "s/d" : fmt(r.cuentas, 1) },
    { h: "Qué la distingue", k: "nota" }
  ], M.afores);

  $("mentalidad").replaceChildren(...D.operacion.mentalidad.map((m) => el("div", { class: "card" }, [
    el("h3", { text: m.idea }), el("p", { class: "sub", text: m.texto, style: "margin:6px 0 0" })
  ])));

  // ---------- Crecimiento ----------
  C.register(() => {
    const rows = M.proyecciones.filter((p) => p.y2030 != null)
      .sort((a, b) => b.y2030 - a.y2030)
      .map((p) => ({ label: p.corto || p.fuente, value: p.y2030, text: fmt(p.y2030, 1), tip: p.nota }));
    rows.push({ label: "Hoy (sep-2026)", value: 9.08, text: "9.1", color: "var(--muted)", tip: "Último total del sistema" });
    C.hbar($("ch-proy"), rows, { aria: "Proyecciones de activos a 2030" });
  });

  table("tb-proy", [
    { h: "Fuente", f: (r) => link(r.url, r.fuente) },
    { h: "2030", cls: "num", f: (r) => r.y2030 == null ? "—" : fmt(r.y2030, 1) },
    { h: "2040", cls: "num", f: (r) => r.y2040 == null ? "—" : fmt(r.y2040, 1) },
    { h: "2050", cls: "num", f: (r) => r.y2050 == null ? "—" : fmt(r.y2050, 1) },
    { h: "Nota", k: "nota" }
  ], M.proyecciones);

  $("ceav-nota").replaceChildren(document.createTextNode(M.ceav.nota + " "), link(M.ceav.fuente, "fuente"));
  table("tb-ceav", [{ h: "Salario", k: "rango" }].concat(M.ceav.anios.map((a, i) => ({
    h: String(a), cls: "num", f: (r) => fmt(r.v[i], 3)
  }))), M.ceav.filas);

  C.register(() => C.vbar($("ch-com"), M.comisiones.map((c) => ({
    label: String(c.anio), value: c.tope, text: c.tope.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 3 }) + "%",
    opacity: c.anio === 2021 ? 0.45 : 1, tip: c.nota
  })), { min: 0, max: 0.9, aria: "Comisión máxima por año" }));

  table("tb-flujos", [
    { h: "Año", k: "anio" },
    { h: "Aportaciones", cls: "num", f: (r) => r.aportaciones == null ? "s/d" : fmt(r.aportaciones, 1) },
    { h: "Retiros desempleo", cls: "num", f: (r) => r.retirosDesempleo == null ? "s/d" : fmt(r.retirosDesempleo, 1) },
    { h: "Rendimientos", cls: "num", f: (r) => r.rendimientos == null ? "s/d" : fmt(r.rendimientos, 1) }
  ], M.flujos);
  $("flujos-nota").replaceChildren(document.createTextNode(M.flujosNota + " "), link(M.flujosFuente, "fuente"));

  C.register(() => C.hbar($("ch-minus"), M.minusvalias.map((m) => ({
    label: m.periodo, value: m.monto, text: fmt(m.monto, 1), color: "var(--bad)", tip: m.nota
  })), { aria: "Minusvalías por episodio" }));

  $("fpb").replaceChildren(el("h3", { text: M.fpb.titulo }), el("p", { text: M.fpb.texto }), el("p", { class: "sub" }, [link(M.fpb.fuente, "fuente")]));

  // ---------- Regulación ----------
  const R = D.regulacion;
  $("lim-sub").replaceChildren(document.createTextNode(`% máximo del activo. ${R.limites.corte}. ${R.limites.fuente}. Estos valores se mueven cada trimestre; los vigentes están en `), link(R.fuentes.limites, "CONSAR: límites de inversión"), document.createTextNode("."));
  table("tb-limites", [{ h: "Clase de activo", k: "clase" }].concat(R.limites.siefores.map((s, i) => ({
    h: s, cls: "num", f: (r) => fmt(r.v[i])
  }))), R.limites.filas);

  table("tb-uniformes", [{ h: "Límite", k: "limite" }, { h: "Valor", k: "valor", cls: "num" }, { h: "Qué significa", k: "nota" }], R.limitesUniformes);
  table("tb-conc", [{ h: "Exposición", k: "exposicion" }, { h: "Generacionales", k: "generacionales" }, { h: "SB Pensiones", k: "pensiones" }], R.concentracion);
  table("tb-broker", [{ h: "Regla", k: "regla" }, { h: "Qué dice y qué implica", k: "texto" }, { h: "Ref.", f: (r) => el("span", { class: "ref", text: r.ref }) }], R.reglasBroker);
  table("tb-autoridades", [{ h: "Quién", k: "quien" }, { h: "Rol", k: "rol" }, { h: "Ref.", f: (r) => el("span", { class: "ref", text: r.ref }) }], R.autoridades);
  table("tb-gobierno", [{ h: "Órgano", k: "organo" }, { h: "Quién y qué decide", f: (r) => el("div", {}, [el("div", { class: "sub", text: r.quien, style: "margin:0 0 4px" }), document.createTextNode(r.decide)]) }, { h: "Ref.", f: (r) => el("span", { class: "ref", text: r.ref }) }], R.gobierno);
  $("siefores-texto").textContent = R.siefores.texto;
  $("siefores-lista").replaceChildren(...R.siefores.lista.map((s) => el("li", { text: s })));
  $("reformas").replaceChildren(...R.reformas.map((r) => el("li", {}, [
    el("div", { class: "when", text: r.fecha }), el("div", { text: r.cambio }), r.url ? el("div", { class: "sub", style: "margin:2px 0 0" }, [link(r.url, "fuente")]) : null
  ])));
  table("tb-divulgacion", [{ h: "Qué", k: "que" }, { h: "Detalle", k: "detalle" }, { h: "Ref.", f: (r) => el("span", { class: "ref", text: r.ref }) }], R.divulgacion);

  // ---------- SIC ----------
  const S = D.sic;
  $("sic-veredicto").textContent = S.veredicto;
  C.register(() => C.vbar($("ch-sic"), S.volumen.map((v) => ({
    label: v.periodo, value: v.importe, text: `${v.importe.toLocaleString("es-MX")} (${v.cambio})`,
    tip: v.participacion ? `${v.participacion} del importe accionario de BMV` : "Año contra año"
  })), { aria: "Importe promedio diario del SIC" }));
  $("sic-vol-nota").textContent = S.volumenNota;
  $("sic-hab").replaceChildren(...S.habilitadores.map((h) => el("li", {}, [
    el("div", { class: "when" }, [h.fecha + " ", tag(h.tipo)]), el("div", { text: h.hecho }),
    h.url ? el("div", { class: "sub", style: "margin:2px 0 0" }, [link(h.url, "fuente")]) : null
  ])));
  table("tb-razones", [
    { h: "#", cls: "num", f: (r, i) => String(i + 1) },
    { h: "Razón", f: (r) => el("strong", { text: r.razon }) },
    { h: "Explicación", f: (r) => el("div", {}, [document.createTextNode(r.texto + " "), r.url ? link(r.url, "fuente") : null]) },
    { h: "Tipo", f: (r) => tag(r.tipo) }
  ], S.razones);
  $("sic-medir").replaceChildren(...S.medir.map((m) => el("li", { text: m })));
  table("tb-reaccion", [{ h: "Quién", k: "quien" }, { h: "Qué hizo", k: "hecho" }], S.reaccion);

  // ---------- Cartera ----------
  const K = D.cartera;
  C.register(() => C.groupedH($("ch-comp"), K.sistema.filas.map((f) => f.clase),
    K.sistema.columnas.map((c, j) => ({ name: c, values: K.sistema.filas.map((f) => f.v[j]) })),
    { aria: "Composición de la cartera del sistema" }));
  C.legend($("lg-comp"), K.sistema.columnas);
  $("lecturas").replaceChildren(...K.lecturas.map((l) => el("li", { text: l })), el("li", { class: "sub", text: K.sistema.nota }));

  const maxCol = K.porAfore.columnas.map((_, j) => Math.max(...K.porAfore.filas.map((f) => f.v[j] ?? -1)));
  table("tb-porafore", [{ h: "AFORE", k: "afore" }].concat(K.porAfore.columnas.map((c, j) => ({
    h: c, cls: "num", f: (r) => el("span", { class: r.v[j] === maxCol[j] ? "best" : "", style: r.v[j] === maxCol[j] ? "font-weight:700;color:var(--accent)" : "", text: r.v[j] == null ? "s/d" : fmt(r.v[j]) })
  }))).concat([{ h: "Nota", f: (r) => r.nota || "" }]), K.porAfore.filas);

  table("tb-porsiefore", [{ h: "Clase", k: "clase" }].concat(K.porSiefore.columnas.map((c, j) => ({ h: c, cls: "num", f: (r) => fmt(r.v[j], 1) }))), K.porSiefore.filas);

  C.register(() => C.hbar($("ch-tenencia"), K.tenencia.filas.map((t) => ({
    label: t.bono, value: t.siefores, text: t.siefores + "%", tip: t.otros
  })), { max: 100, aria: "Participación de SIEFOREs en bonos gubernamentales" }));
  $("tenencia-nota").replaceChildren(document.createTextNode(K.tenencia.nota + " "), link(K.tenencia.fuente, "fuente"));

  table("tb-instr", [{ h: "Instrumento", f: (r) => el("strong", { text: r.instrumento }) }, { h: "Para qué lo usan", k: "rol" }, { h: "Dónde entra un bróker", k: "oportunidad" }], K.instrumentos);
  $("estr-texto").textContent = K.estructurados.texto;
  $("estr-gestores").replaceChildren(document.createTextNode(K.estructurados.gestores + " "), link(K.estructurados.fuente, "fuente"));

  // ---------- Flujos ----------
  const O = D.operacion;
  table("tb-pub", [
    { h: "Qué", f: (r) => r.url ? link(r.url, r.que) : document.createTextNode(r.que) },
    { h: "Quién", k: "quien" }, { h: "Frecuencia", k: "frecuencia" }, { h: "Rezago", k: "rezago" }, { h: "Para qué te sirve", k: "uso" }
  ], O.publicaciones);
  table("tb-flujosop", [{ h: "Evento", f: (r) => el("strong", { text: r.evento }) }, { h: "Cuándo", k: "cuando" }, { h: "Efecto", k: "efecto" }, { h: "Tipo", f: (r) => tag(r.tipo) }], O.flujos);

  const I = M.irn;
  $("irn-sub").replaceChildren(document.createTextNode(`% nominal, corte ${I.corte}. En negritas, la mejor de cada SIEFORE. `), link(I.fuente, "fuente"));
  const irnMax = I.siefores.map((_, j) => Math.max(...I.filas.map((f) => f.v[j])));
  table("tb-irn", [{ h: "AFORE", k: "afore" }].concat(I.siefores.map((s, j) => ({
    h: s, cls: "num", f: (r) => el("span", { style: r.v[j] === irnMax[j] ? "font-weight:700;color:var(--accent)" : "", text: fmt(r.v[j]) })
  }))), I.filas.concat([{ afore: "Promedio ponderado", v: I.promedio }]));

  const T = M.traspasos;
  $("trasp-sub").textContent = `${T.periodo}: ${T.cuentas} de cuentas y ${T.monto} cambiaron de AFORE. ${T.nota} ${T.fuente}.`;
  C.register(() => C.hbar($("ch-trasp"), T.netos.map((n) => ({
    label: n.afore, value: n.neto, text: (n.neto > 0 ? "+" : "") + fmt(n.neto, 1), color: n.neto > 0 ? "var(--ok)" : "var(--bad)"
  })), { aria: "Traspasos netos por AFORE" }));

  // ---------- Servir ----------
  table("tb-servir", [
    { h: "Línea", f: (r) => el("div", {}, [el("strong", { text: r.linea }), el("div", { style: "margin-top:4px" }, [el("span", { class: "tag " + (r.prioridad === "alta" ? "alta" : ""), text: "prioridad " + r.prioridad })])]) },
    { h: "Por qué", k: "porque" }, { h: "Cómo", k: "como" }
  ], O.servir);
  $("preguntas").replaceChildren(...O.preguntas.map((p) => el("li", { text: p })));

  show((location.hash || "#resumen").slice(1));
})();
