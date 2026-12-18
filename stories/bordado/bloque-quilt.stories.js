import { docs } from '../readme.js';

export default { title: 'bordado y quilting/bloque de quilt', parameters: docs('`.e-bloque-quilt`') };

export const BloquesQuilt = { name: 'bloques de quilt (con telas)',
  render: () => `<div style="display: flex; gap: 48px; flex-wrap: wrap">
<div class="e-bloque-quilt e-bloque-quilt--ohio" style="width: 240px; --tela-fondo: var(--e-superficie-rosa); --tela-a: var(--e-detalle-rosa); --tela-b: var(--e-superficie-lila)"></div>
<div class="e-bloque-quilt e-bloque-quilt--churn-dash" style="width: 240px; --tela-fondo: var(--e-superficie-lila); --tela-a: var(--e-detalle-lila); --tela-b: var(--e-superficie-celeste)"></div>
<div class="e-bloque-quilt e-bloque-quilt--gansos" style="width: 240px; --tela-fondo: var(--e-superficie-lima); --tela-a: var(--e-detalle-lima); --tela-b: var(--e-detalle-rosa)"></div>
</div><p class="e-meta" style="margin-top: 16px">Con colores del sistema. Con imágenes: <code>--tela-a: url(/telas/guinga.webp); --tela-tam: 140px</code>.</p>`,
};
