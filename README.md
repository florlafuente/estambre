# estambre

el design system de [fl0ra.com.ar](https://fl0ra.com.ar): css vanilla, una flor de píxeles en svg y un solo web component. estética de quilt y punto cruz: papel liso, líneas suaves, superficies pastel con su hilo de color, títulos en literata y motivos de quilt.

- todo funciona sin javascript. el único js es `<estambre-tema>`, y es mejora progresiva.
- sin frameworks, sin preprocesadores y sin dependencias. el navegador lee el css tal cual.
- tema claro y oscuro con `light-dark()`, y alto contraste con `prefers-contrast: more`.

el storybook con todos los componentes está en **[estambre.vercel.app](https://estambre.vercel.app)** (`npm run storybook` para correrlo local).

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

los componentes van dentro de un contenedor `.e-papel`, que pone el fondo, la tinta y los estilos de enlaces, foco y selección:

```html
<body class="e-papel">…</body>
```

### el color de un enlace

para cambiar el color de un enlace no le pongas `color:`: cambiá `--e-enlace` (y, si querés otro para los visitados, `--e-enlace-visitado`). así el hover, tinta sobre el resaltador, le gana siempre, en cualquier tema y también visitado.

```css
.mi-barra a { --e-enlace: var(--e-tinta); }      /* visitado también en tinta */
.firma { --e-motivo: var(--e-acento); }          /* la flor en acento; en hover vuelve a la tinta */
```

`--e-motivo` hace lo mismo para la flor y los bloques de quilt: les da un color propio sin pisar el del texto, y dentro de un enlace en hover vuelven al color del texto para no perderse sobre el resaltador.

| import | qué trae |
| --- | --- |
| `@florlafuente/estambre` | tokens y componentes |
| `@florlafuente/estambre/tokens.css` | solo los tokens, para armar componentes propios |
| `@florlafuente/estambre/tema.js` | el switcher `<estambre-tema>` |
| `@florlafuente/estambre/flor.svg` | la flor de píxeles suelta (también `flor-punto-cruz.svg`) |
| `@florlafuente/estambre/motivos/*.svg` | los motivos de quilt: en color `estrella`, `triangulos` y `hexagonos`; de un color (para `mask`) `ohio`, `gansos` y `churn-dash` |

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
@import '@fontsource/literata/latin-500.css';
@import '@fontsource/literata/latin-500-italic.css';
```

los títulos, el display y las tarjetas van en plex mono 600. literata queda para leer: `.e-lectura` (400) y `.e-cita` (500 itálica).

### tema

el tema sigue al sistema. para forzar uno, poné `data-tema="claro"` o `data-tema="oscuro"` en `<html>`, o en cualquier elemento para cambiar el tema solo en esa parte.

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

el botón lleva la clase `e-tema`: un botón recto con borde.

## tokens

hay tres capas:

- **tonos** (`--tono-*`): los colores con nombre. son privados, no los uses fuera de estambre.
- **roles** (`--e-*`): la api pública. cada rol define su valor en claro y en oscuro.
- **temas**: `color-scheme` elige uno, y `[data-tema]` y `prefers-contrast` lo pisan.

los detalles están en [docs/adr/0002](docs/adr/0002-tokens-en-tres-capas.md).

### roles de color

| rol | para qué | claro | oscuro |
| --- | --- | --- | --- |
| `--e-fondo` | fondo de página | platino | delineador |
| `--e-tinta` | texto | delineador | platino |
| `--e-tinta-suave` | texto secundario, meta | humo | humo-noche |
| `--e-linea` | bordes. suaves: decoran, no separan solos | cardo | cardo-noche |
| `--e-acento` | enlaces, foco, fechas | frambuesa | chicle |
| `--e-visitado` | enlaces visitados | uva | lavanda |
| `--e-resaltador` | **siempre fondo, nunca texto** | mecha-rosa | mecha-rosa |
| `--e-sobre-resaltador` | texto sobre el resaltador | delineador | delineador |
| `--e-superficie-rosa` · `-lila` · `-lima` · `-celeste` | fondos pálidos | pálidos | noches |
| `--e-detalle-rosa` · `-lila` · `-lima` · `-celeste` | el hilo de cada superficie: motivos, filetes, texto de etiquetas | rosa = acento, lila = visitado, oliva, pizarra | brote, cielo |

### el resto de los roles

| grupo | roles |
| --- | --- |
| tipografía | `--e-fuente`, `--e-fuente-lectura`, `--e-texto-meta` (12px), `--e-texto` (15px), `--e-texto-lectura` (20px), `--e-texto-titulo` (hasta 30px), `--e-texto-display` (hasta 60px) |
| espacio | `--e-espacio-1` a `--e-espacio-5` (8, 16, 24, 40, 72px) |
| forma | `--e-borde` (1px de línea). sin radios ni sombras |

### contraste

`npm test` corre [`scripts/contraste.mjs`](scripts/contraste.mjs), que chequea en claro y en oscuro cada texto contra cada fondo donde puede aparecer. todo texto tiene que llegar a 4,5:1, también cada hilo sobre su superficie. las líneas no entran: son suaves a propósito y nunca son lo único que separa algo.

## componentes

### base y tipografía

```html
<body class="e-papel">
  <p class="e-display">estambre</p>          <!-- nombre grande, plex mono -->
  <h1 class="e-titulo">un título</h1>
  <p class="e-meta">3 de diciembre</p>       <!-- mayúsculas con aire -->
  <p>algo <mark class="e-resaltado">resaltado</mark></p>
  <div class="e-lectura">texto largo en literata…</div>
  <blockquote class="e-cita">una cita</blockquote>
</body>
```

### colores

`.e-tarjeta`, `.e-bloque` y `.e-etiqueta` toman una superficie y su hilo. por defecto la tarjeta es rosa, el bloque lima y la etiqueta lila; las tres aceptan `--rosa`, `--lila`, `--lima` y `--celeste`. el par queda en `--e-sup` y `--e-det` para lo que vaya adentro.

### `.e-flor`

la flor de píxeles toma el color del texto (`currentColor` con `mask`). es decorativa: si significa algo, sumá un texto accesible. `--punto-cruz` la dibuja bordada.

```html
<span class="e-flor e-flor--chica"></span>
<span class="e-flor"></span>
<span class="e-flor e-flor--grande e-flor--punto-cruz"></span>
```

### `.e-tarjeta`

superficie con un motivo de quilt en el color del hilo y el título en plex mono. el motivo lo pone el css.

```html
<a class="e-tarjeta e-tarjeta--lima" href="/proyecto">un proyecto</a>
```

### `.e-bloque`

superficie con un filete a la izquierda; los enlaces de adentro van en el color del hilo.

```html
<section class="e-bloque e-bloque--rosa">…</section>
```

### `.e-etiqueta`

```html
<span class="e-etiqueta e-etiqueta--celeste">en curso</span>
```

### `.e-pildora`

la píldora actual se marca con `aria-current`: va sobre el resaltador.

```html
<nav>
  <a class="e-pildora" href="/" aria-current="page">inicio</a>
  <a class="e-pildora" href="/ahora">ahora</a>
</nav>
```

### `.e-tarjeta-imagen`

la foto enmarcada y el rótulo abajo. sin foto, queda el marco lila.

```html
<a class="e-tarjeta-imagen" href="/objeto">
  <img src="objeto.jpg" alt="">
  <span class="e-tarjeta-imagen__rotulo">un objeto<span class="e-meta">de tela rosa</span></span>
</a>
```

### `.e-nota`

nota con cinta washi de píxeles. es lo único ruidoso de la página: una por página.

```html
<aside class="e-nota">ahora: tejiendo un sweater multicolor.</aside>
```

### `.e-bitacora` y `.e-ficha`

cajas con su nombre arriba, que sale del `aria-label`, y el dato en acento.

```html
<ul class="e-bitacora" aria-label="bitácora">
  <li><time class="e-bitacora__fecha">2026-12-03</time>algo que pasó</li>
</ul>

<dl class="e-ficha" aria-label="ficha">
  <dt>tipografía</dt><dd>ibm plex mono</dd>
</dl>
```

### `.e-quilt`

bloques de quilt tradicionales de un color, que toman el del texto como la flor: `--ohio` (ohio star, el de por defecto), `--gansos` (flying geese) y `--churn-dash`. son decorativos.

```html
<span class="e-quilt e-quilt--gansos" aria-hidden="true"></span>
```

### `.e-rotulo`

mayúsculas con aire para nombrar una sección o una pieza. va en el hilo de la pieza donde esté (`--e-det`) y, si no, en el acento. `--chico` lo baja a 12px.

```html
<p class="e-rotulo">enlaces</p>
```

### `.e-retrato`

una foto enmarcada en lila, con ficha arriba y epígrafe abajo. es la versión sin enlace de `.e-tarjeta-imagen`.

```html
<figure class="e-retrato">
  <span class="e-retrato__ficha">archivo personal</span>
  <img src="foto.jpg" alt="…">
  <figcaption>hexágonos de tela rosa</figcaption>
</figure>
```

### `.e-externo`

pone la flecha ↗ después de un enlace a otro sitio. los lectores de pantalla no la leen.

```html
<a href="https://…" class="e-externo">newsletter</a>
```

### `.e-noche`

una sección siempre oscura, como un pie: cambia `color-scheme` y usa los mismos roles. en el tema oscuro, sumale un borde para separarla.

```html
<footer class="e-noche">…</footer>
```

### punto cruz

un filete y un marco de puntos cruz. van en el color del hilo si están dentro de una pieza con color, y si no en el acento.

```html
<hr class="e-punto-cruz">
<div class="e-marco-bordado e-tarjeta--lila">algo enmarcado</div>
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
