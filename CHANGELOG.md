# changelog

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
