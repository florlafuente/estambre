import { docs } from '../readme.js';

export default { title: 'bordado y quilting/etiqueta de quilt', parameters: docs('`.e-etiqueta-quilt`') };

export const EtiquetaQuilt = { name: 'etiqueta de quilt',
  render: () => `<div class="e-etiqueta-quilt" style="max-width: 420px; --e-giro: -1.5deg"><p class="e-rotulo" style="margin: 0 0 8px">colofón</p><p style="margin: 0">hecho a mano en buenos aires · astro, html y css</p></div>`,
};
