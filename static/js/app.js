// Pinta el tablero a partir de window.AFORES (data/*.js).
(function () {
  const D = window.AFORES, C = window.Charts, H = D.historico;
  const $ = (id) => document.getElementById(id);
  const nf = C.nf;
  const pal = () => C.P();

  function el(tag, props = {}, kids = []) {
    const e = document.createElement(tag);
    for (const k in props) {
      if (k === "class") e.className = props[k];
      else if (k === "text") e.textContent = props[k];
      else if (k === "style" && typeof props[k] === "object") Object.assign(e.style, props[k]);
      else e.setAttribute(k, props[k]);
    }
    for (const c of [].concat(kids)) if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    return e;
  }
  const link = (url, text) => url && /^https?:\/\//.test(url) ? el("a", { href: url, target: "_blank", rel: "noopener" }, text || "fuente") : document.createTextNode(text || url || "");
  const ref = (t) => el("span", { class: "ref", text: t });

  function table(id, cols, rows) {
    const t = $(id); if (!t) return;
    t.replaceChildren(
      el("thead", {}, el("tr", {}, cols.map((c) => el("th", { class: c.cls || "", text: c.h })))),
      el("tbody", {}, rows.map((r, i) => el("tr", {}, cols.map((c) => {
        const v = c.f ? c.f(r, i) : r[c.k];
        const td = el("td", { class: c.cls || "" });
        if (c.style) Object.assign(td.style, c.style(r, i));
        if (v instanceof Node) td.appendChild(v); else td.textContent = v == null ? "" : String(v);
        return td;
      }))))
    );
  }
  function tag(tipo) {
    const t = (tipo || "").toLowerCase();
    return el("span", { class: t.startsWith("inferencia") ? "tag inf" : t.startsWith("documentado") ? "tag doc" : "tag", text: tipo });
  }

  // ---------- Datos históricos ----------
  const years = H.periodos.map((p) => p.x);
  const lastX = years.at(-1);
  const short = (x) => x === lastX && xLabel(x) !== String(x) ? "sep’" + String(x).slice(2) : "’" + String(x).slice(2);
  const xLabel = (x) => (H.periodos.find((p) => p.x === x) || {}).label || String(x);
  const CANON = { "PENSIONISSSTE": "PensionISSSTE", "XXI-Banorte": "XXI Banorte", "Citibanamex": "Banamex" };
  const canon = (n) => CANON[n] || n;
  const ACTUALES = H.afores.filter((a) => a.aum[lastX] != null).map((a) => a.afore);
  const byName = Object.fromEntries(H.afores.map((a) => [a.afore, a]));
  const serie = (field, filt) => H.afores.filter((a) => !filt || filt(a)).map((a) => ({
    key: a.afore, name: a.afore, values: years.map((x) => ({ x, y: a[field][x] ?? null }))
  }));
  const rankIn = (field, x, name) => {
    const r = H.afores.filter((a) => a[field][x] != null).sort((a, b) => b[field][x] - a[field][x]);
    return { pos: r.findIndex((a) => a.afore === name) + 1, n: r.length };
  };
  const sysAum = (x) => H.sistema.aum[x];

  $("stamp").textContent = `Datos al ${xLabel(lastX)} (CONSAR) · investigación al 28-dic-2026`;

  // ---------- Pestañas ----------
  const buttons = [...document.querySelectorAll("nav.tabs button")];
  const sections = [...document.querySelectorAll("section.tab")];
  function show(id) {
    if (!sections.some((s) => s.id === id)) id = "resumen";
    sections.forEach((s) => { s.hidden = s.id !== id; });
    buttons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    if (location.hash.slice(1).split("/")[0] !== id) history.replaceState(null, "", "#" + id + (id === "afore" ? "/" + encodeURIComponent(sel) : ""));
    requestAnimationFrame(C.redrawAll);
  }
  buttons.forEach((b) => b.addEventListener("click", () => { show(b.dataset.tab); window.scrollTo({ top: 0 }); }));

  // ================= RESUMEN =================
  const M = D.mercado;
  const aum0 = sysAum(2013), aumN = sysAum(lastX);
  $("resumen-intro").textContent = `${ACTUALES.length} administradoras manejan ${nf(2)(aumN / 1000)} billones de pesos (${xLabel(lastX)}), ${nf(1)(aumN / aum0)} veces lo que tenían en 2013. Las cuatro más grandes concentran ${nf(0)(d3.sum(ACTUALES.slice(0, 4), (n) => byName[n].aum[lastX]) / aumN * 100)}% del dinero, y el crecimiento se acelera porque la reforma de 2020 más que duplica las aportaciones hacia 2030.`;

  const kpis = [
    { lbl: "Activos administrados", val: nf(2)(aumN / 1000), unit: "billones MXN", note: `${xLabel(lastX)}. ×${nf(1)(aumN / aum0)} desde 2013 (${nf(1)((Math.pow(aumN / aum0, 1 / 12.75) - 1) * 100)}% anual).` },
    ...M.kpis.filter((k) => k.id !== "aum").map((k) => ({ lbl: k.etiqueta, val: k.valor, unit: k.unidad, note: k.nota, src: k.fuente }))
  ];
  $("kpis").replaceChildren(...kpis.map((k) => el("div", { class: "card kpi" }, [
    el("div", { class: "lbl", text: k.lbl }),
    el("div", { class: "val" }, [k.val + " ", el("small", { text: k.unit || "" })]),
    el("div", { class: "note", text: k.note }),
    k.src && /^https?:/.test(k.src) ? el("div", { class: "src" }, [link(k.src, "fuente")]) : null
  ])));

  C.register(() => {
    const keys = [...ACTUALES, "Fusionadas"];
    const rows = years.map((x) => {
      const r = { x };
      H.afores.forEach((a) => { const k = ACTUALES.includes(a.afore) ? a.afore : "Fusionadas"; r[k] = (r[k] || 0) + (a.aum[x] || 0); });
      return r;
    });
    const p = pal();
    C.stacked($("ch-res-stack"), {
      keys, rows, xFmt: xLabel, height: 330,
      colors: (k, i) => k === "Fusionadas" ? p.grey2 : (i < 4 ? ["#141C2B", "#1F4E79", "#2E75B6", "#5B9BD5"][i] : (i < 7 ? ["#9DC3E6", "#B5D1EC", "#C9DDF0"][i - 4] : ["#B8C4D2", "#C9D2DD", "#D5DDE6"][i - 7])),
      aria: "Activos por AFORE apilados por año"
    });
  });

  $("treemap-sub").textContent = `Miles de millones de pesos, ${xLabel(lastX)}. Tamaño = activos.`;
  C.register(() => C.treemap($("ch-treemap"), ACTUALES.map((n) => ({
    name: n, value: byName[n].aum[lastX],
    label: `${nf(0)(byName[n].aum[lastX])} · ${nf(1)(byName[n].share[lastX])}%`,
    tip: `${nf(1)(byName[n].aum[lastX])} mil mdp · ${nf(1)(byName[n].share[lastX])}% del sistema`
  })), { height: 330, aria: "Activos por AFORE" }));

  $("mentalidad").replaceChildren(...D.operacion.mentalidad.map((m) => el("div", { class: "m" }, [el("h4", { text: m.idea }), el("p", { text: m.texto })])));

  // ================= POR AFORE =================
  let sel = decodeURIComponent((location.hash.split("/")[1] || "")) || ACTUALES[0];
  if (!ACTUALES.includes(sel)) sel = ACTUALES[0];
  const chips = $("afore-chips");
  chips.replaceChildren(...ACTUALES.map((n) => {
    const b = el("button", { class: "chip", type: "button", "aria-pressed": String(n === sel), text: n });
    b.addEventListener("click", () => { sel = n; chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === n))); history.replaceState(null, "", "#afore/" + encodeURIComponent(n)); drawAfore(); C.redrawAll(); });
    return b;
  }));

  const PA = D.cartera.porAfore; // mezcla sep-2026 por AFORE
  const mixFor = (n) => PA.filas.find((f) => f.afore === n);
  const mixAvg = PA.columnas.map((_, j) => d3.mean(PA.filas, (f) => f.v[j]));

  function drawAfore() {
    const a = byName[sel];
    const first = years.find((x) => a.aum[x] != null && x >= 2013);
    const mult = a.aum[lastX] / a.aum[first];
    const cagr = (Math.pow(mult, 1 / (lastX - first + .75)) - 1) * 100;
    const sysMult = aumN / sysAum(first);
    const rk = rankIn("aum", lastX, sel);
    const rk0 = rankIn("aum", first, sel);
    const trasp = d3.sum(Object.values(a.traspasos));
    const tYears = Object.keys(a.traspasos);
    const irnRk = rankIn("irn_prom", lastX, sel);
    const ext = a.extranjeros[lastX];
    const extRk = rankIn("extranjeros", lastX, sel);
    const cuentas = a.cuentas[lastX];

    $("afore-profile").replaceChildren(...[
      { l: "Activos", v: `${nf(0)(a.aum[lastX])}`, n: `mil mdp · ${xLabel(lastX)}` },
      { l: "Participación", v: `${nf(1)(a.share[lastX])}%`, n: `lugar ${rk.pos} de ${rk.n}` },
      { l: `Crecimiento desde ${first}`, v: `×${nf(1)(mult)}`, n: `${nf(1)(cagr)}% anual · sistema ×${nf(1)(sysMult)}` },
      { l: "Valores extranjeros", v: ext == null ? "s/d" : `${nf(1)(ext)}%`, n: ext == null ? "" : `lugar ${extRk.pos} de ${extRk.n} · límite 20%` },
      { l: "IRN promedio", v: a.irn_prom[lastX] == null ? "s/d" : `${nf(2)(a.irn_prom[lastX])}%`, n: `lugar ${irnRk.pos} de ${irnRk.n}` },
      { l: "Traspasos netos", v: `${trasp >= 0 ? "+" : ""}${nf(0)(trasp)}`, n: `mil mdp acumulados ${tYears[0]}–${xLabel(lastX)}` },
      { l: "Cuentas", v: cuentas == null ? "s/d" : nf(1)(cuentas / 1e6), n: "millones" }
    ].map((p) => el("div", { class: "p" }, [el("div", { class: "l", text: p.l }), el("div", { class: "v", text: p.v }), el("div", { class: "n", text: p.n })])));

    const sh0 = a.share[first], sh1 = a.share[lastX];
    const mx = mixFor(sel);
    const gubTxt = mx && mx.v[0] != null ? ` Tiene ${nf(1)(mx.v[0])}% en deuda gubernamental contra ${nf(1)(mixAvg[0])}% del promedio${mx.v[4] != null ? `, y ${nf(1)(mx.v[4])}% en estructurados (promedio ${nf(1)(mixAvg[4])}%)` : ""}.` : "";
    $("afore-lectura").replaceChildren(el("p", {}, [
      el("strong", { text: sel + ". " }),
      `Pasó del lugar ${rk0.pos} en ${first} al ${rk.pos} hoy, y su participación ${sh1 > sh0 + .3 ? "subió" : sh1 < sh0 - .3 ? "bajó" : "se mantuvo"} de ${nf(1)(sh0)}% a ${nf(1)(sh1)}%. Sus activos crecieron ×${nf(1)(mult)}, ${mult > sysMult ? "más rápido" : "más lento"} que el sistema (×${nf(1)(sysMult)}). En traspasos ${trasp >= 0 ? "ganó" : "perdió"} ${nf(0)(Math.abs(trasp))} mil mdp netos desde ${tYears[0]}.${gubTxt}`
    ]));

    const src = H.periodos.map((p) => p.url ? p.label : null).filter(Boolean);
    $("af-src").replaceChildren(document.createTextNode("Fuente: CONSAR, informes trimestrales al H. Congreso (" + src[0] + "–" + src.at(-1) + "): "), ...H.periodos.flatMap((p, i) => [i ? document.createTextNode(" · ") : null, link(p.url, p.label)]).filter(Boolean),
      document.createTextNode(". 2012 incluye recursos totales administrados por AFORE (no solo SIEFOREs). XXI Banorte absorbió a Bancomer en 2013; Principal a MetLife en 2018."));

    table("tb-af-hist", [
      { h: "Año", f: (x) => xLabel(x) },
      { h: "Activos (mil mdp)", cls: "num", f: (x) => nf(1)(a.aum[x]) },
      { h: "Participación", cls: "num", f: (x) => a.share[x] == null ? "s/d" : nf(1)(a.share[x]) + "%" },
      { h: "Lugar", cls: "num", f: (x) => a.aum[x] == null ? "" : String(rankIn("aum", x, sel).pos) },
      { h: "Extranjeros", cls: "num", f: (x) => a.extranjeros[x] == null ? "s/d" : nf(1)(a.extranjeros[x]) + "%" },
      { h: "IRN prom.", cls: "num", f: (x) => a.irn_prom[x] == null ? "s/d" : nf(2)(a.irn_prom[x]) + "%" },
      { h: "Rend. gestión", cls: "num", f: (x) => a.rend_nominal[x] == null ? "s/d" : nf(1)(a.rend_nominal[x]) + "%" },
      { h: "Traspasos netos", cls: "num", f: (x) => a.traspasos[x] == null ? "s/d" : (a.traspasos[x] > 0 ? "+" : "") + nf(1)(a.traspasos[x]) },
      { h: "Cuentas (mn)", cls: "num", f: (x) => a.cuentas[x] == null ? "s/d" : nf(2)(a.cuentas[x] / 1e6) }
    ], [...years].reverse().filter((x) => a.aum[x] != null));
  }
  drawAfore();

  C.register(() => C.lines($("ch-af-aum"), { series: serie("aum"), highlight: sel, xFmt: xLabel, yFmt: nf(0), height: 300, aria: "Activos por AFORE" }));
  C.register(() => {
    const ys = years.filter((x) => x >= 2013);
    const series = ACTUALES.map((n) => ({ key: n, name: n, ranks: ys.map((x) => ({ x: short(x), r: byName[n].aum[x] != null ? H.afores.filter((a) => ACTUALES.includes(a.afore) && a.aum[x] != null).sort((p, q) => q.aum[x] - p.aum[x]).findIndex((a) => a.afore === n) + 1 : null })) }));
    C.bump($("ch-af-bump"), { years: ys.map(short), series, highlight: sel, aria: "Ranking por activos" });
  });
  C.register(() => C.lines($("ch-af-share"), { series: serie("share"), highlight: sel, xFmt: xLabel, yFmt: (v) => nf(1)(v) + "%", yTick: (v) => v + "%", height: 280 }));
  C.register(() => {
    const a = byName[sel]; const p = pal();
    const rows = years.filter((x) => a.traspasos[x] != null).map((x) => ({ label: xLabel(x), value: a.traspasos[x], text: (a.traspasos[x] > 0 ? "+" : "") + nf(1)(a.traspasos[x]), color: a.traspasos[x] >= 0 ? p.accent : p.neg, tip: x === lastX ? "Enero a septiembre" : "Año completo" }));
    if (rows.length) C.hbars($("ch-af-trasp"), rows, { rowH: 22, aria: "Traspasos netos por año" }); else $("ch-af-trasp").textContent = "Sin datos de traspasos.";
  });
  C.register(() => {
    const s = serie("extranjeros", (a) => ACTUALES.includes(a.afore));
    s.push({ key: "lim", name: "Límite", values: years.map((x) => ({ x, y: 20 })), dash: "5 4", color: pal().warn, muted: pal().warn });
    C.lines($("ch-af-ext"), { series: s, highlight: [sel, "lim"], xFmt: xLabel, yFmt: (v) => nf(1)(v) + "%", yTick: (v) => v + "%", yMax: 24, height: 280 });
  });
  C.register(() => {
    const mx = mixFor(sel);
    C.dumbbell($("ch-af-mix"), PA.columnas.map((c, j) => ({ label: c, a: mixAvg[j], b: mx ? mx.v[j] : null })), { aName: "Promedio de las 10", bName: sel, aria: "Mezcla de activos contra el promedio" });
  });
  C.register(() => C.lines($("ch-af-irn"), { series: serie("irn_prom", (a) => ACTUALES.includes(a.afore)), highlight: sel, xFmt: xLabel, yFmt: (v) => nf(2)(v) + "%", yTick: (v) => v + "%", yMin: 3, height: 280 }));
  const IRN = H.ultimo.irn;
  $("af-strip-sub").textContent = `% nominal por SIEFORE, ${H.ultimo.label}. Cada punto es una AFORE; la línea azul une los de la elegida.`;
  C.register(() => {
    const cats = IRN.siefores.map((s) => s.replace("SB ", "").replace("Pensiones", "Pens.").replace("Inicial", "Ini."));
    const series = IRN.datos.filter((d) => !/promedio/i.test(d.afore)).map((d) => ({ key: canon(d.afore), name: canon(d.afore), values: d.v }));
    C.strip($("ch-af-strip"), { cats, series, highlight: sel, height: 280, aria: "IRN por SIEFORE" });
  });
  C.register(() => C.lines($("ch-af-rend"), { series: serie("rend_nominal", (a) => ACTUALES.includes(a.afore)), highlight: sel, xFmt: xLabel, yFmt: (v) => nf(1)(v) + "%", yTick: (v) => v + "%", yMin: 4, height: 280 }));
  C.register(() => {
    const s = H.afores.filter((a) => ACTUALES.includes(a.afore)).map((a) => ({ key: a.afore, name: a.afore, values: years.map((x) => ({ x, y: a.cuentas[x] == null ? null : a.cuentas[x] / 1e6 })) }));
    C.lines($("ch-af-cuentas"), { series: s, highlight: sel, xFmt: xLabel, yFmt: (v) => nf(1)(v), height: 280 });
  });

  // ================= HISTORIA =================
  const CLASES = [
    ["gub", "Deuda gubernamental"], ["privados_nac", "Privados nacionales"], ["estructurados", "CKD + CERPI"], ["fibras", "FIBRAs"],
    ["rv_nac", "RV nacional"], ["rv_intl", "RV internacional"], ["deuda_intl", "Deuda internacional"], ["mercancias", "Mercancías"], ["otros", "Otros"]
  ];
  const compRows = years.map((x) => {
    const c = H.sistema.composicion[x]; const r = { x };
    CLASES.forEach(([k]) => r[k] = c[k] ?? null);
    const s = d3.sum(CLASES.filter(([k]) => k !== "otros"), ([k]) => r[k] || 0);
    if (r.otros == null) r.otros = Math.max(0, +(100 - s).toFixed(1));
    return r;
  });
  const claseName = Object.fromEntries(CLASES);
  const claseColor = { gub: "#141C2B", privados_nac: "#1F4E79", estructurados: "#2E75B6", fibras: "#5B9BD5", rv_nac: "#9DC3E6", rv_intl: "#00A6D6", deuda_intl: "#C9DDF0", mercancias: "#B8C4D2", otros: "#D5DDE6" };
  C.register(() => C.stacked($("ch-hist-mix"), { keys: CLASES.map(([k]) => k), rows: compRows, normalize: true, xFmt: xLabel, name: (k) => claseName[k], colors: claseColor, height: 340, aria: "Composición de la cartera del sistema por año" }));

  const s0 = compRows.find((r) => r.x === 2016), s1 = compRows.at(-1);
  $("slope-sub").textContent = `% de activos netos, 2016 (primer año con FIBRAs separadas) contra ${xLabel(lastX)}. Azul: subió; navy: bajó; gris: casi igual.`;
  C.register(() => C.slope($("ch-hist-slope"), { left: "2016", right: xLabel(lastX), rows: CLASES.filter(([k]) => k !== "otros").map(([k, n]) => ({ name: n, a: s0[k] || 0, b: s1[k] || 0 })), height: 320 }));

  C.register(() => {
    const keys = ACTUALES;
    const rows = years.filter((x) => x >= 2013).map((x) => { const r = { x }; keys.forEach((k) => r[k] = byName[k].share[x] || 0); return r; });
    C.stacked($("ch-hist-share"), { keys, rows, normalize: true, xFmt: xLabel, height: 320, colors: (k, i) => ["#141C2B", "#1F4E79", "#2E75B6", "#5B9BD5", "#9DC3E6", "#B5D1EC", "#C9DDF0", "#B8C4D2", "#C9D2DD", "#D5DDE6"][i] });
  });

  const RC = H.ultimo.recursos_canalizados;
  C.register(() => C.columns($("ch-hist-flujos"), {
    cats: RC.anios.map(String), keys: ["RCV IMSS", "RCV ISSSTE", "Ahorro voluntario"], values: [RC.rcv_imss, RC.rcv_issste, RC.voluntario],
    colors: ["#2E75B6", "#141C2B", "#9DC3E6"], fmt: nf(0), height: 280, aria: "Recursos canalizados por año"
  }));
  C.legend($("lg-hist-flujos"), [{ name: "RCV IMSS", color: "#2E75B6" }, { name: "RCV ISSSTE", color: "#141C2B" }, { name: "Ahorro voluntario y solidario", color: "#9DC3E6" }]);

  // Plusvalías por tipo de instrumento: tabla de calor
  const TIPOS = [
    [/tasa real/i, "Gub. tasa real (Udibonos)"], [/tasa nominal/i, "Gub. tasa nominal"], [/privados/i, "Privados nacionales"],
    [/estructurados/i, "Estructurados"], [/fibra/i, "FIBRAs"], [/variable nacional/i, "RV nacional"], [/variable extranjera/i, "RV extranjera"],
    [/mandatos/i, "Mandatos"], [/deuda internacional/i, "Deuda internacional"], [/mercanc/i, "Mercancías"], [/divisas/i, "Operaciones en divisas"],
    [/otros|trading/i, "Otros"], [/^sistema$/i, "Total del año"]
  ];
  const plusYears = Object.keys(H.sistema.plusvalias).map(Number).filter((y) => H.sistema.plusvalias[y].length > 5).sort();
  const plusM = {};
  plusYears.forEach((y) => H.sistema.plusvalias[y].forEach((p) => {
    const t = TIPOS.find(([re]) => re.test(p.tipo)); if (!t) return;
    plusM[t[1]] = plusM[t[1]] || {}; plusM[t[1]][y] = (plusM[t[1]][y] || 0) + p.monto;
  }));
  const plusMax = d3.max(Object.entries(plusM).filter(([k]) => k !== "Total del año").flatMap(([, v]) => Object.values(v).map(Math.abs)));
  const plusCell = (v) => {
    if (v == null) return {};
    const t = Math.min(1, Math.abs(v) / plusMax);
    return v >= 0 ? { background: d3.interpolateRgb("#F3F7FC", "#2E75B6")(Math.sqrt(t)), color: t > .3 ? "#fff" : "" } : { background: d3.interpolateRgb("#F5F6F8", "#8899AA")(Math.sqrt(t)), color: t > .45 ? "#fff" : "" };
  };
  table("tb-plusvalias", [{ h: "Instrumento", k: "tipo" }].concat(plusYears.map((y) => ({
    h: xLabel(y) + (y === lastX ? "*" : ""), cls: "num",
    f: (r) => r.v[y] == null ? "—" : (Math.abs(r.v[y]) < .5 ? "0" : nf(0)(r.v[y])),
    style: (r) => r.tipo === "Total del año" ? { fontWeight: 700 } : plusCell(r.v[y])
  }))), TIPOS.map(([, n]) => ({ tipo: n, v: plusM[n] || {} })).filter((r) => Object.keys(r.v).length));

  // ================= CRECIMIENTO =================
  C.register(() => {
    const hist = years.filter((x) => x >= 2013).map((x) => ({ x: x === lastX ? 2026.75 : x, y: sysAum(x) / 1000 }));
    const paths = M.proyecciones.map((p) => ({ name: p.corto || p.fuente, points: [[2030, p.y2030], [2040, p.y2040], [2050, p.y2050]].filter(([, v]) => v != null).map(([x, y]) => ({ x, y })) }));
    const band = [2026.75, 2030, 2040, 2050].map((x) => {
      if (x === 2026.75) return { x, lo: hist.at(-1).y, hi: hist.at(-1).y };
      const v = M.proyecciones.map((p) => p["y" + x]).filter((v) => v != null);
      return v.length ? { x, lo: d3.min(v), hi: d3.max(v) } : null;
    }).filter(Boolean);
    C.fan($("ch-fan"), { history: hist, paths, band, xMax: 2050, height: 340, aria: "Activos históricos y proyecciones" });
  });

  $("ceav-nota").replaceChildren(document.createTextNode("% del salario base de cotización. Más azul = cuota más alta. " + M.ceav.nota + " "), link(M.ceav.fuente, "fuente"));
  table("tb-ceav", [{ h: "Salario", k: "rango" }].concat(M.ceav.anios.map((a, i) => ({ h: String(a), cls: "num", f: (r) => nf(3)(r.v[i]), style: (r) => C.heat(r.v[i], 3.15, 11.875) }))), M.ceav.filas);

  C.register(() => C.columns($("ch-com"), { cats: M.comisiones.map((c) => String(c.anio)), keys: ["Comisión"], values: [M.comisiones.map((c) => c.tope)], colors: (k, j, i) => i === 0 ? pal().grey : pal().accent, fmt: (v) => v.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 3 }) + "%", yTick: (v) => v + "%", yMax: .9, height: 250 }));
  C.register(() => C.hbars($("ch-minus"), M.minusvalias.map((m) => ({ label: m.periodo, value: m.monto, text: nf(1)(m.monto), color: pal().neg, tip: m.nota }))));

  // ================= CARTERA =================
  const K = D.cartera;
  $("tenencia-sub").textContent = `Cada cuadro es 1% del saldo en circulación; en azul, lo que está en manos de SIEFOREs. ${K.tenencia.corte}.`;
  const waffles = $("waffles");
  waffles.replaceChildren(...K.tenencia.filas.map((t, i) => el("div", { class: "chart", id: "wf-" + i, style: { minHeight: "160px" } })));
  K.tenencia.filas.forEach((t, i) => C.register(() => C.waffle($("wf-" + i), { pct: t.siefores, label: t.bono, aria: `${t.bono}: ${t.siefores}% en SIEFOREs` })));
  $("tenencia-nota").replaceChildren(document.createTextNode(K.tenencia.nota + " "), link(K.tenencia.fuente, "fuente"));

  const PS = K.porSiefore26;
  const sieCols = ["#141C2B", "#1F4E79", "#2E75B6", "#5B9BD5", "#9DC3E6", "#00A6D6", "#C9DDF0", "#D5DDE6"];
  C.register(() => C.columns($("ch-siefore"), { cats: PS.siefores, keys: PS.clases.map((c) => c.clase), values: PS.clases.map((c) => c.v), colors: sieCols, fmt: (v) => nf(1)(v) + "%", yTick: (v) => v + "%", yMax: 100, labelsTop: false, height: 300 }));
  C.legend($("lg-siefore"), PS.clases.map((c, i) => ({ name: c.clase, color: sieCols[i] })));

  const colExt = PA.columnas.map((_, j) => d3.extent(PA.filas, (f) => f.v[j]));
  table("tb-porafore", [{ h: "AFORE", k: "afore" }].concat(PA.columnas.map((c, j) => ({ h: c, cls: "num", f: (r) => r.v[j] == null ? "s/d" : nf(1)(r.v[j]), style: (r) => C.heat(r.v[j], colExt[j][0], colExt[j][1]) }))).concat([{ h: "Nota", f: (r) => r.nota || "" }]), PA.filas);
  table("tb-instr", [{ h: "Instrumento", f: (r) => el("strong", { text: r.instrumento }) }, { h: "Para qué lo usan", k: "rol" }, { h: "Dónde entra un bróker", k: "oportunidad" }], K.instrumentos);
  $("estr-texto").textContent = K.estructurados.texto;
  $("estr-gestores").replaceChildren(document.createTextNode(K.estructurados.gestores + " "), link(K.estructurados.fuente, "fuente"));

  // ================= REGULACIÓN =================
  const R = D.regulacion;
  const LIM = R.limites;
  C.register(() => {
    const p = pal();
    const cats = LIM.siefores;
    const lim = (name) => LIM.filas.find((f) => f.clase.startsWith(name)).v;
    // posición real mar-2026 en el mismo orden de SIEFOREs
    const ps = (clase) => cats.map((c) => { const j = PS.siefores.indexOf(c); return j < 0 ? null : PS.clases.find((k) => k.clase === clase).v[j]; });
    const rvReal = cats.map((_, j) => { const a = ps("RV nacional")[j], b = ps("RV internacional")[j]; return a == null ? null : +(a + b).toFixed(1); });
    C.glide($("ch-glide"), {
      cats, yMax: 62, height: 320,
      lines: [{ name: "Límite RV", values: lim("Renta variable"), color: p.accent }, { name: "Límite estructurados", values: lim("Estructurados"), color: p.navy }, { name: "Límite FIBRAs", values: lim("FIBRAs"), color: p.accent3 }],
      dots: [{ name: "RV real", values: rvReal, color: p.accent, limit: lim("Renta variable") }, { name: "CKD + CERPI real", values: ps("CKD + CERPI"), color: p.navy, limit: lim("Estructurados") }, { name: "FIBRAs real", values: ps("FIBRAs"), color: p.accent3, limit: lim("FIBRAs") }],
      aria: "Límites de inversión por SIEFORE contra posición real"
    });
  });
  C.legend($("lg-glide"), [{ name: "Renta variable", color: "#2E75B6" }, { name: "Estructurados (CKD + CERPI)", color: "#141C2B" }, { name: "FIBRAs", color: "#9DC3E6" }]);
  $("lim-sub").replaceChildren(document.createTextNode(`% máximo del activo. ${LIM.corte}. ${LIM.fuente}. Más azul = más holgura. Los vigentes están en `), link(R.fuentes.limites, "CONSAR: límites de inversión"), document.createTextNode("."));
  table("tb-limites", [{ h: "Clase de activo", k: "clase" }].concat(LIM.siefores.map((s, i) => ({ h: s, cls: "num", f: (r) => nf(2)(r.v[i]), style: (r) => C.heat(r.v[i], d3.min(r.v), d3.max(r.v)) }))), LIM.filas);
  table("tb-uniformes", [{ h: "Límite", k: "limite" }, { h: "Valor", k: "valor", cls: "num" }, { h: "Qué significa", k: "nota" }], R.limitesUniformes);
  table("tb-conc", [{ h: "Exposición", k: "exposicion" }, { h: "Generacionales", k: "generacionales" }, { h: "SB Pensiones", k: "pensiones" }], R.concentracion);
  table("tb-broker", [{ h: "Regla", f: (r) => el("strong", { text: r.regla }) }, { h: "Qué dice y qué implica", k: "texto" }, { h: "Ref.", f: (r) => ref(r.ref) }], R.reglasBroker);
  table("tb-autoridades", [{ h: "Quién", f: (r) => el("strong", { text: r.quien }) }, { h: "Rol", k: "rol" }, { h: "Ref.", f: (r) => ref(r.ref) }], R.autoridades);
  table("tb-gobierno", [{ h: "Órgano", f: (r) => el("strong", { text: r.organo }) }, { h: "Quién y qué decide", f: (r) => el("div", {}, [el("div", { class: "sub", text: r.quien, style: { margin: "0 0 4px" } }), r.decide]) }, { h: "Ref.", f: (r) => ref(r.ref) }], R.gobierno);
  $("siefores-texto").textContent = R.siefores.texto;
  $("reformas").replaceChildren(...R.reformas.map((r) => el("li", {}, [el("div", { class: "when", text: r.fecha }), el("div", { text: r.cambio }), r.url ? el("div", { class: "src", style: { marginTop: "2px" } }, [link(r.url, "fuente")]) : null])));
  table("tb-divulgacion", [{ h: "Qué", f: (r) => el("strong", { text: r.que }) }, { h: "Detalle", k: "detalle" }, { h: "Ref.", f: (r) => ref(r.ref) }], R.divulgacion);

  // ================= SIC =================
  const S = D.sic;
  $("sic-veredicto").textContent = S.veredicto;
  C.register(() => {
    const s = serie("extranjeros", (a) => ACTUALES.includes(a.afore));
    const avg = years.map((x) => ({ x, y: d3.mean(H.afores.filter((a) => ACTUALES.includes(a.afore)), (a) => a.extranjeros[x]) }));
    s.push({ key: "prom", name: "Promedio", values: avg });
    s.push({ key: "lim", name: "Límite", values: years.map((x) => ({ x, y: 20 })), dash: "5 4", color: pal().warn, muted: pal().warn });
    C.lines($("ch-sic-ext"), { series: s, highlight: ["prom", "lim"], xFmt: xLabel, yFmt: (v) => nf(1)(v) + "%", yTick: (v) => v + "%", yMax: 24, height: 280 });
  });
  C.register(() => C.columns($("ch-sic"), { cats: S.volumen.map((v) => v.periodo), keys: ["Importe"], values: [S.volumen.map((v) => v.importe)], colors: () => pal().accent, fmt: nf(0), height: 240 }));
  $("sic-vol-nota").textContent = S.volumenNota;
  table("tb-razones", [
    { h: "#", cls: "num", f: (r, i) => String(i + 1) },
    { h: "Razón", f: (r) => el("strong", { text: r.razon }) },
    { h: "Explicación", f: (r) => el("div", {}, [r.texto + " ", r.url ? link(r.url, "fuente") : null]) },
    { h: "Tipo", f: (r) => tag(r.tipo) }
  ], S.razones);
  $("sic-hab").replaceChildren(...S.habilitadores.map((h) => el("li", {}, [el("div", { class: "when" }, [h.fecha + " ", tag(h.tipo)]), el("div", { text: h.hecho }), h.url ? el("div", { class: "src", style: { marginTop: "2px" } }, [link(h.url, "fuente")]) : null])));
  $("sic-medir").replaceChildren(...S.medir.map((m) => el("li", { text: m })));
  table("tb-reaccion", [{ h: "Quién", f: (r) => el("strong", { text: r.quien }) }, { h: "Qué hizo", k: "hecho" }], S.reaccion);

  // ================= FLUJOS =================
  const O = D.operacion;
  C.register(() => {
    const p = pal();
    const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    C.calendar($("ch-cal"), {
      rows: [
        { name: "Aportaciones IMSS (bimestral)", marks: [0, 2, 4, 6, 8, 10].map((m) => ({ m, d: 17, r: 8, label: "Pago patronal a más tardar el día 17; la caja llega a las AFOREs días después" })) },
        { name: "Sube la cuota patronal", marks: [{ m: 0, d: 1, r: 8, label: "Cada 1 de enero hasta 2030 (reforma 2020)" }] },
        { name: "Banxico: tenencia de bonos", marks: range(52, (i) => ({ m: (i * 7 + 1) / 365 * 12, d: 1, shape: "bar", color: p.navy, label: "Cada jueves: SIEFOREs × Cetes, Bonos M, Udibonos, Bondes" })) },
        { name: "CONSAR: SISET e IRN", marks: range(12, (m) => ({ m, d: 15, color: p.navy, label: "Estadísticas mensuales e IRN (rezago de 2 a 6 semanas)" })) },
        { name: "Informe al Congreso", marks: [1, 4, 7, 10].map((m) => ({ m, d: 25, r: 8, color: p.navy, label: "Informe trimestral (~8 semanas después del cierre)" })) },
        { name: "Folletos de cada SIEFORE", marks: [2, 5, 8, 11].map((m) => ({ m, d: 28, color: p.navy, label: "Actualización trimestral: trayectoria vs. posición real" })) },
        { name: "Reportes de Grupo BMV", marks: [3, 6, 9, 1].map((m) => ({ m, d: 25, color: p.navy, label: "Volumen del SIC y custodia en Indeval" })) },
        { name: "Comisiones del año siguiente", marks: [{ m: 10, d: 28, r: 8, color: p.navy, label: "La Junta de Gobierno de CONSAR las aprueba en noviembre" }] }
      ], aria: "Calendario anual de flujos y publicaciones"
    });
  });
  table("tb-pub", [
    { h: "Qué", f: (r) => r.url ? link(r.url, r.que) : document.createTextNode(r.que) },
    { h: "Quién", k: "quien" }, { h: "Frecuencia", k: "frecuencia" }, { h: "Rezago", k: "rezago" }, { h: "Para qué te sirve", k: "uso" }
  ], O.publicaciones);
  table("tb-flujosop", [{ h: "Evento", f: (r) => el("strong", { text: r.evento }) }, { h: "Cuándo", k: "cuando" }, { h: "Efecto", k: "efecto" }, { h: "Tipo", f: (r) => tag(r.tipo) }], O.flujos);

  // ================= SERVIR =================
  C.register(() => {
    const c = H.sistema.composicion[lastX];
    const items = [["gub", "Deuda gubernamental"], ["rv_intl", "RV internacional (SIC vs directo)"], ["privados_nac", "Deuda privada nacional"], ["estructurados", "CKD + CERPI"], ["rv_nac", "Acciones BMV/BIVA"], ["fibras", "FIBRAs"], ["mercancias", "Mercancías"], ["deuda_intl", "Deuda internacional"]]
      .map(([k, n]) => ({ label: n, value: c[k] / 100 * aumN, text: `${nf(0)(c[k] / 100 * aumN)} · ${nf(1)(c[k])}%`, highlight: k === "rv_intl", tip: k === "rv_intl" ? "La clase más fácil de perder para un bróker local" : `${nf(1)(c[k])}% de ${nf(0)(aumN)} mil mdp` }));
    C.hbars($("ch-servir"), items, { allBlue: true, aria: "Tamaño de cada clase de activo" });
  });
  table("tb-servir", [
    { h: "Línea", f: (r) => el("div", {}, [el("strong", { text: r.linea }), el("div", { style: { marginTop: "4px" } }, [el("span", { class: "tag " + (r.prioridad === "alta" ? "alta" : ""), text: "prioridad " + r.prioridad })])]) },
    { h: "Por qué", k: "porque" }, { h: "Cómo", k: "como" }
  ], O.servir);
  $("preguntas").replaceChildren(...O.preguntas.map((p) => el("li", { text: p })));

  window.addEventListener("beforeprint", () => sections.forEach((s) => s.hidden = false));
  window.addEventListener("afterprint", () => show(location.hash.slice(1).split("/")[0]));
  show(location.hash.slice(1).split("/")[0] || "resumen");
})();
