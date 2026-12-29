"""Arma data/historico.js a partir de los informes trimestrales de CONSAR al Congreso.

Entrada: data/raw/consar_informes/<YYYY-MM>.json (uno por informe, extraído de los PDFs de CONSAR).
Salida:  data/historico.js (window.AFORES.historico)

Uso:  python scripts/build_historico.py
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
RAW = ROOT / "data" / "raw" / "consar_informes"
OUT = ROOT / "data" / "historico.js"

# Nombres canónicos. Las AFOREs cambiaron de nombre o se fusionaron con los años.
CANON = {
    "xxi-banorte": "XXI Banorte", "xxi banorte": "XXI Banorte", "banorte": "XXI Banorte",
    "citibanamex": "Banamex", "banamex": "Banamex",
    "pensionissste": "PensionISSSTE",
    "profuturo gnp": "Profuturo", "profuturo": "Profuturo",
    "sura": "SURA", "coppel": "Coppel", "principal": "Principal", "invercap": "Invercap",
    "azteca": "Azteca", "inbursa": "Inbursa", "metlife": "MetLife",
}


def canon(name):
    key = " ".join(name.replace("Afore", "").split()).strip().lower()
    return CANON.get(key, name.strip())


def is_total(name):
    n = name.lower()
    return any(w in n for w in ("total", "sistema", "promedio"))


def year_of(periodo):
    y, m = periodo.split("-")
    return int(y), int(m)


def label_of(periodo):
    y, m = year_of(periodo)
    return str(y) if m == 12 else {3: "mar", 6: "jun", 9: "sep"}.get(m, str(m)) + "-" + str(y)[2:]


def num(v):
    return None if v is None else float(v)


def main():
    files = sorted(RAW.glob("*.json"))
    reports = [json.loads(f.read_text(encoding="utf-8")) for f in files]
    reports.sort(key=lambda d: d["periodo"])

    periodos = [{"periodo": d["periodo"], "x": year_of(d["periodo"])[0], "label": label_of(d["periodo"]),
                 "fuente": d.get("fuente_titulo"), "url": d.get("fuente_url")} for d in reports]

    afores = {}

    def slot(name):
        n = canon(name)
        return afores.setdefault(n, {"afore": n, "aum": {}, "share": {}, "extranjeros": {}, "cuentas": {},
                                     "traspasos": {}, "rend_nominal": {}, "irn_prom": {}})

    sistema = {"aum": {}, "composicion": {}, "rend_ventana": {}, "plusvalias": {}}
    for d in reports:
        x = year_of(d["periodo"])[0]
        sistema["aum"][x] = num(d.get("aum_total_mmdp"))
        total = d.get("aum_total_mmdp") or sum(a["total_mmdp"] for a in d["aum_por_afore"])
        d["aum_por_afore"] = [a for a in d["aum_por_afore"] if not is_total(a["afore"])]
        for a in d["aum_por_afore"]:
            s = slot(a["afore"])
            s["aum"][x] = round(s["aum"].get(x, 0) + a["total_mmdp"], 3)
        for a in d["aum_por_afore"]:
            s = afores[canon(a["afore"])]
            s["share"][x] = round(s["aum"][x] / total * 100, 2)
        for a in d.get("extranjeros_por_afore_pct") or []:
            if is_total(a["afore"]):
                continue
            if a.get("pct") is not None:
                slot(a["afore"])["extranjeros"][x] = a["pct"]
        for a in d.get("cuentas_por_afore") or []:
            if is_total(a["afore"]):
                continue
            slot(a["afore"])["cuentas"][x] = a["cuentas"]
        for a in d.get("traspasos_netos_mdp") or []:
            if is_total(a["afore"]):
                continue
            slot(a["afore"])["traspasos"][x] = round(a["neto"] / 1000, 2)  # mil millones
        rn = d.get("rend_nominal_por_afore") or {}
        sistema["rend_ventana"][x] = rn.get("ventana")
        for a in rn.get("datos") or []:
            if a.get("pct") is not None and not is_total(a["afore"]):
                slot(a["afore"])["rend_nominal"][x] = a["pct"]
        irn = d.get("irn") or {}
        for a in irn.get("datos") or []:
            vals = a.get("v")
            if vals is None:
                vals = [v for k, v in a.items() if k != "afore" and isinstance(v, (int, float))]
            vals = [v for v in vals if v is not None]
            if vals and not is_total(a["afore"]):
                slot(a["afore"])["irn_prom"][x] = round(sum(vals) / len(vals), 2)

        c = d.get("composicion_sistema_pct") or {}
        estr = c.get("estructurados_ckd_cerpi")
        if estr is None:
            estr = (c.get("ckd") or 0) + (c.get("cerpi") or 0)
        sistema["composicion"][x] = {
            "gub": c.get("gub"), "privados_nac": c.get("privados_nac"), "estructurados": estr or None,
            "ckd": c.get("ckd") if c.get("cerpi") is not None else None, "cerpi": c.get("cerpi"),
            "fibras": c.get("fibras"), "rv_nac": c.get("rv_nac"), "deuda_intl": c.get("deuda_intl"),
            "rv_intl": c.get("rv_intl"), "mercancias": c.get("mercancias"), "otros": c.get("otros"),
        }
        pm = d.get("plusminusvalias_mmdp")
        if isinstance(pm, list):
            sistema["plusvalias"][x] = [{"tipo": p["tipo"], "monto": p["monto"]} for p in pm if p.get("monto") is not None]

    last = reports[-1]
    rc = last.get("recursos_canalizados_mmdp")
    ultimo = {
        "periodo": last["periodo"], "label": label_of(last["periodo"]),
        "irn": last.get("irn"),
        "rend_real": last.get("rend_real_por_afore"),
        "recursos_canalizados": rc,
    }

    out = {
        "nota": "Generado por scripts/build_historico.py a partir de los informes trimestrales de CONSAR al Congreso (un informe por año: 4T, y el último disponible de 2026). Montos en miles de millones de pesos (mmdp).",
        "periodos": periodos,
        "afores": sorted(afores.values(), key=lambda a: -(a["aum"].get(periodos[-1]["x"]) or 0)),
        "sistema": sistema,
        "ultimo": ultimo,
        "notas_por_informe": {d["periodo"]: d.get("notas", "") for d in reports},
    }
    OUT.write_text("// Generado por scripts/build_historico.py. No editar a mano.\nwindow.AFORES = window.AFORES || {};\nAFORES.historico = "
                   + json.dumps(out, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"{len(reports)} informes -> {OUT} ({OUT.stat().st_size // 1024} KB); AFOREs: {[a['afore'] for a in out['afores']]}")


if __name__ == "__main__":
    main()
