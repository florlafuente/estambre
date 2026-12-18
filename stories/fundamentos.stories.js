import { docs } from './readme.js';

export default { title: 'fundamentos/tipografía', parameters: docs('base y tipografía') };

export const Display = { name: 'display', render: () => `<p class="e-display">estambre <span class="e-flor" style="color: var(--e-acento)"></span></p>` };
export const Titulo = { name: 'título', render: () => `<h3 class="e-titulo">un título</h3>` };
export const Meta = { name: 'meta', render: () => `<p class="e-meta">meta · 3 de diciembre</p>` };
export const Lectura = { name: 'lectura',
  render: () => `<p class="e-lectura">un párrafo largo en literata, para leer con calma. las costuras y el cuadriculado son textil y técnica al mismo tiempo.</p>`,
};
export const Enlaces = { name: 'enlaces',
  render: () => `<p>texto con <a href="#">un enlace</a>, <a href="#" class="e-externo">uno externo</a> y algo <mark class="e-resaltado">resaltado</mark>.</p>`,
};
export const EnlaceConColor = { name: 'enlace con color propio',
  render: () => `<p><a href="#" style="--e-enlace: var(--e-tinta)">un enlace en tinta</a> · <a href="#" style="--e-enlace: var(--e-tinta); --e-motivo: var(--e-acento); font-weight: 600"><span class="e-flor"></span> una firma con su flor</a></p>
<p class="e-meta">con <code>--e-enlace</code> y <code>--e-motivo</code>: en hover pasan a tinta sobre el resaltador, también visitados.</p>`,
};
export const Cita = { name: 'cita', render: () => `<blockquote class="e-cita">una cita, cosida a mano.</blockquote>` };
export const Rotulo = {
  name: 'rótulo',
  args: { chico: false },
  render: ({ chico }) => `<span class="e-rotulo${chico ? ' e-rotulo--chico' : ''}">rótulo</span>`,
};
