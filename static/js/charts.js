// Gráficas SVG mínimas, sin dependencias. Se redibujan al cambiar el ancho.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];

  function svgEl(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function measure(svg, texts) {
    let max = 0;
    for (const t of texts) {
      const n = svgEl("text", { x: 0, y: 0 }, svg);
      n.textContent = t;
      max = Math.max(max, n.getComputedTextLength());
      n.remove();
    }
    return max;
  }

  function tipFor(el) {
    let tip = el.querySelector(".tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "tip";
      tip.hidden = true;
      el.appendChild(tip);
    }
    return tip;
  }

  function bindTip(el, node, text) {
    const tip = tipFor(el);
    node.addEventListener("mousemove", (ev) => {
      const r = el.getBoundingClientRect();
      tip.textContent = text;
      tip.hidden = false;
      const x = Math.min(ev.clientX - r.left + 12, r.width - tip.offsetWidth - 4);
      tip.style.left = Math.max(0, x) + "px";
      tip.style.top = (ev.clientY - r.top - 34) + "px";
    });
    node.addEventListener("mouseleave", () => { tip.hidden = true; });
  }

  // Barras horizontales. rows: [{label, value, text, color, opacity, tip}]
  function hbar(el, rows, opts = {}) {
    el.replaceChildren();
    const W = Math.max(280, el.clientWidth);
    const rowH = opts.rowH || 30;
    const H = rows.length * rowH + 8;
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": opts.aria || "" }, el);
    const labelW = Math.min(W * 0.45, measure(svg, rows.map((r) => r.label)) + 10);
    const valW = measure(svg, rows.map((r) => r.text)) + 10;
    const max = opts.max || Math.max(...rows.map((r) => Math.abs(r.value)));
    const plotW = Math.max(40, W - labelW - valW);
    rows.forEach((r, i) => {
      const y = i * rowH + 4;
      const lab = svgEl("text", { x: labelW - 8, y: y + rowH / 2 + 4, "text-anchor": "end" }, svg);
      lab.textContent = r.label;
      const w = Math.max(1, (Math.abs(r.value) / max) * plotW);
      const b = svgEl("rect", {
        class: "bar", x: labelW, y: y + 5, width: w, height: rowH - 10, rx: 3,
        style: `fill:${r.color || opts.color || COLORS[0]};opacity:${r.opacity ?? 1}`
      }, svg);
      const v = svgEl("text", { class: "v", x: labelW + w + 6, y: y + rowH / 2 + 4 }, svg);
      v.textContent = r.text;
      if (r.tip) bindTip(el, b, r.tip);
    });
  }

  // Columnas verticales. rows: [{label, value, text, opacity, tip}]
  function vbar(el, rows, opts = {}) {
    el.replaceChildren();
    const W = Math.max(280, el.clientWidth);
    const H = opts.height || 230;
    const top = 22, bottom = 26;
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": opts.aria || "" }, el);
    const max = opts.max || Math.max(...rows.map((r) => r.value));
    const min = opts.min ?? 0;
    const band = W / rows.length;
    const bw = Math.min(56, band * 0.62);
    const plotH = H - top - bottom;
    svgEl("line", { class: "grid-line", x1: 0, x2: W, y1: H - bottom, y2: H - bottom }, svg);
    rows.forEach((r, i) => {
      const h = Math.max(1, ((r.value - min) / (max - min)) * plotH);
      const x = i * band + (band - bw) / 2;
      const y = H - bottom - h;
      const b = svgEl("rect", {
        class: "bar", x, y, width: bw, height: h, rx: 3,
        style: `fill:${r.color || opts.color || COLORS[0]};opacity:${r.opacity ?? 1}`
      }, svg);
      const v = svgEl("text", { class: "v", x: x + bw / 2, y: y - 6, "text-anchor": "middle" }, svg);
      v.textContent = r.text;
      const l = svgEl("text", { x: x + bw / 2, y: H - 8, "text-anchor": "middle" }, svg);
      l.textContent = r.label;
      if (r.tip) bindTip(el, b, r.tip);
    });
  }

  // Barras horizontales agrupadas. cats: etiquetas; series: [{name, values}]
  function groupedH(el, cats, series, opts = {}) {
    el.replaceChildren();
    const W = Math.max(280, el.clientWidth);
    const barH = 9, gap = 3, groupGap = 14;
    const groupH = series.length * (barH + gap) + groupGap;
    const H = cats.length * groupH + 4;
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": opts.aria || "" }, el);
    const labelW = Math.min(W * 0.42, measure(svg, cats) + 10);
    const valW = 44;
    const all = series.flatMap((s) => s.values.filter((v) => v != null));
    const max = opts.max || Math.max(...all);
    const plotW = Math.max(40, W - labelW - valW);
    cats.forEach((c, i) => {
      const y0 = i * groupH + 2;
      const lab = svgEl("text", { x: labelW - 8, y: y0 + (series.length * (barH + gap)) / 2 + 4, "text-anchor": "end" }, svg);
      lab.textContent = c;
      series.forEach((s, j) => {
        const val = s.values[i];
        const y = y0 + j * (barH + gap);
        if (val == null) {
          const t = svgEl("text", { x: labelW, y: y + barH - 1, style: "font-size:10px" }, svg);
          t.textContent = "s/d";
          return;
        }
        const w = Math.max(1, (val / max) * plotW);
        const b = svgEl("rect", { class: "bar", x: labelW, y, width: w, height: barH, rx: 2, style: `fill:${COLORS[j % COLORS.length]}` }, svg);
        const v = svgEl("text", { class: "v", x: labelW + w + 5, y: y + barH - 1, style: "font-size:10.5px" }, svg);
        v.textContent = val.toFixed(1) + "%";
        bindTip(el, b, `${c} · ${s.name}: ${val.toFixed(1)}%`);
      });
    });
  }

  function legend(el, names) {
    el.replaceChildren();
    names.forEach((n, i) => {
      const s = document.createElement("span");
      s.style.setProperty("--sw", COLORS[i % COLORS.length]);
      s.textContent = n;
      el.appendChild(s);
    });
  }

  // Registro de dibujos para redibujar al cambiar el ancho.
  const drawers = [];
  function register(fn) { drawers.push(fn); fn(); }
  function redrawAll() { drawers.forEach((fn) => fn()); }
  let t;
  window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(redrawAll, 120); });

  window.Charts = { hbar, vbar, groupedH, legend, register, redrawAll, COLORS };
})();
