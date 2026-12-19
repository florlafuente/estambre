# changelog

## 0.8.2

### Patch Changes

- 9c9fc02: `.e-madeja`: cada madeja con su color de hilo, como en el diseño. La base (`.e-papel .e-madeja`) les ganaba por especificidad a `--lila`, `--lima` y `--celeste`, y salían todas rosas. Los hilos pasan a ser pasteles (`--e-objeto-hilo-rosa`, `-lila`, `-lima`, `-celeste`), la banda es más clara que el papel y `--acento` cambia solo el hilo, no el texto.

## 0.8.1

### Patch Changes

- 2690448: `.e-parche`: el relleno pasa a ser fijo (`14px 40px`, se cambia con `--e-parche-relleno`). Antes iba en porcentaje y CSS lo calcula sobre el ancho del padre: en una grilla ancha, el texto quedaba en una columna finita y el parche se estiraba.

## 0.8.0

### Minor Changes

- 7ba59fe: piezas de bordado y quilting: `.e-bastidor` (con `.e-bordado`, el punto cruz que se borda solo), `.e-polaroid`, `.e-parche` (óvalo, círculo y hexágono), `.e-etiqueta-quilt`, `.e-hilo` (bitácora con nudos), `.e-madeja`, `.e-lentejuela` (y `--brillo`, con reflejo y chispas al pasar el mouse), `.e-alfiler` y `.e-bloque-quilt` (ohio, churn dash y gansos, con `--tela-fondo`, `--tela-a` y `--tela-b` para ponerles color o imágenes de tela). roles nuevos: `--e-objeto-*` (colores de objetos, fijos en los dos temas) y `--e-rapido`, `--e-medio`, `--e-lento`, `--e-curva`, `--e-curva-entrada`. todo el movimiento se apaga con `prefers-reduced-motion`.

## 0.7.0

### Minor Changes

- 9d60865: **rompe cosas.** los títulos pasan a plex mono: `.e-display`, `.e-titulo`, el título de `.e-tarjeta` y el rótulo de `.e-tarjeta-imagen` van en `--e-fuente` 600. literata queda solo para leer (`.e-lectura` y `.e-cita`). como la mono es más ancha, bajan los tamaños: `--e-texto-titulo` llega a 30px (antes 39) y `--e-texto-display` a 60px (antes 88).

## 0.6.0

### Minor Changes

- 0ef9cc5: el color de un enlace se cambia con `--e-enlace` y `--e-enlace-visitado`, y el de la flor y los bloques de quilt con `--e-motivo`. así el hover (tinta sobre el resaltador) le gana siempre: antes, una regla del sitio con `color:` o `:visited` le ganaba, y en oscuro el texto quedaba rosa o crema sobre rosa. `.e-bloque` ya usa las variables. visualmente no cambia nada.

## 0.5.1

### Patch Changes

- 1d81b0b: `.e-noche` vuelve a verse oscura: los roles se declaran también donde cambia el tema, porque `light-dark()` se resolvía en `:root`. de paso, `data-tema` ahora funciona en cualquier elemento, no solo en `<html>`.

## 0.5.0

### Minor Changes

- 4093ee4: piezas que vienen de flor-site: `.e-quilt` (bloques tradicionales de un color: ohio star, flying geese y churn dash, también en `motivos/`), `.e-rotulo`, `.e-retrato` (foto enmarcada sin enlace), `.e-externo` (la flecha ↗ por css) y `.e-noche` (una sección siempre oscura con los mismos roles).

### Patch Changes

- 2119c85: `.e-etiqueta` y `.e-pildora` fijan su fuente (plex mono): dentro de una `.e-tarjeta` heredaban literata.
  
  `.e-resaltado` empieza un poco más abajo y se repite entero en cada línea: en títulos de varias líneas ya no tapa las bajadas (j, p, y) de la línea de arriba.

## 0.4.0

### Minor Changes

- 1e89a32: **rompe cosas.** la piel del update de figma, con estética de quilt y punto cruz.
  
  - tokens: paleta nueva (acento frambuesa `#a32162`, chicle en oscuro). `--e-linea` deja de ser la tinta: líneas suaves de 1px. `--e-bloque-*` pasa a `--e-superficie-*`; `--e-alfiler-*` y `--e-etiqueta-tinta` pasan a `--e-detalle-*`. se van `--e-display`, `--e-superficie` (blanco), `--e-papel-linea`, `--e-costura`, `--e-sombra` y los radios. tipografía nueva: meta 12px, lectura 20px, título hasta 39px, display hasta 88px.
  - `.e-papel` liso; `.e-display` y `.e-titulo` en literata 500 y tinta; `.e-meta` en mayúsculas.
  - `.e-tarjeta`: motivo de quilt y título en literata, sin alfiler, sombra ni inclinación. ya no hace falta `__costura`.
  - `.e-tarjeta-imagen`: rótulo abajo de la foto, no encima.
  - `.e-bitacora` y `.e-ficha`: cajas con nombre (`aria-label`). la fecha de la bitácora va en `.e-bitacora__fecha`.
  - `.e-cita` con fondo; `.e-bloque` con filete; etiquetas, píldoras y `.e-tema` rectos; `.e-nota` con cinta de píxeles.
  - la flor pasa a ser de píxeles. nuevos: `.e-flor--punto-cruz`, `.e-punto-cruz`, `.e-marco-bordado` y los motivos de quilt en `motivos/`.

## 0.3.0

### Minor Changes

- 042731d: piel nueva, más hecha a mano: papel punteado en vez de cuadriculado, borde de 2.5px y sombra de 6px; tarjetas con una esquina recta y apenas torcidas, sin la costura de adentro; bloques con borde y sombra corta; etiquetas como píldoras con borde; bitácora con divisores punteados solo entre entradas; enlaces (y el botón del tema) con subrayado ondulado. componente nuevo: `.e-nota`, con cinta washi. `--e-costura` pasa a usar `--e-papel-linea` (en alto contraste, la tinta).

## 0.2.0

### Minor Changes

- c57b55d: `.e-tema` ya no trae `margin-left` ni `text-transform: lowercase`: el espacio alrededor del botón y las mayúsculas los decide cada sitio.

## 0.1.0

- primera versión, extraída de `florlafuente/flor-site` (`src/estambre/` en la rama `cosido-completo`).
- tokens en tres capas, componentes css, la flor y `<estambre-tema>`.
- lámina en `demo/index.html` y chequeo de contraste con `npm test`.
- estilos del botón de `<estambre-tema>` (`.e-tema`), traídos del `global.css` de flor-site.
- las píldoras usan la tinta y no el color de enlace, también cuando están visitadas o son la actual.
- `--tono-fucsia` pasa de `#c8187a` a `#c51678`: los enlaces sobre `--e-bloque-lila` llegan a AA (4,61:1).
