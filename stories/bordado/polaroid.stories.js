import { docs } from '../readme.js';

export default { title: 'bordado y quilting/polaroid', parameters: docs('`.e-polaroid`') };

export const Polaroid = { name: 'polaroid',
  args: { giro: 4 },
  render: ({ giro }) => `<figure class="e-polaroid" style="width: 260px; --e-giro: ${giro}deg"><div style="aspect-ratio: 1; background: var(--e-superficie-rosa)"></div><figcaption>hexágonos de tela rosa, foto analógica</figcaption></figure>`,
};
