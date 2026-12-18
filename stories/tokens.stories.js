// los roles salen de tokens.css mismo: si se suma uno, aparece solo.
// los tonos (--tono-*) son privados (ver adr 0002) y no se muestran.
import tokens from '../src/tokens.css?raw';
import { docsTokens } from './readme.js';

const roles = [...new Set(
  tokens.replace(/\/\*[\s\S]*?\*\//g, '').split('@media')[0].matchAll(/(--e-[\w-]+)\s*:/g).map((m) => m[1]),
)];
const grupo = (prefijo) => roles.filter((r) => r.startsWith(prefijo));
// es color lo que el navegador acepta como color: un rol nuevo de otro tipo no se cuela
const colores = () => {
  const estilos = getComputedStyle(document.documentElement);
  return roles.filter((r) => CSS.supports('color', estilos.getPropertyValue(r).trim()));
};

const fila = (rol, muestra) => `<div style="display: flex; gap: var(--e-espacio-2); align-items: center">${muestra}<code style="font-size: var(--e-texto-meta)">${rol}</code></div>`;
const lista = (items) => `<div style="display: grid; gap: var(--e-espacio-1)">${items.join('')}</div>`;

export default { title: 'fundamentos/tokens', parameters: docsTokens };

// claro y oscuro lado a lado: data-tema funciona en cualquier elemento
export const Color = {
  name: 'color',
  parameters: { layout: 'fullscreen' },
  render: () => `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))">
    ${['claro', 'oscuro'].map((tema) => `<section class="e-papel" data-tema="${tema}" style="padding: var(--e-espacio-3)">
      <h2 class="e-meta">${tema}</h2>
      ${lista(colores().map((rol) => fila(rol, `<span style="inline-size: 48px; block-size: 32px; background: var(${rol}); border: var(--e-borde)"></span>`)))}
    </section>`).join('')}
  </div>`,
};

export const Tipografia = {
  name: 'tipografía',
  render: () => lista([
    ...grupo('--e-fuente').map((rol) => fila(rol, `<span style="font-family: var(${rol}); font-size: 24px">estambre</span>`)),
    ...grupo('--e-texto').map((rol) => fila(rol, `<span style="font-size: var(${rol}); line-height: 1.1">aa</span>`)),
  ]),
};

export const Espacio = {
  name: 'espacio y borde',
  render: () => lista([
    ...grupo('--e-espacio').map((rol) => fila(rol, `<span style="inline-size: var(${rol}); block-size: 16px; background: var(--e-acento)"></span>`)),
    fila('--e-borde', `<span style="inline-size: 48px; block-size: 32px; border: var(--e-borde)"></span>`),
  ]),
};

// las duraciones van con la curva de siempre; las curvas, con una duración larga para que se note la forma
const pista = (rol, transicion) => `<div>
  <code style="font-size: var(--e-texto-meta)">${rol}</code>
  <div style="border-block-end: var(--e-borde)"><span class="muestra-movimiento" style="transition: translate ${transicion}"></span></div>
</div>`;

export const Movimiento = {
  name: 'movimiento',
  render: () => `<style>
    .muestra-movimiento { display: block; inline-size: 24px; block-size: 24px; background: var(--e-acento); }
    .muestras-movimiento:has(:checked) .muestra-movimiento { translate: 240px; }
    @media (prefers-reduced-motion: reduce) { .muestra-movimiento { transition: none !important; } }
  </style>
  <div class="muestras-movimiento" style="display: grid; gap: var(--e-espacio-2); max-inline-size: 264px">
    <label><input type="checkbox"> mover</label>
    ${['--e-rapido', '--e-medio', '--e-lento'].map((rol) => pista(rol, `var(${rol}) var(--e-curva)`)).join('')}
    ${grupo('--e-curva').map((rol) => pista(rol, `1s var(${rol})`)).join('')}
  </div>`,
};
