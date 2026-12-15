# 0002 — tokens en tres capas

- estado: aceptada
- fecha: 2026-12-03

## contexto

estambre necesita tema claro, tema oscuro y alto contraste, y quien lo usa tiene que poder forzar un tema. si los componentes usan colores directos, cada tema obliga a reescribir los componentes. si cada sitio elige colores sueltos, la paleta se desarma y nadie controla el contraste.

## decisión

**tres capas, y cada una solo habla con la de abajo:**

1. **tonos** (`--tono-*`): los colores con nombre propio (platino, frambuesa, cardo…). en la 0.4 la paleta pasó de la muñeca a la del quilt. son privados: no salen de `tokens.css`.
2. **roles** (`--e-*`): qué hace cada color (fondo, tinta, acento, display, resaltador…). son la api pública. cada rol de color es un `light-dark(tono-claro, tono-oscuro)`.
3. **temas**: los decide `color-scheme`. `:root` declara `light dark` y sigue al sistema; `[data-tema="claro"|"oscuro"]` lo fuerza; `@media (prefers-contrast: more)` pisa los roles con negro y blanco.

**los componentes usan solo roles.** así, un tema nuevo es una lista de roles, no un cambio en los componentes.

**dos roles tienen restricciones:**

- desde la 0.4 no hay `--e-display`: lo grande va en literata y en tinta.
- `--e-resaltador` es siempre fondo, nunca texto. el texto encima usa `--e-sobre-resaltador`.

**el contraste se chequea en ci**: `scripts/contraste.mjs` resuelve los roles en claro y en oscuro y falla si algún par texto/fondo no llega a AA.

## alternativas

- **clases de tema** (`.tema-oscuro { --e-fondo: … }`): duplican cada rol en dos bloques y no siguen al sistema sin js. `light-dark()` deja claro y oscuro en una sola línea.
- **solo roles, sin tonos**: el mismo color se repite en varios roles con el hex escrito a mano, y la paleta deja de tener nombres.
- **tokens en json con un build**: rompe el principio de que el navegador lea el css tal cual, y suma una dependencia para resolver algo que css ya resuelve.

## consecuencias

- hace falta un navegador con `light-dark()` (baseline desde mayo de 2024). en uno más viejo, los roles de color no se resuelven.
- `color-scheme` se puede poner por contenedor, así que en una misma página puede haber una parte en claro y otra en oscuro. la lámina lo usa.
- cada superficie tiene su hilo (`--e-detalle-*`), que sí cambia con el tema y se usa como texto: tiene que pasar AA sobre su superficie.
- excepción conocida: `.e-pildora[aria-current]` usa `--tono-delineador` directo. se mantiene así como vino del sitio. el test lo chequea igual.
