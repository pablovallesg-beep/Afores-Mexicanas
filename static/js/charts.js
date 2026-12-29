// Gráficas con d3 v7. Idioma visual: todo en gris claro, lo importante en azul.
(function () {
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const P = () => ({
    accent: css("--accent"), accent2: css("--accent-2"), accent3: css("--accent-3"), soft: css("--accent-soft"),
    navy: css("--navy"), grey: css("--grey"), grey2: css("--grey-2"), grid: css("--grid"), line: css("--line"),
    fg: css("--fg"), muted: css("--muted"), pos: css("--pos"), neg: css("--neg"), warn: css("--warn"), panel: css("--panel")
  });
  // Escala monocroma azul → gris para categorías (composición de cartera, etc.)
  const SEQ = ["#141C2B", "#1F4E79", "#2E75B6", "#5B9BD5", "#9DC3E6", "#C9DDF0", "#B8C4D2", "#D5DDE6", "#8899AA", "#E9EEF4"];

  const nf = (d = 1) => (n) => n == null || isNaN(n) ? "s/d" : n.toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });

  function frame(el, h) {
    el.replaceChildren();
    const W = Math.max(300, el.clientWidth || 600);
    const svg = d3.select(el).append("svg").attr("viewBox", `0 0 ${W} ${h}`).attr("role", "img");
    return { svg, W, H: h };
  }

  function tooltip(el) {
    let t = el.querySelector(".tip");
    if (!t) { t = document.createElement("div"); t.className = "tip"; t.hidden = true; el.appendChild(t); }
    return {
      show(ev, lines) {
        t.replaceChildren(...lines.map((l, i) => { const d = document.createElement("div"); if (i > 0) d.className = l.m ? "m" : ""; d.textContent = l.t ?? l; if (i === 0) d.style.fontWeight = "700"; return d; }));
        t.hidden = false;
        const r = el.getBoundingClientRect();
        let x = ev.clientX - r.left + 14, y = ev.clientY - r.top - 10;
        if (x + t.offsetWidth > r.width) x = ev.clientX - r.left - t.offsetWidth - 14;
        t.style.left = Math.max(0, x) + "px"; t.style.top = Math.max(0, y - t.offsetHeight / 2) + "px";
      },
      hide() { t.hidden = true; }
    };
  }

  function textW(svg, s, cls) {
    const n = svg.append("text").attr("class", cls || "").text(s);
    const w = n.node().getComputedTextLength(); n.remove(); return w;
  }

  // ---------- Líneas múltiples con resalte ----------
  // opts: series [{key, name, values:[{x, y}]}], highlight (key | [keys]), yFmt, yLabel, height, endLabels
  function lines(el, o) {
    const c = P();
    const h = o.height || 300;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const hl = new Set([].concat(o.highlight || []));
    const all = o.series.flatMap((s) => s.values.filter((v) => v.y != null));
    if (!all.length) return;
    const xs = [...new Set(all.map((v) => v.x))].sort((a, b) => a - b);
    const labW = o.endLabels === false ? 10 : Math.max(60, ...o.series.filter((s) => hl.has(s.key) || o.labelAll).map((s) => textW(svg, s.name, "strong"))) + 46;
    const m = { t: 14, r: labW, b: 26, l: 44 };
    const x = d3.scaleLinear().domain(d3.extent(xs)).range([m.l, W - m.r]);
    const yMax = o.yMax ?? d3.max(all, (v) => v.y) * 1.06;
    const y = d3.scaleLinear().domain([o.yMin ?? 0, yMax]).nice().range([H - m.b, m.t]);
    const fmt = o.yFmt || nf(1);
    svg.append("g").attr("class", "gridline").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(W - m.l - m.r)).tickFormat(o.yTick || fmt)).call((g) => g.selectAll("text").attr("x", -6));
    const step = Math.max(1, Math.ceil(xs.length / Math.max(3, Math.floor((W - m.l - m.r) / 52))));
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickValues(xs.filter((_, i) => i % step === 0 || i === xs.length - 1)).tickFormat(o.xFmt || d3.format("d")).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1.1em"));
    const line = d3.line().defined((v) => v.y != null).x((v) => x(v.x)).y((v) => y(v.y));
    const order = [...o.series].sort((a, b) => (hl.has(a.key) ? 1 : 0) - (hl.has(b.key) ? 1 : 0));
    const g = svg.append("g");
    const paths = g.selectAll("path").data(order).join("path")
      .attr("fill", "none").attr("d", (s) => line(s.values))
      .attr("stroke", (s) => hl.has(s.key) ? (s.color || c.accent) : (s.muted || c.grey))
      .attr("stroke-width", (s) => hl.has(s.key) ? 2.6 : 1.3)
      .attr("stroke-linejoin", "round").attr("stroke-linecap", "round")
      .attr("stroke-dasharray", (s) => s.dash || null);
    // puntos y etiquetas finales
    order.filter((s) => hl.has(s.key) || o.labelAll).forEach((s) => {
      const vs = s.values.filter((v) => v.y != null); const last = vs[vs.length - 1]; if (!last) return;
      const col = hl.has(s.key) ? (s.color || c.accent) : c.muted;
      svg.append("circle").attr("cx", x(last.x)).attr("cy", y(last.y)).attr("r", 3.5).attr("fill", col);
      if (o.endLabels !== false) svg.append("text").attr("class", "strong").attr("x", x(last.x) + 8).attr("y", y(last.y) + 4).style("fill", col).text(`${s.name} ${fmt(last.y)}`);
    });
    // tooltip por año
    const tip = tooltip(el);
    const guide = svg.append("line").attr("y1", m.t).attr("y2", H - m.b).attr("stroke", c.line).attr("opacity", 0);
    svg.append("rect").attr("x", m.l).attr("y", m.t).attr("width", W - m.l - m.r).attr("height", H - m.t - m.b).attr("fill", "transparent")
      .on("mousemove", (ev) => {
        const [mx] = d3.pointer(ev); const xv = xs.reduce((a, b) => Math.abs(x(b) - mx) < Math.abs(x(a) - mx) ? b : a);
        guide.attr("x1", x(xv)).attr("x2", x(xv)).attr("opacity", 1);
        const rows = o.series.map((s) => ({ s, v: (s.values.find((v) => v.x === xv) || {}).y })).filter((r) => r.v != null).sort((a, b) => b.v - a.v);
        const top = rows.filter((r) => hl.has(r.s.key) || rows.length <= 12).slice(0, 12);
        tip.show(ev, [String(o.xFmt ? o.xFmt(xv) : xv), ...top.map((r) => ({ t: `${r.s.name}: ${fmt(r.v)}`, m: !hl.has(r.s.key) }))]);
      })
      .on("mouseleave", () => { tip.hide(); guide.attr("opacity", 0); });
  }

  // ---------- Áreas apiladas ----------
  // opts: keys, rows [{x, [key]: v}], colors {key: color} | fn, highlight key, normalize, height
  function stacked(el, o) {
    const c = P();
    const h = o.height || 300;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const rows = o.rows.map((r) => { const t = {}; o.keys.forEach((k) => t[k] = +r[k] || 0); t.x = r.x; return t; });
    if (o.normalize) rows.forEach((r) => { const s = d3.sum(o.keys, (k) => r[k]) || 1; o.keys.forEach((k) => r[k] = r[k] / s * 100); });
    const labW = o.labels === false ? 10 : Math.max(...o.keys.map((k) => textW(svg, o.name ? o.name(k) : k))) + 12;
    const m = { t: 8, r: Math.min(W * 0.32, labW), b: 26, l: 40 };
    const x = d3.scaleLinear().domain(d3.extent(rows, (r) => r.x)).range([m.l, W - m.r]);
    const series = d3.stack().keys(o.keys).order(d3.stackOrderNone)(rows);
    const y = d3.scaleLinear().domain([0, o.normalize ? 100 : d3.max(series.at(-1), (d) => d[1])]).nice().range([H - m.b, m.t]);
    svg.append("g").attr("class", "gridline").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(W - m.l - m.r)).tickFormat((v) => o.normalize ? v + "%" : nf(0)(v))).call((g) => g.selectAll("text").attr("x", -6));
    const xs = rows.map((r) => r.x);
    const step = Math.max(1, Math.ceil(xs.length / Math.max(3, Math.floor((W - m.l - m.r) / 52))));
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickValues(xs.filter((_, i) => i % step === 0 || i === xs.length - 1)).tickFormat(o.xFmt || d3.format("d")).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1.1em"));
    const color = (k, i) => typeof o.colors === "function" ? o.colors(k, i) : (o.colors?.[k] || SEQ[i % SEQ.length]);
    const area = d3.area().x((d) => x(d.data.x)).y0((d) => y(d[0])).y1((d) => y(d[1])).curve(d3.curveMonotoneX);
    const tip = tooltip(el);
    svg.append("g").selectAll("path").data(series).join("path")
      .attr("d", area).attr("fill", (s, i) => color(s.key, i)).attr("stroke", c.panel).attr("stroke-width", .8)
      .on("mousemove", (ev, s) => {
        const [mx] = d3.pointer(ev); const r = rows.reduce((a, b) => Math.abs(x(b.x) - mx) < Math.abs(x(a.x) - mx) ? b : a);
        tip.show(ev, [`${o.name ? o.name(s.key) : s.key}`, { t: `${o.xFmt ? o.xFmt(r.x) : r.x}: ${nf(1)(r[s.key])}${o.normalize || o.pct ? "%" : ""}`, m: true }]);
      }).on("mouseleave", () => tip.hide());
    if (o.labels !== false) {
      const lastRow = series.map((s) => ({ k: s.key, y0: s.at(-1)[0], y1: s.at(-1)[1] }));
      let prev = Infinity;
      lastRow.forEach((l, i) => {
        if (l.y1 - l.y0 < (o.normalize ? 2.2 : 0)) return;
        let yy = y((l.y0 + l.y1) / 2) + 4; if (yy > prev - 12) yy = prev - 12; prev = yy;
        svg.append("text").attr("x", W - m.r + 6).attr("y", yy).attr("class", o.highlight === l.k ? "strong" : "").style("fill", o.highlight === l.k ? c.accent : null).text(o.name ? o.name(l.k) : l.k);
      });
    }
  }

  // ---------- Treemap ----------
  function treemap(el, items, o = {}) {
    const c = P();
    const h = o.height || 300;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const root = d3.hierarchy({ children: items }).sum((d) => d.value).sort((a, b) => b.value - a.value);
    d3.treemap().size([W, H]).paddingInner(3).round(true)(root);
    const tip = tooltip(el);
    const leaf = svg.selectAll("g").data(root.leaves()).join("g").attr("transform", (d) => `translate(${d.x0},${d.y0})`);
    leaf.append("rect").attr("width", (d) => d.x1 - d.x0).attr("height", (d) => d.y1 - d.y0).attr("rx", 4)
      .attr("fill", (d, i) => d.data.highlight ? c.accent : (d.data.color || (i < 4 ? SEQ[i + 1] : c.grey)))
      .on("mousemove", (ev, d) => tip.show(ev, [d.data.name, { t: d.data.tip || nf(2)(d.data.value), m: true }])).on("mouseleave", () => tip.hide());
    leaf.each(function (d) {
      const w = d.x1 - d.x0, hh = d.y1 - d.y0; if (w < 50 || hh < 30) return;
      const dark = d.data.highlight || d.data.color || root.leaves().indexOf(d) < 3;
      const g = d3.select(this);
      g.append("text").attr("x", 8).attr("y", 18).attr("class", dark ? "inv" : "strong").text(d.data.name);
      if (hh > 44) g.append("text").attr("x", 8).attr("y", 34).attr("class", dark ? "inv" : "").style("font-weight", 400).style("opacity", .9).text(d.data.label || "");
    });
  }

  // ---------- Bump chart (ranking) ----------
  function bump(el, o) {
    const c = P();
    const n = o.series.length;
    const h = o.height || Math.max(240, n * 26 + 40);
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const years = o.years;
    const labL = Math.max(...o.series.map((s) => textW(svg, s.name))) + 14;
    const m = { t: 16, r: labL, b: 24, l: labL };
    const x = d3.scalePoint().domain(years).range([m.l, W - m.r]);
    const y = d3.scaleLinear().domain([1, n]).range([m.t, H - m.b]);
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b + 8})`).call(d3.axisBottom(x).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1em"));
    const hl = new Set([].concat(o.highlight || []));
    const line = d3.line().defined((d) => d.r != null).x((d) => x(d.x)).y((d) => y(d.r)).curve(d3.curveBumpX);
    const ord = [...o.series].sort((a, b) => (hl.has(a.key) ? 1 : 0) - (hl.has(b.key) ? 1 : 0));
    ord.forEach((s) => {
      const on = hl.has(s.key); const col = on ? c.accent : c.grey;
      svg.append("path").attr("d", line(s.ranks)).attr("fill", "none").attr("stroke", col).attr("stroke-width", on ? 3 : 1.6).attr("opacity", on ? 1 : .8);
      s.ranks.filter((d) => d.r != null).forEach((d) => svg.append("circle").attr("cx", x(d.x)).attr("cy", y(d.r)).attr("r", on ? 4.5 : 3).attr("fill", on ? c.accent : c.panel).attr("stroke", col).attr("stroke-width", 1.5));
      const f = s.ranks.find((d) => d.r != null), l = [...s.ranks].reverse().find((d) => d.r != null);
      if (f) svg.append("text").attr("x", x(f.x) - 10).attr("y", y(f.r) + 4).attr("text-anchor", "end").attr("class", on ? "strong" : "").style("fill", on ? c.accent : null).text(s.name);
      if (l) svg.append("text").attr("x", x(l.x) + 10).attr("y", y(l.r) + 4).attr("class", on ? "strong" : "").style("fill", on ? c.accent : null).text(`${l.r}. ${s.name}`);
    });
  }

  // ---------- Barras horizontales ----------
  // rows [{label, value, text, highlight, color, tip}]
  function hbars(el, rows, o = {}) {
    const c = P();
    const rowH = o.rowH || 28;
    const { svg, W } = frame(el, rows.length * rowH + 8);
    svg.attr("aria-label", o.aria || "");
    const labW = Math.min(W * .42, Math.max(...rows.map((r) => textW(svg, r.label))) + 10);
    const valW = Math.max(...rows.map((r) => textW(svg, r.text || "", "v"))) + 10;
    const ext = d3.extent([0, ...rows.map((r) => r.value)]);
    const x = d3.scaleLinear().domain(o.domain || ext).range([ext[0] < 0 ? labW + valW : labW, ext[1] > 0 ? W - valW : W - 6]);
    const tip = tooltip(el);
    rows.forEach((r, i) => {
      const yy = i * rowH + 4;
      svg.append("text").attr("x", labW - 8).attr("y", yy + rowH / 2 + 4).attr("text-anchor", "end").attr("class", r.highlight ? "strong" : "").text(r.label);
      const x0 = x(Math.min(0, r.value)), w = Math.max(1, Math.abs(x(r.value) - x(0)));
      svg.append("rect").attr("x", x0).attr("y", yy + 5).attr("width", w).attr("height", rowH - 10).attr("rx", 3)
        .attr("fill", r.color || (r.highlight ? c.accent : (o.allBlue ? c.accent2 : c.grey)))
        .on("mousemove", (ev) => r.tip && tip.show(ev, [r.label, { t: r.tip, m: true }])).on("mouseleave", () => tip.hide());
      svg.append("text").attr("class", "v").attr("x", r.value < 0 ? x0 - 6 : x0 + w + 6).attr("text-anchor", r.value < 0 ? "end" : "start").attr("y", yy + rowH / 2 + 4).text(r.text);
    });
    if (ext[0] < 0) svg.append("line").attr("x1", x(0)).attr("x2", x(0)).attr("y1", 0).attr("y2", rows.length * rowH + 8).attr("stroke", c.muted);
  }

  // ---------- Columnas (apiladas o simples) ----------
  // o: cats, keys, values [[...por key]], colors, height, fmt, labelsTop
  function columns(el, o) {
    const c = P();
    const h = o.height || 260;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const m = { t: 22, r: 8, b: 26, l: 40 };
    const x = d3.scaleBand().domain(o.cats).range([m.l, W - m.r]).padding(.28);
    const totals = o.cats.map((_, i) => d3.sum(o.keys, (_, j) => o.values[j][i] || 0));
    const y = d3.scaleLinear().domain([0, o.yMax || d3.max(totals) * 1.08]).nice().range([H - m.b, m.t]);
    const fmt = o.fmt || nf(0);
    svg.append("g").attr("class", "gridline").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(4).tickSize(-(W - m.l - m.r)).tickFormat(o.yTick || fmt)).call((g) => g.selectAll("text").attr("x", -6));
    const step = Math.max(1, Math.ceil(o.cats.length / Math.floor((W - m.l) / 40)));
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickValues(o.cats.filter((_, i) => i % step === 0 || i === o.cats.length - 1)).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1.1em"));
    const tip = tooltip(el);
    o.cats.forEach((cat, i) => {
      let acc = 0;
      o.keys.forEach((k, j) => {
        const v = o.values[j][i] || 0; if (!v) return;
        const col = typeof o.colors === "function" ? o.colors(k, j, i) : (o.colors?.[j] || SEQ[j + 2]);
        svg.append("rect").attr("x", x(cat)).attr("width", x.bandwidth()).attr("y", y(acc + v)).attr("height", Math.max(.5, y(acc) - y(acc + v))).attr("fill", col).attr("rx", o.keys.length === 1 ? 3 : 0)
          .on("mousemove", (ev) => tip.show(ev, [String(cat), ...o.keys.map((kk, jj) => ({ t: `${kk}: ${fmt(o.values[jj][i])}`, m: jj !== j })), ...(o.keys.length > 1 ? [{ t: `Total: ${fmt(totals[i])}`, m: true }] : [])])).on("mouseleave", () => tip.hide());
        acc += v;
      });
      if (o.labelsTop !== false && (x.bandwidth() > 22 || i === o.cats.length - 1)) svg.append("text").attr("class", "v").attr("x", x(cat) + x.bandwidth() / 2).attr("y", y(totals[i]) - 6).attr("text-anchor", "middle").style("font-size", x.bandwidth() < 34 ? "10px" : null).text(fmt(totals[i]));
    });
  }

  // ---------- Waffle 10x10 ----------
  function waffle(el, o) {
    const c = P();
    const W0 = Math.max(120, Math.min(el.clientWidth || 160, 190));
    el.replaceChildren();
    const size = W0, cell = size / 10, gap = 2.2;
    const svg = d3.select(el).append("svg").style("max-width", "190px").attr("viewBox", `0 0 ${size} ${size + 40}`).attr("role", "img").attr("aria-label", o.aria || "");
    const on = Math.round(o.pct);
    for (let i = 0; i < 100; i++) {
      const r = 9 - Math.floor(i / 10), col = i % 10;
      svg.append("rect").attr("x", col * cell + gap / 2).attr("y", r * cell + gap / 2).attr("width", cell - gap).attr("height", cell - gap).attr("rx", 2).attr("fill", i < on ? c.accent : c.grey2);
    }
    svg.append("text").attr("x", 0).attr("y", size + 18).attr("class", "strong").style("font-size", "15px").text(`${o.pct}%`);
    svg.append("text").attr("x", 0).attr("y", size + 34).text(o.label);
  }

  // ---------- Trayectoria de límites (glide path) ----------
  // o: cats (siefores), lines [{name, values, color}], dots [{name, values, color}], yFmt
  function glide(el, o) {
    const c = P();
    const h = o.height || 300;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const m = { t: 14, r: 120, b: 30, l: 40 };
    const x = d3.scalePoint().domain(o.cats).range([m.l, W - m.r]).padding(.2);
    const y = d3.scaleLinear().domain([0, o.yMax || 65]).range([H - m.b, m.t]);
    svg.append("g").attr("class", "gridline").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(6).tickSize(-(W - m.l - m.r)).tickFormat((v) => v + "%")).call((g) => g.selectAll("text").attr("x", -6));
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1.1em"));
    const tip = tooltip(el);
    o.lines.forEach((l, i) => {
      const pts = o.cats.map((k, j) => ({ x: k, y: l.values[j] })).filter((p) => p.y != null);
      svg.append("path").attr("d", d3.line().x((p) => x(p.x)).y((p) => y(p.y))(pts)).attr("fill", "none").attr("stroke", l.color).attr("stroke-width", 2.2).attr("stroke-dasharray", "5 4");
      const last = pts.at(-1);
      svg.append("text").attr("x", W - m.r + 8).attr("y", y(pts[0].y) + 4).style("fill", l.color).attr("class", "strong").text(l.name);
    });
    (o.dots || []).forEach((d) => {
      o.cats.forEach((k, j) => {
        const v = d.values[j]; if (v == null) return;
        const lim = d.limit ? d.limit[j] : null;
        svg.append("circle").attr("cx", x(k)).attr("cy", y(v)).attr("r", 5).attr("fill", d.color).attr("stroke", c.panel).attr("stroke-width", 1.5)
          .on("mousemove", (ev) => tip.show(ev, [`SIEFORE ${k}`, { t: `${d.name}: ${nf(1)(v)}%`, m: false }, ...(lim != null ? [{ t: `Límite: ${nf(1)(lim)}% · uso ${nf(0)(v / lim * 100)}%`, m: true }] : [])])).on("mouseleave", () => tip.hide());
      });
    });
  }

  // ---------- Pendiente (slope) ----------
  function slope(el, o) {
    const c = P();
    const h = o.height || 300;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const labW = Math.max(...o.rows.map((r) => textW(svg, r.name))) + 50;
    const m = { t: 26, r: labW, b: 10, l: labW };
    const y = d3.scaleLinear().domain([0, d3.max(o.rows.flatMap((r) => [r.a, r.b]))]).range([H - m.b, m.t]);
    const xa = m.l, xb = W - m.r;
    svg.append("text").attr("x", xa).attr("y", 12).attr("text-anchor", "middle").attr("class", "strong").text(o.left);
    svg.append("text").attr("x", xb).attr("y", 12).attr("text-anchor", "middle").attr("class", "strong").text(o.right);
    svg.append("line").attr("x1", xa).attr("x2", xa).attr("y1", m.t - 6).attr("y2", H - m.b).attr("stroke", c.line);
    svg.append("line").attr("x1", xb).attr("x2", xb).attr("y1", m.t - 6).attr("y2", H - m.b).attr("stroke", c.line);
    const place = (vals) => { const s = vals.map((v, i) => ({ i, y: y(v) })).sort((a, b) => a.y - b.y); for (let k = 1; k < s.length; k++) if (s[k].y - s[k - 1].y < 13) s[k].y = s[k - 1].y + 13; const out = []; s.forEach((p) => out[p.i] = p.y); return out; };
    const ya = place(o.rows.map((r) => r.a)), yb = place(o.rows.map((r) => r.b));
    o.rows.forEach((r, i) => {
      const up = r.b - r.a;
      const col = Math.abs(up) < (o.flat ?? .5) ? c.grey : (up > 0 ? c.accent : c.navy);
      svg.append("line").attr("x1", xa).attr("x2", xb).attr("y1", y(r.a)).attr("y2", y(r.b)).attr("stroke", col).attr("stroke-width", Math.abs(up) < (o.flat ?? .5) ? 1.4 : 2.4);
      svg.append("circle").attr("cx", xa).attr("cy", y(r.a)).attr("r", 3.5).attr("fill", col);
      svg.append("circle").attr("cx", xb).attr("cy", y(r.b)).attr("r", 3.5).attr("fill", col);
      svg.append("text").attr("x", xa - 8).attr("y", ya[i] + 4).attr("text-anchor", "end").text(`${r.name} ${nf(1)(r.a)}%`);
      svg.append("text").attr("x", xb + 8).attr("y", yb[i] + 4).attr("class", "v").style("fill", col === c.grey ? null : col).text(`${nf(1)(r.b)}% ${r.name}`);
    });
  }

  // ---------- Calendario anual ----------
  // o.rows [{name, marks:[{m: 0-11, d?: day, label}], every?: "week"|"month"|"quarter"}]
  function calendar(el, o) {
    const c = P();
    const rowH = 30;
    const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    const { svg, W } = frame(el, o.rows.length * rowH + 30);
    svg.attr("aria-label", o.aria || "");
    const labW = Math.min(W * .38, Math.max(...o.rows.map((r) => textW(svg, r.name))) + 14);
    const x = d3.scaleLinear().domain([0, 12]).range([labW, W - 4]);
    months.forEach((mm, i) => {
      svg.append("rect").attr("x", x(i)).attr("y", 18).attr("width", x(1) - x(0) - 2).attr("height", o.rows.length * rowH).attr("fill", i % 2 ? "transparent" : c.grid).attr("opacity", .6);
      svg.append("text").attr("x", x(i + .5)).attr("y", 12).attr("text-anchor", "middle").text(mm);
    });
    const tip = tooltip(el);
    o.rows.forEach((r, i) => {
      const yy = 18 + i * rowH + rowH / 2;
      svg.append("text").attr("x", labW - 10).attr("y", yy + 4).attr("text-anchor", "end").attr("class", "strong").text(r.name);
      r.marks.forEach((mk) => {
        const xx = x(mk.m + ((mk.d || 15) - 1) / 31);
        const col = mk.color || (r.color === "navy" ? c.navy : c.accent);
        const node = mk.shape === "bar"
          ? svg.append("rect").attr("x", xx - 1.5).attr("y", yy - 8).attr("width", 3).attr("height", 16).attr("rx", 1.5).attr("fill", col)
          : svg.append("circle").attr("cx", xx).attr("cy", yy).attr("r", mk.r || 6).attr("fill", col).attr("stroke", c.panel).attr("stroke-width", 1.5);
        node.on("mousemove", (ev) => tip.show(ev, [r.name, { t: mk.label, m: true }])).on("mouseleave", () => tip.hide());
      });
    });
  }

  // ---------- Abanico de proyecciones ----------
  function fan(el, o) {
    const c = P();
    const h = o.height || 300;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const m = { t: 16, r: 150, b: 26, l: 40 };
    const allY = [...o.history.map((d) => d.y), ...o.paths.flatMap((p) => p.points.map((d) => d.y))];
    const x = d3.scaleLinear().domain([o.history[0].x, o.xMax]).range([m.l, W - m.r]);
    const y = d3.scaleLinear().domain([0, d3.max(allY) * 1.05]).nice().range([H - m.b, m.t]);
    svg.append("g").attr("class", "gridline").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(W - m.l - m.r))).call((g) => g.selectAll("text").attr("x", -6));
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b})`).call(d3.axisBottom(x).ticks(6).tickFormat(d3.format("d")).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1.1em"));
    // banda entre el mínimo y el máximo de las proyecciones
    if (o.band) {
      const area = d3.area().x((d) => x(d.x)).y0((d) => y(d.lo)).y1((d) => y(d.hi));
      svg.append("path").attr("d", area(o.band)).attr("fill", c.soft);
    }
    const ln = d3.line().x((d) => x(d.x)).y((d) => y(d.y));
    const tip = tooltip(el);
    const lastH = o.history.at(-1);
    let prevY = -Infinity;
    o.paths.sort((a, b) => a.points.at(-1).y - b.points.at(-1).y).forEach((p) => {
      const pts = [lastH, ...p.points];
      svg.append("path").attr("d", ln(pts)).attr("fill", "none").attr("stroke", p.color || c.accent2).attr("stroke-width", 1.6).attr("stroke-dasharray", "4 4");
      p.points.forEach((d) => svg.append("circle").attr("cx", x(d.x)).attr("cy", y(d.y)).attr("r", 3.5).attr("fill", p.color || c.accent2).on("mousemove", (ev) => tip.show(ev, [p.name, { t: `${d.x}: ${nf(1)(d.y)} billones`, m: true }])).on("mouseleave", () => tip.hide()));
    });
    // etiquetas al final, separadas
    const at2030 = o.paths.map((p) => (p.points.find((d) => d.x === 2030) || {}).y).filter((v) => v != null);
    if (at2030.length) {
      const lo = d3.min(at2030), hi = d3.max(at2030);
      svg.append("line").attr("x1", x(2030) - 10).attr("x2", x(2030) - 10).attr("y1", y(hi)).attr("y2", y(lo)).attr("stroke", c.accent).attr("stroke-width", 2);
      svg.append("text").attr("x", x(2030) - 16).attr("y", y(hi) - 10).attr("text-anchor", "end").attr("class", "strong").style("fill", c.accent).text(`2030: ${nf(1)(lo)}–${nf(1)(hi)} bn · ${at2030.length} fuentes`);
    }
    const ends = o.paths.filter((p) => p.points.at(-1).x > 2030).map((p) => ({ p, d: p.points.at(-1) })).sort((a, b) => y(b.d.y) - y(a.d.y));
    let last = Infinity;
    ends.forEach(({ p, d }) => { let yy = y(d.y) + 4; if (yy > last - 13) yy = last - 13; last = yy; svg.append("text").attr("x", x(d.x) + 8).attr("y", yy).text(`${p.name} ${nf(1)(d.y)}`); });
    svg.append("path").attr("d", ln(o.history)).attr("fill", "none").attr("stroke", c.navy).attr("stroke-width", 2.6);
    o.history.forEach((d) => svg.append("circle").attr("cx", x(d.x)).attr("cy", y(d.y)).attr("r", 2.5).attr("fill", c.navy).on("mousemove", (ev) => tip.show(ev, [String(d.x), { t: `${nf(2)(d.y)} billones${d.est ? " (estimado)" : ""}`, m: true }])).on("mouseleave", () => tip.hide()));
  }

  // ---------- Mancuernas: AFORE (azul) contra referencia (gris) ----------
  // rows [{label, a: referencia, b: valor}], o.aName, o.bName, o.fmt
  function dumbbell(el, rows, o = {}) {
    const c = P();
    const rowH = 30;
    const { svg, W } = frame(el, rows.length * rowH + 30);
    svg.attr("aria-label", o.aria || "");
    const labW = Math.min(W * .4, Math.max(...rows.map((r) => textW(svg, r.label))) + 12);
    const vals = rows.flatMap((r) => [r.a, r.b]).filter((v) => v != null);
    const x = d3.scaleLinear().domain([0, d3.max(vals) * 1.12]).range([labW, W - 50]);
    const fmt = o.fmt || ((v) => nf(1)(v) + "%");
    svg.append("g").attr("class", "gridline").attr("transform", `translate(0,${rows.length * rowH + 6})`).call(d3.axisBottom(x).ticks(5).tickSize(-(rows.length * rowH)).tickFormat((v) => v + "%")).call((g) => g.selectAll("text").attr("dy", "1em"));
    const tip = tooltip(el);
    rows.forEach((r, i) => {
      const yy = i * rowH + rowH / 2 + 4;
      svg.append("text").attr("x", labW - 10).attr("y", yy + 4).attr("text-anchor", "end").text(r.label);
      if (r.a != null && r.b != null) svg.append("line").attr("x1", x(r.a)).attr("x2", x(r.b)).attr("y1", yy).attr("y2", yy).attr("stroke", c.accent3).attr("stroke-width", 3);
      if (r.a != null) svg.append("circle").attr("cx", x(r.a)).attr("cy", yy).attr("r", 6).attr("fill", c.grey);
      if (r.b != null) {
        svg.append("circle").attr("cx", x(r.b)).attr("cy", yy).attr("r", 7).attr("fill", c.accent).attr("stroke", c.panel).attr("stroke-width", 1.5)
          .on("mousemove", (ev) => tip.show(ev, [r.label, { t: `${o.bName || "AFORE"}: ${fmt(r.b)}` }, { t: `${o.aName || "Sistema"}: ${r.a == null ? "s/d" : fmt(r.a)}`, m: true }])).on("mouseleave", () => tip.hide());
        svg.append("text").attr("class", "v").attr("x", x(Math.max(r.b, r.a ?? 0)) + 12).attr("y", yy + 4).text(fmt(r.b));
      } else {
        svg.append("text").attr("x", x(r.a ?? 0) + 12).attr("y", yy + 4).text("s/d");
      }
    });
  }

  // ---------- Franja: un punto por AFORE en cada categoría ----------
  // o.cats, o.series [{key, name, values}], o.highlight
  function strip(el, o) {
    const c = P();
    const h = o.height || 260;
    const { svg, W, H } = frame(el, h);
    svg.attr("aria-label", o.aria || "");
    const m = { t: 14, r: 12, b: 30, l: 40 };
    const x = d3.scalePoint().domain(o.cats).range([m.l, W - m.r]).padding(.5);
    const vals = o.series.flatMap((s) => s.values).filter((v) => v != null);
    const y = d3.scaleLinear().domain([d3.min(vals) - .3, d3.max(vals) + .3]).nice().range([H - m.b, m.t]);
    svg.append("g").attr("class", "gridline").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(W - m.l - m.r)).tickFormat((v) => v + "%")).call((g) => g.selectAll("text").attr("x", -6));
    svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickSize(0)).call((g) => g.selectAll("text").attr("dy", "1.1em"));
    const tip = tooltip(el);
    const hl = o.highlight;
    const sel = o.series.find((s) => s.key === hl);
    if (sel) svg.append("path").attr("d", d3.line().defined((v) => v != null).x((_, j) => x(o.cats[j])).y((v) => y(v))(sel.values)).attr("fill", "none").attr("stroke", c.accent).attr("stroke-width", 2);
    [...o.series].sort((a) => a.key === hl ? 1 : -1).forEach((s) => {
      s.values.forEach((v, j) => {
        if (v == null) return;
        const on = s.key === hl;
        svg.append("circle").attr("cx", x(o.cats[j]) + (on ? 0 : 0)).attr("cy", y(v)).attr("r", on ? 6 : 4).attr("fill", on ? c.accent : c.grey).attr("opacity", on ? 1 : .85).attr("stroke", c.panel).attr("stroke-width", 1)
          .on("mousemove", (ev) => {
            const rank = [...o.series].filter((t) => t.values[j] != null).sort((a, b) => b.values[j] - a.values[j]).findIndex((t) => t.key === s.key) + 1;
            tip.show(ev, [`${s.name} · ${o.cats[j]}`, { t: `${nf(2)(v)}% · lugar ${rank} de ${o.series.filter((t) => t.values[j] != null).length}`, m: true }]);
          }).on("mouseleave", () => tip.hide());
      });
    });
  }

  // Mapa de calor para celdas de tabla (azul más intenso = mayor)
  function heat(v, lo, hi) {
    if (v == null || isNaN(v)) return {};
    const t = Math.max(0, Math.min(1, (v - lo) / ((hi - lo) || 1)));
    const col = d3.interpolateRgb("#F3F7FC", "#2E75B6")(t);
    return { background: col, color: t > .55 ? "#fff" : "" };
  }

  function legend(el, items) {
    el.replaceChildren(...items.map((it) => { const s = document.createElement("span"); const i = document.createElement("i"); i.style.background = it.color; s.append(i, document.createTextNode(it.name)); return s; }));
  }

  const drawers = [];
  function register(fn) { drawers.push(fn); try { fn(); } catch (e) { console.error(e); } }
  function redrawAll() { drawers.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } }); }
  let t; window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(redrawAll, 150); });

  window.Charts = { lines, stacked, treemap, bump, hbars, columns, waffle, glide, slope, calendar, fan, dumbbell, strip, heat, legend, register, redrawAll, SEQ, P, nf };
})();
