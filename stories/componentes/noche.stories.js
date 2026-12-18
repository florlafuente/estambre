import { docs } from '../readme.js';

export default { title: 'componentes/noche', parameters: docs('`.e-noche`') };

export const Noche = { name: 'noche',
  render: () => `<div class="e-noche" style="padding: 16px; border: var(--e-borde)"><p class="e-rotulo">noche</p><p>una sección siempre oscura, con <a href="#">un enlace</a>.</p></div>`,
};
