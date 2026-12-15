# DESIGN_TOKENS.md — Lumen Week 2027

> **Versión:** 0.3 (manual de identidad + paquete de recursos + decisiones del equipo del 2026-12-13)
> **Fecha:** 2026-12-13
> **Evento:** 23–27 de febrero de 2027 · Guayaquil · ESPOL · UCSG · Ecotec

## 0. Fuentes de verdad y convención

Orden de autoridad cuando dos fuentes se contradicen:

1. **Manual de identidad visual** (PDF, 12 páginas) → manda.
2. **Paquete de recursos** (`OneDrive_2026-12-13.zip`: logos, mascotas, logos de aliados) → manda sobre Instagram.
3. **Instagram** [@lumen.week.ec](https://www.instagram.com/lumen.week.ec/) → contexto de tono y uso real. Sus piezas usan el logotipo anterior y no siguen en todo el manual.
4. **Propuesto** → decisión técnica para la landing que ninguna fuente fija.

Etiquetas: **Oficial** (declarado en el manual) · **Confirmado** (tomado de las láminas del manual, no declarado como token, y aprobado por el equipo el 2026-12-13) · **Observado** (visible en los recursos o en Instagram, sin confirmar) · **Derivado** (calculado a partir de valores oficiales) · **Propuesto**.

### Decisiones del equipo (2026-12-13)

| # | Decisión | Efecto en este documento |
|---|---|---|
| 1 | La "E" de LUMEN **se mantiene en blanco**. Solo "2027" va en ámbar | Prevalece sobre el texto de la p. 3 del manual ("con la E en ámbar"), que no coincide con los PNG del logo. Ver §4.1 |
| 2 | **Prevalece el logo del manual** | La versión anterior y el wordmark que aparece en Instagram no se usan en la landing |
| 3 | **Se mantienen las superficies y grises** obtenidos del manual (`#0B1328`, `#0F1835`, `#1A2747`, `#B8C6E3`, `#909BB9`, `#F6F7FC`) | Pasan de "Observado" a "Confirmado" |

### Qué cambió respecto a v0.1

| Tema | v0.1 (Instagram) | v0.2 (manual) |
|---|---|---|
| Tipografía | Montserrat + Inter (identificación visual mía) | **Poppins**, títulos 600/700/800 y textos 400/500/600 |
| Fondo base | `#0e1532` (medido) | **`#080E20`** Azul Medianoche |
| Acento | `#fbb805` (medido) | **`#FFB800`** Ámbar Prisma |
| Segundo color | `#3cd5d0` (teal medido del reflejo) | **`#38BDF8`** Cian Refracción (azul cielo, no teal) |
| Texto | `#f6f5f3` blanco cálido (medido) | **`#FFFFFF`** Blanco Puro |
| Proporción | ≤10 % ámbar, ≤5 % cian | **70 medianoche · 15 blanco · 10 cian · 5 ámbar** |
| Versión clara | "no hay evidencia" | **Sí existe**: blanco es fondo aprobado y hay logo para fondo claro |
| Brillo en el prisma | propuse `drop-shadow` ámbar | **Prohibido** en el logo: sin sombras, biseles, brillos ni contornos |
| "Blanco/negro puro prohibido" | regla mía | **Eliminada**: el manual usa `#FFFFFF` |
| Espectro arcoíris | 6 tonos decorativos | **Eliminado**: los rayos del manual son blanco, cian, gris y ámbar |
| Recursos gráficos | prisma, rayo, cono de luz, grilla de calendario | **Trayectorias, malla geométrica, destellos** (los de Instagram pasan a opcionales) |

---

## 1. Concepto y mensaje

- **Concepto:** "La luz entra como idea y sale como acción."
- **Entra → sale:** Conocimiento (charlas, talleres y ciencia de la fotónica) · Experiencias (práctica directa en talleres y laboratorios) · Conexiones (capítulos, universidades y empresas en un mismo lugar) · Proyectos (ideas que terminan en el hackathon y siguen después).
- **Lema:** "La luz conecta, mueve y transforma."
- **Cierre de marca:** "Logo para firmar. Lumi para acompañar."
- **Descriptor oficial:** "Cinco días de charlas, talleres, feria de capítulos y hackathon en ESPOL, UCSG y Ecotec."
- **Firma de datos:** `23 — 27 FEB 2027 · Guayaquil · ESPOL · UCSG · Ecotec`
- **Sedes (Instagram):** charlas y prácticas en ECOTEC · feria y hackathon en la UCSG.

---

## 2. Color

Identidad nocturna: Medianoche domina, Ámbar marca la acción, Cian apoya lo técnico, Blanco es texto y aire.

### 2.1 Paleta oficial (manual p. 6)

| Rol | Token | HEX | OKLCH | RGB | Uso según el manual |
|---|---|---|---|---|---|
| **Fondo base** | `--lw-midnight` | `#080E20` | `oklch(16.9% 0.039 268)` | 8 14 32 | "Da profundidad y hace brillar todo lo demás." |
| **Acento** | `--lw-amber` | `#FFB800` | `oklch(82.7% 0.171 81)` | 255 184 0 | "Llamadas a la acción y datos clave." |
| **Apoyo** | `--lw-cyan` | `#38BDF8` | `oklch(75.4% 0.139 233)` | 56 189 248 | "Tecnología, líneas y detalles." |
| **Texto y aire** | `--lw-white` | `#FFFFFF` | `oklch(100% 0 0)` | 255 255 255 | "Texto y aire." |

**Proporción de uso (Oficial):** 70 % medianoche · 15 % blanco · 10 % cian · 5 % ámbar. Se aplica como presupuesto de área por vista: el ámbar es escaso a propósito, y el texto en ámbar cuenta dentro de ese 5 %.

### 2.2 Roles de interfaz

Los grises azulados y superficies salen de las láminas del propio manual (muestreo de píxeles del PDF a 3840×2160). El manual no los declara como tokens; el equipo los aprobó el 2026-12-13, por eso figuran como "Confirmado".

| Rol | Token | HEX | OKLCH | Origen |
|---|---|---|---|---|
| Fondo | `--lw-bg` | `#080E20` | `oklch(16.9% 0.039 268)` | Oficial |
| Panel hundido | `--lw-panel` | `#0B1328` | `oklch(19.2% 0.044 267)` | Confirmado (tarjeta grande, p. 3) |
| **Superficie** (tarjetas) | `--lw-surface` | `#0F1835` | `oklch(21.9% 0.058 268)` | Confirmado (tarjetas del manual) |
| Superficie elevada / línea decorativa | `--lw-surface-raised` | `#1A2747` | `oklch(27.9% 0.062 266)` | Confirmado (logo "reversa", sticker, barra de proporción) |
| **Texto primario** | `--lw-text` | `#FFFFFF` | `oklch(100% 0 0)` | Oficial |
| Texto secundario | `--lw-text-2` | `#B8C6E3` | `oklch(82.5% 0.044 265)` | Confirmado (descripciones) |
| Texto atenuado | `--lw-text-3` | `#909BB9` | `oklch(69.1% 0.046 269)` | Confirmado (pie de página, etiquetas) |
| **Acento** | `--lw-accent` | `#FFB800` | `oklch(82.7% 0.171 81)` | Oficial |
| Acento hover | `--lw-accent-hover` | `#FFCA49` | `oklch(86.4% 0.152 86)` | Derivado |
| Acento pressed | `--lw-accent-pressed` | `#E7A100` | `oklch(75.8% 0.158 78)` | Derivado |
| **Apoyo / foco** | `--lw-cyan` | `#38BDF8` | `oklch(75.4% 0.139 233)` | Oficial |
| Apoyo hover | `--lw-cyan-hover` | `#5CCDFF` | `oklch(80.3% 0.124 230)` | Derivado |
| Borde de componente | `--lw-border` | `#6B799F` | `oklch(57.9% 0.061 269)` | Derivado (garantiza 3:1) |
| Texto sobre ámbar o cian | `--lw-on-accent` | `#080E20` | `oklch(16.9% 0.039 268)` | Oficial (Medianoche) |

**Variante clara** ("fondo blanco" es fondo aprobado; ejemplos: logo para fondo claro y credencial).

| Rol | Token | HEX | OKLCH | Origen |
|---|---|---|---|---|
| Fondo claro | `--lw-paper` | `#F6F7FC` | `oklch(97.7% 0.007 277)` | Confirmado (credencial p. 10, tarjeta de logo claro) |
| Blanco | `--lw-white` | `#FFFFFF` | `oklch(100% 0 0)` | Oficial |
| Tinta primaria | `--lw-ink` | `#080E20` | `oklch(16.9% 0.039 268)` | Oficial (texto del logo claro y del credencial) |
| Tinta secundaria | `--lw-ink-2` | `#3D4760` | `oklch(40.0% 0.044 268)` | Derivado |

### 2.3 Verificación de contraste WCAG 2.x AA

Umbrales: texto normal ≥ 4.5:1 · texto grande (≥ 24 px, o ≥ 18.66 px en negrita) y componentes de UI ≥ 3:1. Calculado con luminancia relativa sRGB mediante script.

**Texto sobre fondos oscuros**

| Primer plano | `bg` `#080E20` | `panel` `#0B1328` | `surface` `#0F1835` | `raised` `#1A2747` | Veredicto |
|---|---|---|---|---|---|
| `text` `#FFFFFF` | 19.20 | 18.45 | 17.47 | 14.74 | AA ✔ |
| `text-2` `#B8C6E3` | 11.17 | 10.74 | 10.17 | 8.58 | AA ✔ |
| `text-3` `#909BB9` | 6.92 | 6.66 | 6.30 | 5.32 | AA ✔ |
| `accent` `#FFB800` | 11.07 | 10.64 | 10.07 | 8.50 | AA ✔ |
| `cyan` `#38BDF8` | 8.96 | 8.61 | 8.15 | 6.88 | AA ✔ |

**Botones y etiquetas**

| Combinación | Ratio | Veredicto |
|---|---|---|
| `on-accent` `#080E20` sobre `accent` `#FFB800` | 11.07 | AA ✔ |
| `on-accent` sobre `accent-hover` `#FFCA49` | 12.61 | AA ✔ |
| `on-accent` sobre `accent-pressed` `#E7A100` | 8.68 | AA ✔ |
| `on-accent` sobre `cyan` `#38BDF8` | 8.96 | AA ✔ |
| **`#FFFFFF` sobre `#FFB800`** | **1.73** | **✘ Falla. Prohibido** |
| **`#FFFFFF` sobre `#38BDF8`** | **2.14** | **✘ Falla. Prohibido** |

**Variante clara**

| Combinación | Ratio | Veredicto |
|---|---|---|
| `ink` `#080E20` sobre `paper` `#F6F7FC` | 17.94 | AA ✔ |
| `ink` sobre `#FFFFFF` | 19.20 | AA ✔ |
| `ink-2` `#3D4760` sobre `paper` | 8.65 | AA ✔ |
| **`accent` `#FFB800` como texto sobre `paper`/blanco** | **1.62 / 1.73** | **✘ Falla.** En fondo claro el ámbar solo como relleno con texto `ink` encima |
| **`cyan` `#38BDF8` como texto sobre `paper`/blanco** | **2.00 / 2.14** | **✘ Falla.** El cian solo sobre fondos oscuros |

**Componentes de UI (≥ 3:1)**

| Elemento | `bg` | `surface` | `raised` | `paper` | Veredicto |
|---|---|---|---|---|---|
| `border` `#6B799F` (inputs, botón outline) | 4.44 | 4.04 | 3.41 | 4.04 | AA ✔ |
| Anillo de foco `cyan` (sobre oscuro) | 8.96 | 8.15 | 6.88 | — | AA ✔ |
| Anillo de foco `ink` (sobre claro) | — | — | — | 17.94 | AA ✔ |
| `raised` `#1A2747` como borde | 1.30 | — | — | — | Solo decorativo; no delimita controles |

### 2.4 Reglas de uso

- **Fondos aprobados (Oficial):** Medianoche, blanco, ámbar o foto oscura. Ningún otro color de fondo para el logotipo.
- Un solo CTA ámbar por vista. Texto del botón en `on-accent`.
- Cian para líneas, iconos, enlaces sobre fondo oscuro y foco; nunca como color de texto sobre claro.
- En fondo claro: tinta `ink`; el ámbar solo como relleno (cintas, pills, bandas).
- Los enlaces en texto corrido llevan subrayado además del color.

### 2.5 CSS

```css
:root {
  /* paleta oficial */
  --lw-midnight: #080e20;
  --lw-amber: #ffb800;
  --lw-cyan: #38bdf8;
  --lw-white: #ffffff;

  /* fondos y superficies (oscuro) */
  --lw-bg: #080e20;
  --lw-panel: #0b1328;
  --lw-surface: #0f1835;
  --lw-surface-raised: #1a2747;

  /* texto (oscuro) */
  --lw-text: #ffffff;
  --lw-text-2: #b8c6e3;
  --lw-text-3: #909bb9;

  /* acentos */
  --lw-accent: #ffb800;
  --lw-accent-hover: #ffca49;
  --lw-accent-pressed: #e7a100;
  --lw-cyan-hover: #5ccdff;
  --lw-on-accent: #080e20;

  /* bordes */
  --lw-border: #6b799f;

  /* variante clara */
  --lw-paper: #f6f7fc;
  --lw-ink: #080e20;
  --lw-ink-2: #3d4760;
}
```

---

## 3. Tipografía

**Oficial (manual p. 7):** una sola familia, **Poppins**. "Geometría para titular, claridad para leer."

| Uso | Familia | Pesos oficiales |
|---|---|---|
| Títulos | Poppins | SemiBold 600 · Bold 700 · ExtraBold 800 |
| Textos | Poppins | Regular 400 · Medium 500 · SemiBold 600 |

El wordmark "LUMEN WEEK 2027" del logotipo es lettering propio y **no es Poppins**. Siempre se usa el archivo del logo, nunca se compone con texto.

### 3.1 Archivos alojados localmente

Descargados del paquete npm `@fontsource/poppins` 5.3.1 (licencia SIL OFL 1.1, incluida). Poppins es estática, no variable: un archivo por peso, en subconjuntos `latin` y `latin-ext`. Se verificó que `latin` trae todos los caracteres del español (`áéíóúñÁÉÍÓÚÑ¡¿·–—`).

```
public/fonts/
├── poppins-latin-{400,500,600,700,800}-normal.woff2        (≈ 8 KB c/u, 39 KB los cinco)
├── poppins-latin-ext-{400,500,600,700,800}-normal.woff2    (≈ 5.5 KB c/u)
└── LICENSE-Poppins-OFL.txt
```

Estos archivos reemplazan a los de Montserrat e Inter de la v0.1, que ya no se usan.

```css
/* latin-ext */
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 400; font-display: swap; src: url("/fonts/poppins-latin-ext-400-normal.woff2") format("woff2"); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 500; font-display: swap; src: url("/fonts/poppins-latin-ext-500-normal.woff2") format("woff2"); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 600; font-display: swap; src: url("/fonts/poppins-latin-ext-600-normal.woff2") format("woff2"); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 700; font-display: swap; src: url("/fonts/poppins-latin-ext-700-normal.woff2") format("woff2"); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 800; font-display: swap; src: url("/fonts/poppins-latin-ext-800-normal.woff2") format("woff2"); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }

/* latin */
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 400; font-display: swap; src: url("/fonts/poppins-latin-400-normal.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 500; font-display: swap; src: url("/fonts/poppins-latin-500-normal.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 600; font-display: swap; src: url("/fonts/poppins-latin-600-normal.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 700; font-display: swap; src: url("/fonts/poppins-latin-700-normal.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: "Poppins"; font-style: normal; font-weight: 800; font-display: swap; src: url("/fonts/poppins-latin-800-normal.woff2") format("woff2"); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
```

Precarga solo de los tres pesos que pintan el primer pantallazo:

```html
<link rel="preload" href="/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/poppins-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/poppins-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
```

Limitaciones de Poppins: no trae tabulares (`tnum`) ni kerning latino en GPOS (se comprobó en el TTF oficial de Google Fonts y en los woff2). Para cuentas regresivas y horarios, fijar el ancho del contenedor para que no "baile" al cambiar los dígitos.

### 3.2 Tokens y escala

```css
:root {
  --lw-font: "Poppins", system-ui, sans-serif;   /* una sola familia (oficial) */

  /* escala fluida (Propuesto) */
  --lw-fs-hero: clamp(2.5rem, 1.4rem + 5.2vw, 5.5rem);
  --lw-fs-h2:   clamp(1.875rem, 1.3rem + 2.4vw, 3.25rem);
  --lw-fs-h3:   clamp(1.25rem, 1.05rem + 0.9vw, 1.75rem);
  --lw-fs-lead: 1.125rem;
  --lw-fs-body: 1rem;       /* mínimo 16 px en móvil */
  --lw-fs-small: 0.875rem;  /* notas, horarios secundarios */
  --lw-fs-eyebrow: 0.75rem;

  --lw-fw-title: 800;       /* titular principal; 700 para h3, 600 para títulos de tarjeta */
  --lw-fw-text: 400;        /* 500 para énfasis, 600 para datos */

  --lw-lh-title: 1.08;
  --lw-lh-text: 1.6;
  --lw-tracking-title: -0.02em;
  --lw-tracking-eyebrow: 0.14em;
}
```

| Estilo | Peso | Observado en el manual |
|---|---|---|
| H1/H2 de sección | 700–800 | Blanco, interletrado ajustado ("Noche profunda, destellos precisos") |
| Eyebrow | 700 | Mayúsculas, tracking amplio, ámbar, formato `NN · TEMA` ("05 · COLOR") |
| Título de tarjeta | 600–700 | Blanco |
| Descripción | 400 | `text-2` |
| Pie / etiqueta | 600 | Mayúsculas, tracking amplio, `text-3` (p. ej. "LUMEN WEEK 2027 · COLOR") |
| Dato grande | 700–800 | "48 px", "25 mm" en blanco |

Regla propia del manual para respetar: **no partir palabras a mitad de línea**. Las láminas 2 y 10 parten "Conocimie/nto" e "Inscripcion/es", un fallo de maquetación que no hay que replicar (usar `overflow-wrap: normal; hyphens: manual;` y revisar los anchos de columna).

---

## 4. Logotipo

**Oficial.** "Una firma, tres piezas": **Símbolo** (el prisma que divide la luz), **Nombre** ("LUMEN" más "WEEK 2027") y **Personaje** (Lumi "acompaña, no firma").

**Decisión del equipo:** en el wordmark, "LUMEN" y "WEEK" van en blanco (o en la tinta de la versión que corresponda) y **solo "2027" va en ámbar**, tal como están dibujados en los seis PNG. La E no se recolorea. El texto de la lámina 3 del manual ("LUMEN, con la E en ámbar") queda como errata a corregir por la encargada.

### 4.1 Versiones y archivos (paquete `LOGOS LUMEN WEEK/`, PNG 2696×573 con transparencia)

| Versión del manual | Archivo | Fondo permitido |
|---|---|---|
| **Principal** | `1 - Logo principal (para fondo oscuro).png` | Medianoche, superficies oscuras, foto oscura |
| **Fondo claro** | `2 - Logo a color (para fondo claro).png` | Blanco / `paper` |
| **Una tinta sobre ámbar** | `4 - Logo todo azul (para ambar o blanco).png` | `#FFB800` o blanco (tinta `#080E20`) |
| **Reversa en blanco** | `3 - Logo todo blanco.png` | Azul oscuro medio (`#1A2747`), foto oscura |
| Solo prisma (980×573) | `5 - Solo prisma.png` | Sticker, avatar, favicon, redes |
| Solo texto (1716×573) | `6 - Solo texto (para fondo oscuro).png` | Cuando el prisma ya aparece en otro lado |

`Logo oficial (fondo azul).jpeg` es la vista de referencia. **`Logo version anterior (fondo azul).jpeg` no se usa**: tiene otro wordmark (el que aparece en las publicaciones de Instagram).

### 4.2 Construcción

- **Área de respeto `x` = altura de la letra E** del wordmark, en los cuatro lados. "Ningún texto, borde o imagen entra en esta zona."
- **Mínimo digital:** 48 px de alto. **Mínimo impreso:** 25 mm de ancho.
- Escalar siempre desde una esquina (proporción fija).

```css
.lw-logo { height: clamp(48px, 6vw, 72px); width: auto; margin: var(--lw-logo-x, 14px); } /* x ≈ alto de la E */
```

### 4.3 Reglas de uso (Oficial, p. 11)

**Sí:** mantener proporciones · usar fondos aprobados (Medianoche, blanco, ámbar o foto oscura) · respetar el área `x`.
**No:** recolorear o deformar ("ni otros colores, ni estirar, ni girar") · agregar efectos ("sin sombras, biseles, brillos ni contornos") · sustituir el logo por Lumi.

---

## 5. Recursos gráficos (Oficial, p. 8)

"Tres recursos que salen del prisma."

| Recurso | Definición oficial | Cómo traducirlo a la landing (Propuesto) |
|---|---|---|
| **Trayectorias** | Rayos rectos que abren en abanico; guían la mirada hacia el dato o el título | Un rayo blanco que entra y se abre en abanico en cian, gris y ámbar, con SVG de trazo 2 px; como línea que conduce al título o al CTA. Un solo punto de origen por composición |
| **Malla geométrica** | Retícula de triángulos, tenue, para fondos; un solo triángulo en ámbar como acento | SVG de triángulos en `cyan` con opacidad baja (~12–20 %) sobre `bg`; exactamente un triángulo relleno `accent`. Nunca detrás de párrafos largos |
| **Destellos** | Estrellas de cuatro puntas que marcan lo nuevo, lo destacado o un premio | Estrella de 4 puntas en ámbar (principal), cian y blanco (secundarias); etiquetas "nuevo", hackathon, premiación. Máx. 3 por vista |

### 5.1 Componentes observados en el manual

- **Tarjeta:** fondo `surface`, borde de 1 px sutil, radio ≈ 14–16 px, panel interior más claro para ilustraciones.
- **Pill de fecha:** ámbar, texto `on-accent`, forma de píldora ("23–27 FEB").
- **Credencial:** tarjeta `paper`, banda superior Medianoche con logo, nombre en Poppins 800 `ink`, subtítulo `ink-2` ("Capítulo IEEE · Universidad"), banda inferior ámbar con etiqueta en mayúsculas espaciadas ("PONENTE").
- **Sticker:** círculo con aro ámbar y prisma al centro.
- **Lista Sí/No:** tarjeta con borde izquierdo de 3 px, **cian** para "Sí" y **ámbar** para "No", icono lineal fino.
- **Área de respeto:** contorno punteado cian con recuadros "x" en las esquinas.
- **Barra de proporción:** segmentos medianoche / blanco / cian / ámbar con esquinas redondeadas.

### 5.2 Heredado de Instagram (no está en el manual)

Cono de luz cenital y charco de luz bajo el personaje · grilla de calendario en perspectiva con óvalo dibujado a mano alrededor del "23" · cinta ámbar inclinada con la fecha. **Opcionales**: pueden servir en piezas de campaña, pero no son parte de la estructura oficial. Conviene confirmarlos con la encargada antes de convertirlos en componentes de la landing.

**Textura y borde.** El manual no usa ruido ni grano; la profundidad sale del azul de fondo, las superficies y las líneas finas.

---

## 6. Personaje: Lumi (y Luma)

**Oficial.** "Lumi, la guía de la semana": un prisma 3D de líneas doradas con carita, guantes blancos y zapatillas blanco-amarillas. **Acompaña, no firma.**

| Rol (manual p. 9) | Uso | Dónde en la landing |
|---|---|---|
| Bienvenida | Inicio, registro y redes | Hero, formulario de inscripción |
| Señalización | Rutas, salas y horarios | Agenda, mapa de sedes |
| Talleres | Prácticas y laboratorios | Sección de talleres |
| Celebración | Hackathon y premiación | Hackathon, premios, agradecimientos |

- **Luma** (versión con chaleco/casco, para WIE) aparece en los archivos y en Instagram, pero **no está descrita en el manual**. Confirmar si es personaje oficial.
- Ilustraciones 3D con brillo propio ya "horneado"; eso no contradice la regla de "sin efectos", que aplica al logotipo.

### 6.1 Paquete `LUMI - LUMA (MASCOTAS)/` (94 PNG con transparencia)

Numeradas 01–66; 87 son de 1254×1254 px. Agrupación (Propuesto, a partir de los nombres):

| Rango | Contenido |
|---|---|
| 01–13 | Poses base: con cartel, saludando, con prisma, pensando, megáfono, programando, trofeo, pulgar arriba, selfie, corriendo, sorprendido, gracias, ponente |
| 14–19 | Temas: detective, fibra óptica, científico, astronauta, energía solar, robótica |
| 20–24 | Evento: bienvenida, inscripciones, cuenta regresiva, mentor, certificado |
| 25–29 | Comunidad: fotógrafo, conectando ideas, presentando proyecto, celebrando equipo, corazón de luz |
| 30–48 | Aliados: ROBOTA, AIROS, KOKOA, PHYCOM, más "alianza de clubes", "reto de innovación", "visión artificial" |
| 49–51 | Luma WIE (varias variantes de vestuario) |
| 52–54 | Navidad |
| 55–66 | Instinto 09, NiOT y CIAP |

**Peso:** ≈ 99 MB en total (≈ 1 MB c/u). Para la web hay que exportar a WebP/AVIF a 600–800 px de ancho con `loading="lazy"`; no se debe publicar el paquete original.

---

## 7. Tono editorial

- **Voz:** cercana, entusiasta y didáctica; **tuteo** ("verás", "Síguenos"). Frases cortas con verbos de movimiento: conecta, mueve, transforma, entra, sale.
- **Metáfora central:** la luz (idea → acción). Etiquetas de sección numeradas: `01 · CONCEPTO`, `02 · MARCA`.
- **Lumi** habla poco: guía, saluda, señala; no firma ni sustituye al logo.
- **Datos fijos:** `23 — 27 FEB 2027` (corto), "del 23 al 27 de febrero de 2027" (largo), Guayaquil, "ESPOL · UCSG · Ecotec" siempre en ese orden.
- **Emojis:** presentes en Instagram; en la web van como iconos lineales SVG.
- **Idioma:** español.

---

## 8. Patrones prohibidos

**Marca y logo (Oficial)**
- Recolorear, estirar, girar o deformar el logotipo; usarlo sobre fondos no aprobados.
- Agregar sombras, biseles, brillos o contornos al logo.
- Invadir el área `x` con texto, bordes o imágenes; usarlo por debajo de 48 px de alto.
- Sustituir el logo por Lumi, o hacer que Lumi "firme" una pieza.
- Usar la **versión anterior** del logo (la del wordmark de Instagram).
- Poner la **E de LUMEN en ámbar** (decisión del equipo; el logo va en blanco).
- Componer "LUMEN WEEK 2027" con texto: es lettering del logo (usar el PNG, idealmente SVG).

**Color**
- Texto blanco sobre ámbar (1.73:1) o sobre cian (2.14:1). Sobre ambos va `#080E20`.
- Ámbar o cian como color de texto sobre fondo blanco/`paper` (1.6–2.1:1).
- Superar la proporción 70/15/10/5; ámbar como fondo de secciones enteras.
- Degradados arcoíris, morado-rosa, neón o cualquier color fuera de la paleta (el prisma sale en blanco, cian, gris y ámbar).
- Más de un CTA ámbar por vista.

**Tipografía**
- Cargar fuentes desde CDN (Google Fonts, Adobe, etc.): todo se sirve desde `/fonts/`.
- Otra familia que no sea Poppins (ni Montserrat ni Inter de la v0.1); cursivas en titulares; pesos fuera de los oficiales.
- Cuerpo por debajo de 16 px (14 px solo para notas).
- Partir palabras a mitad de línea.

**Gráfica**
- Rayos, mallas o destellos usados como relleno sin función (la trayectoria guía hacia un dato; el destello marca algo nuevo o un premio).
- Más de un triángulo ámbar en la malla; destellos en cantidad (máx. 3 por vista).
- Glassmorphism con blur pesado, sombras duras, bordes gruesos.
- Emojis como iconos de interfaz; mezclar librerías de iconos de estilos distintos (usar trazo fino lineal).
- Bombillas clip-art o stock de focos como sustituto del prisma.
- Deformar, recolorear o redibujar en 2D a Lumi/Luma.
- Texto sobre imagen sin un degradado/scrim que asegure 4.5:1.
- Recolorear logos de aliados o ponerlos sobre ámbar.

**Contenido**
- Voseo, vosotros, jerga corporativa.
- Fechas en formatos distintos dentro de una misma vista.
- Mensajes clave (fechas, lugar, CTA) solo dentro de una imagen.

---

## 9. Accesibilidad mínima

- Anillo de foco visible: `outline: 2px solid var(--lw-cyan); outline-offset: 3px` sobre oscuro; `var(--lw-ink)` sobre claro.
- Animaciones de rayos/destellos solo con `@media (prefers-reduced-motion: no-preference)`.
- `alt` descriptivo para el logo ("Lumen Week 2027") y para Lumi.
- Objetivos táctiles ≥ 44×44 px.

---

## 10. Inventario de recursos (paquete de la encargada)

> La carpeta se llama `LUMEN WEEK 2026` aunque el evento es 2027. Parece nombre heredado; revisar que ningún archivo sea de la edición anterior.

| Carpeta | Contenido | Formato / observación |
|---|---|---|
| `LOGOS LUMEN WEEK/` | 6 variantes + 2 JPEG de referencia + vista previa | PNG con transparencia; **sin SVG** |
| `LUMI - LUMA (MASCOTAS)/` | 94 ilustraciones | PNG, ≈ 99 MB; optimizar |
| `LOGOS CLUBS PARTICIPANTES/` | KOKOA, CIAP, AIROS, ROBOTA, NIOT, PHYCOM | KOKOA llega como JPEG de WhatsApp (baja calidad); PHYCOM trae ZIP con SVG y `.ai`; NIOT con versiones blanco/azul/morado |
| `LOGOS CAPITULOS PARTICIPANTES/` | WIE, PES, AESS, ComSoc, CS, AIAA, IAS, IEEE ESPOL | WIE, PES, AESS, ComSoc, CS y AIAA: JPG/PNG sueltos de resolución variable. **IAS e IEEE ESPOL ya están abiertos** (ver abajo) |
| `LOGOS AUSPICIANTES/` | IEEE Sección Ecuador, GDG Guayaquil, AWS UG Ecuador, Astrociencias, Instinto 09 | JPG/WEBP de baja resolución |
| `SPONSOR/` | Telconet Latam | PNG y un JPG 1080×1080 con fondo negro |

**Paquetes que antes venían en `.rar` (ya descomprimidos):**

| Paquete | Contenido | Notas |
|---|---|---|
| `RAMA IEEE/` (IEEE ESPOL) | Logo en tres tintas (Blanco, Color, Negro) × cuatro formatos: `.af` (Affinity), **SVG**, PNG 2560×1440 con transparencia, JPG | Usar el **SVG**. Blanco sobre fondos oscuros; Color sobre `paper` |
| `CAPÍTULO IAS/` | Logo en tres tintas × cuatro formatos: `.af`, **SVG**, PNG 2000×1147, JPG | Usar el **SVG**. El logo incluye el texto "Escuela Superior Politécnica del Litoral" y la leyenda "Linking Research to Practice". **`LogoIASBlanco_ArchivoPNG.png` no es transparente**: trae un fondo casi negro (`#231F20`) incrustado y se vería como un recuadro sobre Medianoche. El PNG Color sí es transparente |

Estructura sugerida en el proyecto (Propuesto): `public/brand/logo/`, `public/brand/lumi/`, `public/brand/partners/`, `public/fonts/`.

Logos de aliados: usar su versión blanca sobre fondos oscuros cuando exista (hay para CIAP, NiOT, Instinto 09 y AESS) y la versión a color sobre una placa `paper`. Sin recolorear.

---

## 11. Decisiones cerradas y preguntas abiertas

**Cerradas (2026-12-13):** la E de LUMEN queda en blanco · el logo del manual prevalece sobre el de Instagram · las superficies y grises del manual quedan confirmados.

**Abiertas para la encargada:**

1. **Errata en el manual:** la lámina 3 dice "LUMEN, con la E en ámbar"; el logo real tiene la E blanca. Pedir que se corrija el texto del manual.
2. **Instagram:** sigue usando el logotipo anterior y mucho más ámbar que el 5 % del manual (segunda línea de titulares, cintas, fechas). La web seguirá el manual. ¿Se actualizan las redes?
3. **Mínimo digital de 48 px:** el manual dice "de alto" sin precisar si es el logotipo completo o el prisma.
4. **Luma:** ¿personaje oficial junto a Lumi?
5. **Vectores:** no hay SVG del logo de Lumen Week ni de Lumi. Se necesitan para pantallas retina, favicon y animación.
6. **Aliados:** faltan versiones vectoriales de KOKOA (hoy es un JPEG de WhatsApp), de los auspiciantes (JPG/WEBP de baja resolución) y de varios capítulos. IEEE ESPOL e IAS ya están completos.
7. **IAS:** pedir un PNG blanco transparente o usar el SVG blanco.
8. **Fotografía:** el manual solo menciona "foto oscura" como fondo aprobado; no define estilo fotográfico.
9. **Textos para la landing:** agenda, ponentes, tipos de entrada y fecha de cierre de inscripciones.

---

## 12. Registro de cambios

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-13 | Borrador a partir de Instagram (Montserrat + Inter, colores medidos) |
| 0.2 | 2026-12-13 | Reescrito con el manual: Poppins, paleta oficial, variante clara, logo, recursos gráficos, normas, inventario y lista de preguntas abiertas |
| 0.3 | 2026-12-13 | Decisiones del equipo (E blanca, logo del manual, superficies confirmadas); inventario de IEEE ESPOL e IAS; aviso del PNG blanco opaco de IAS; preguntas abiertas reducidas |
