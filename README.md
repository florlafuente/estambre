# estambre

el design system de [fl0ra.com.ar](https://fl0ra.com.ar): css vanilla, una flor en svg y un solo web component. estética cosida: papel cuadriculado, tarjetas con costura punteada y alfiler, bloques pastel y una paleta sacada de una muñeca de principios de los 2000.

- todo funciona sin javascript. el único js es `<estambre-tema>`, y es mejora progresiva.
- sin frameworks, sin preprocesadores y sin dependencias. el navegador lee el css tal cual.
- tema claro y oscuro con `light-dark()`, y alto contraste con `prefers-contrast: more`.

la lámina con todos los componentes está en **[estambre.vercel.app](https://estambre.vercel.app)**. en el repo es [`demo/index.html`](demo/index.html), y se abre directo, sin servidor.

## instalación

```sh
npm install @florlafuente/estambre
```

## uso

con un bundler (vite, astro, etc.):

```css
@import '@florlafuente/estambre';
```

sin bundler, con un `<link>` al archivo:

```html
<link rel="stylesheet" href="/node_modules/@florlafuente/estambre/index.css">
```

los componentes van dentro de un contenedor `.e-papel`, que pone el fondo cuadriculado, la tinta y los estilos de enlaces, foco y selección:

```html
<body class="e-papel">…</body>
```

| import | qué trae |
| --- | --- |
| `@florlafuente/estambre` | tokens y componentes |
| `@florlafuente/estambre/tokens.css` | solo los tokens, para armar componentes propios |
| `@florlafuente/estambre/tema.js` | el switcher `<estambre-tema>` |
| `@florlafuente/estambre/flor.svg` | la flor suelta |

### fuentes

estambre no trae las fuentes. se usan ibm plex mono para todo y literata para los textos largos. si no cargás ninguna, se usa `ui-monospace, monospace` y georgia.

```sh
npm install @fontsource/ibm-plex-mono @fontsource/literata
```

```css
@import '@fontsource/ibm-plex-mono/latin-400.css';
@import '@fontsource/ibm-plex-mono/latin-400-italic.css';
@import '@fontsource/ibm-plex-mono/latin-600.css';
@import '@fontsource/literata/latin-400.css';
@import '@fontsource/literata/latin-400-italic.css';
```

### tema

el tema sigue al sistema. para forzar uno, poné `data-tema="claro"` o `data-tema="oscuro"` en `<html>`.

`<estambre-tema>` dibuja un botón que alterna entre los dos y guarda la elección en `localStorage`. sin js, el elemento queda vacío y manda la preferencia del sistema.

```html
<estambre-tema texto-claro="modo claro" texto-oscuro="modo oscuro"></estambre-tema>
<script type="module">import '@florlafuente/estambre/tema.js';</script>
```

para que no parpadee al cargar, aplicá el tema guardado en el `<head>`, antes de pintar:

```html
<script>
  try { const t = localStorage.getItem('tema'); if (t) document.documentElement.dataset.tema = t; } catch {}
</script>
```

el botón lleva la clase `e-tema` y se ve como un enlace.

## tokens

hay tres capas:

- **tonos** (`--tono-*`): los colores con nombre. son privados, no los uses fuera de estambre.
- **roles** (`--e-*`): la api pública. cada rol define su valor en claro y en oscuro.
- **temas**: `color-scheme` elige uno, y `[data-tema]` y `prefers-contrast` lo pisan.

los detalles están en [docs/adr/0002](docs/adr/0002-tokens-en-tres-capas.md).

### roles de color

| rol | para qué | claro | oscuro |
| --- | --- | --- | --- |
| `--e-fondo` | fondo de página | platino | noche-violeta |
| `--e-papel-linea` | líneas del cuadriculado | papel | papel-noche |
| `--e-superficie` | fondo de tarjetas y píldoras | blanco | delineador |
| `--e-tinta` | texto | delineador | platino |
| `--e-tinta-suave` | texto secundario, meta | gris-tinta | gris-noche |
| `--e-linea` | bordes, costuras, sombra | = tinta | = tinta |
| `--e-acento` | enlaces y foco | fucsia | mecha-rosa |
| `--e-visitado` | enlaces visitados | jean | esténcil-lila |
| `--e-display` | **solo texto grande** (display, título) | lila-display | esténcil-lila |
| `--e-resaltador` | **siempre fondo, nunca texto** | mecha-rosa | mecha-rosa |
| `--e-sobre-resaltador` | texto sobre el resaltador | delineador | delineador |
| `--e-etiqueta-tinta` | texto de etiquetas | jean | flor-celeste |
| `--e-bloque-lima` · `-lila` · `-rosa` · `-celeste` | fondos pálidos | pálidos | noches |
| `--e-alfiler-rosa` · `-lima` · `-lila` · `-celeste` | alfileres; no cambian con el tema | | |

### el resto de los roles

| grupo | roles |
| --- | --- |
| tipografía | `--e-fuente`, `--e-fuente-lectura`, `--e-texto-meta` (13px), `--e-texto` (15px), `--e-texto-lectura` (18px), `--e-texto-titulo`, `--e-texto-display` |
| espacio | `--e-espacio-1` a `--e-espacio-5` (8, 16, 24, 40, 72px) |
| forma | `--e-radio-chico`, `--e-radio`, `--e-radio-bloque`, `--e-radio-grande`, `--e-borde`, `--e-costura`, `--e-sombra` |

### contraste

`npm test` corre [`scripts/contraste.mjs`](scripts/contraste.mjs), que chequea en claro y en oscuro cada texto contra cada fondo donde puede aparecer. el texto común tiene que llegar a 4,5:1 y `--e-display` a 3:1, porque es texto grande.

## componentes

### base y tipografía

```html
<body class="e-papel">
  <p class="e-display">estambre</p>          <!-- nombre gigante, lila -->
  <h1 class="e-titulo">un título</h1>
  <p class="e-meta">3 de diciembre</p>
  <p>algo <mark class="e-resaltado">resaltado</mark></p>
  <div class="e-lectura">texto largo en literata…</div>
  <blockquote class="e-cita">una cita</blockquote>
</body>
```

### `.e-flor`

la flor toma el color del texto (`currentColor` con `mask`). es decorativa: si significa algo, sumá un texto accesible. para rotarla, usá `--e-flor-giro`.

```html
<span class="e-flor e-flor--chica"></span>
<span class="e-flor"></span>
<span class="e-flor e-flor--grande" style="--e-flor-giro: 20deg"></span>
```

### `.e-tarjeta`

tarjeta con borde, alfiler y sombra sólida, con una esquina recta y apenas torcida (las pares para el otro lado). el alfiler es rosa por defecto; también hay `--lima`, `--lila` y `--celeste`. `__costura` queda como el relleno de adentro.

```html
<a class="e-tarjeta e-tarjeta--lima" href="/proyecto">
  <span class="e-tarjeta__costura">un proyecto</span>
</a>
```

### `.e-bloque`

superficie pálida con borde y sombra corta. es lima por defecto; también hay `--lila`, `--rosa` y `--celeste`.

```html
<section class="e-bloque e-bloque--rosa">…</section>
```

### `.e-etiqueta`

píldora con borde. es lila por defecto; también hay `--rosa`, `--lima` y `--celeste`.

```html
<span class="e-etiqueta e-etiqueta--celeste">en curso</span>
```

### `.e-pildora`

la píldora actual se marca con `aria-current`.

```html
<nav>
  <a class="e-pildora" href="/" aria-current="page">inicio</a>
  <a class="e-pildora" href="/ahora">ahora</a>
</nav>
```

### `.e-tarjeta-imagen`

foto de fondo con un rótulo encima. sin foto, se ve el fondo lila.

```html
<a class="e-tarjeta-imagen" href="/objeto">
  <img src="objeto.jpg" alt="">
  <span class="e-tarjeta-imagen__rotulo">un objeto</span>
</a>
```

### `.e-bitacora`

lista de fecha y texto, separados por costuras.

```html
<ul class="e-bitacora">
  <li><span class="e-meta">2026-12-03</span> — algo que pasó</li>
</ul>
```

### `.e-nota`

nota con cinta washi, torcida. es lo único ruidoso de la página: una por página.

```html
<aside class="e-nota">ahora: tejiendo un sweater multicolor.</aside>
```

### `.e-ficha`

lista de definición en dos columnas.

```html
<dl class="e-ficha">
  <dt>tipografía</dt><dd>ibm plex mono</dd>
</dl>
```

### `<estambre-tema>`

ver [tema](#tema).

## versiones

las versiones las maneja [changesets](https://github.com/changesets/changesets). si tocás `src/` o `index.css`, sumá un changeset en el mismo PR con `npx changeset`; si no, el chequeo del PR falla. cómo sigue: [.changeset/README.md](.changeset/README.md).

## decisiones

- [0001 — qué va en estambre y qué va en el sitio](docs/adr/0001-frontera-estambre-sitio.md)
- [0002 — tokens en tres capas](docs/adr/0002-tokens-en-tres-capas.md)

## licencia

MIT © florencia lafuente
