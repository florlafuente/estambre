import { docs } from '../readme.js';

export default { title: 'componentes/bitácora y ficha', parameters: docs('`.e-bitacora` y `.e-ficha`') };

export const Bitacora = {
  name: 'bitácora',
  render: () => `<ul class="e-bitacora" aria-label="bitácora">
    <li><time class="e-bitacora__fecha">2026-12-03</time>estambre sale a su propio repo</li>
    <li><time class="e-bitacora__fecha">2026-11-20</time>primera tarjeta cosida</li>
  </ul>`,
};

export const Ficha = { name: 'ficha',
  render: () => `<dl class="e-ficha" aria-label="ficha">
    <dt>tipografía</dt><dd>ibm plex mono y literata</dd>
    <dt>js</dt><dd>uno solo: el tema</dd>
  </dl>`,
};
