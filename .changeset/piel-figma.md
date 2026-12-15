---
"@florlafuente/estambre": minor
---

**rompe cosas.** la piel del update de figma, con estética de quilt y punto cruz.

- tokens: paleta nueva (acento frambuesa `#a32162`, chicle en oscuro). `--e-linea` deja de ser la tinta: líneas suaves de 1px. `--e-bloque-*` pasa a `--e-superficie-*`; `--e-alfiler-*` y `--e-etiqueta-tinta` pasan a `--e-detalle-*`. se van `--e-display`, `--e-superficie` (blanco), `--e-papel-linea`, `--e-costura`, `--e-sombra` y los radios. tipografía nueva: meta 12px, lectura 20px, título hasta 39px, display hasta 88px.
- `.e-papel` liso; `.e-display` y `.e-titulo` en literata 500 y tinta; `.e-meta` en mayúsculas.
- `.e-tarjeta`: motivo de quilt y título en literata, sin alfiler, sombra ni inclinación. ya no hace falta `__costura`.
- `.e-tarjeta-imagen`: rótulo abajo de la foto, no encima.
- `.e-bitacora` y `.e-ficha`: cajas con nombre (`aria-label`). la fecha de la bitácora va en `.e-bitacora__fecha`.
- `.e-cita` con fondo; `.e-bloque` con filete; etiquetas, píldoras y `.e-tema` rectos; `.e-nota` con cinta de píxeles.
- la flor pasa a ser de píxeles. nuevos: `.e-flor--punto-cruz`, `.e-punto-cruz`, `.e-marco-bordado` y los motivos de quilt en `motivos/`.
