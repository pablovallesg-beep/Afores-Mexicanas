# AFOREs en México

Tablero para entender a las AFOREs desde una casa de bolsa: estructura, marco regulatorio, límites de inversión, cartera, flujos, calendario de publicaciones, por qué operan directo en el extranjero en vez de por el SIC, y dónde se les puede dar servicio.

## Cómo está hecho

Sitio estático sin build ni dependencias. Se abre `index.html` directo en el navegador o se publica en Netlify (`netlify.toml`).

- `data/*.js`: todas las cifras, cada una con su fecha de corte y su fuente. **Para actualizar números, solo se tocan estos archivos.**
  - `mercado.js`: activos, AFOREs, proyecciones, comisiones, cuota CEAV, flujos, IRN, traspasos
  - `regulacion.js`: autoridades, gobierno interno, límites, reglas para brókers, reformas
  - `cartera.js`: composición del sistema, por AFORE y por SIEFORE, tenencia de bonos, instrumentos
  - `sic.js`: el análisis del SIC frente a la operación directa
  - `operacion.js`: calendario de publicaciones, flujos, incentivos, oportunidades y preguntas
  - `historico.js`: serie anual 2012–2026 por AFORE (activos, participación, extranjeros, IRN, rendimientos, cuentas, traspasos) y del sistema (mezcla de activos, plusvalías por instrumento, recursos canalizados). **Generado, no editar a mano.**
  - `raw/consar_informes/*.json`: lo extraído de cada informe trimestral de CONSAR al Congreso (4T de cada año y el último de 2026), con la URL del PDF y notas de cada informe.
- `scripts/build_historico.py`: arma `historico.js` desde `data/raw/`. Para agregar un informe nuevo: guardar su JSON en `data/raw/consar_informes/` y correr `python scripts/build_historico.py`.
- `static/js/charts.js`: gráficas con d3 (líneas con resalte, áreas apiladas, treemap, bump, waffle, trayectoria de límites, abanico, calendario)
- `static/js/app.js`: pinta las pestañas a partir de los datos

## Fuentes para actualizar

| Dato | Fuente | Frecuencia |
|---|---|---|
| Tenencia de bonos por sector | Banxico, tenencia de valores gubernamentales | Semanal |
| Activos, cartera, traspasos, comisiones | CONSAR SISET | Mensual |
| IRN | CONSAR | Mensual |
| Límites vigentes por SIEFORE | consar.gob.mx/gobmx/Aplicativo/Limites_Inversion | Trimestral |
| Informe al Congreso | CONSAR | Trimestral |
| Volumen del SIC | Reportes trimestrales de Grupo BMV | Trimestral |

Investigación inicial: 28-dic-2026. Las cifras de 2026 que vienen de prensa deben cotejarse en SISET antes de citarse.
