import { docs } from '../readme.js';

export default { title: 'bordado y quilting/lentejuela y alfiler', parameters: docs('`.e-lentejuela` y `.e-alfiler`') };

export const LentejuelasYAlfiler = { name: 'lentejuelas y alfiler',
  render: () => `<div style="display: flex; gap: 24px; align-items: center"><span class="e-lentejuela" style="--e-t: 12px" aria-hidden="true"></span><span class="e-lentejuela" style="--e-t: 18px" aria-hidden="true"></span><span class="e-lentejuela e-lentejuela--brillo" style="--e-t: 24px" aria-hidden="true"></span><span class="e-lentejuela e-lentejuela--brillo" style="--e-t: 32px" aria-hidden="true"></span><span style="position: relative; width: 120px; height: 90px; background: var(--e-superficie-lila)"><span class="e-alfiler" style="left: 53px; top: -6px" aria-hidden="true"></span></span></div>`,
};
