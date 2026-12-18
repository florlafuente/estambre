import { docs } from '../readme.js';

export default { title: 'bordado y quilting/parche', parameters: docs('`.e-parche`') };

export const Parches = { name: 'parches',
  render: () => `<div style="display: flex; gap: 40px; align-items: center; flex-wrap: wrap">
<article class="e-parche e-parche--ovalo" style="width: 300px"><div><p class="e-titulo" style="font-size: 18px; margin: 0">Notas desde el cuarto piso</p><a href="#">Leer la newsletter</a></div></article>
<article class="e-parche e-parche--circulo e-parche--lila" style="width: 220px"><div><p class="e-titulo" style="font-size: 18px; margin: 0">Are.na</p><a href="#">Ver mis canales</a></div></article>
<article class="e-parche e-parche--hexagono e-parche--lima" style="width: 260px"><div><p class="e-titulo" style="font-size: 18px; margin: 0">GitHub</p><a href="#">Ver repositorios</a></div></article></div>`,
};
