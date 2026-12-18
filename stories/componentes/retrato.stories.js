import { docs } from '../readme.js';

export default { title: 'componentes/retrato', parameters: docs('`.e-retrato`') };

export const Retrato = { name: 'retrato',
  render: () => `<figure class="e-retrato" style="max-width: 300px"><span class="e-retrato__ficha">archivo personal</span><img src="motivos/estrella.svg" alt="" width="460" height="460"><figcaption>un retrato, sin enlace</figcaption></figure>`,
};
