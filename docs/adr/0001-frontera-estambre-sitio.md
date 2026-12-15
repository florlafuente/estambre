# 0001 — qué va en estambre y qué va en el sitio

- estado: aceptada
- fecha: 2026-12-03

## contexto

estambre es el design system de fl0ra.com.ar. la idea es que algún día sea un paquete (`@florlafuente/estambre`), pero hoy tiene un solo consumidor: este sitio. sin una frontera clara, dos cosas salen mal: o el sistema se llena de cosas que solo sirven acá (y el paquete no le sirve a nadie más), o el sitio duplica estilos que deberían ser del sistema.

## decisión

**la pregunta para decidir: ¿le sirve a otra persona que instale estambre, tal cual, sin conocer mi contenido?** si sí, va a estambre. si sabe quién soy, qué hago o qué páginas existen, va al sitio.

**y una regla de promoción:** algo pasa a estambre recién cuando se usa en dos lugares. antes vive en el sitio.

### estambre (`src/estambre/`)

- **tokens** en tres capas: tonos con nombre → roles → temas (claro, oscuro, alto contraste). escala tipográfica, espaciado y borde de línea suave (desde la 0.4, sin radios, sombras ni cuadriculado).
- **componentes css**, sin js: tarjeta con motivo de quilt, bloque, etiqueta, píldora, tarjeta con imagen, bitácora, ficha, resaltado, cita.
- **la flor**: la marca del sistema. un svg propio que toma el color del texto, en tres tamaños, decorativa por defecto.
- **web components, solo donde hay comportamiento**: hoy uno, `<estambre-tema>`, el switcher claro/oscuro.

### el sitio (todo lo demás)

- la identidad: la firma `flora❀lafuente`, "cosido a mano por…", qué ícono lleva a inicio.
- la composición de cada página con piezas de estambre.
- colecciones, esquemas, rutas, redirects, seo.
- el significado del dominio: qué tono es "en curso" o "terminado". estambre da los tonos; el sitio decide qué significan.
- el contenido y su flujo (textos, fotos, el modo en construcción).

## alternativas

- **paquete desde el día uno, en otro repo.** descartada por ahora: con un solo consumidor, cada cambio serían dos commits y una versión. se extrae cuando haya un segundo uso real.
- **todo en el sitio, sin capa de sistema.** descartada: es lo que había antes, y ahí los tonos se mezclaban con las páginas.
- **componentes como web components o componentes de astro.** descartada para lo visual: css alcanza, funciona sin js y lo puede usar cualquier stack. web components solo donde hay estado.

## consecuencias

- estambre vive en `src/estambre/` y el sitio solo lo importa. extraerlo es mover la carpeta y sumar un `package.json`.
- dentro de `src/estambre/` no puede aparecer ni una palabra del contenido del sitio.
- los estilos del sitio (`src/styles/global.css`) usan roles y clases de estambre, nunca tonos.
- pendiente: control de contraste en ci para los pares de roles.

## nota de la 0.4

la flor de píxeles, los motivos de quilt (`motivos/`) y el punto cruz entran a estambre: son la marca, no composiciones de una página.
