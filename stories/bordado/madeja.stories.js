import { docs } from '../readme.js';

export default { title: 'bordado y quilting/madeja', parameters: docs('`.e-madeja`') };

export const Madejas = { name: 'madejas',
  render: () => `<nav style="display: flex; gap: 44px; padding: 16px"><a href="#" class="e-madeja" aria-current="page">Ahora</a><a href="#" class="e-madeja e-madeja--lila">Proyectos</a><a href="#" class="e-madeja e-madeja--lima">Newsletter</a><a href="#" class="e-madeja e-madeja--acento">Escribime</a></nav>`,
};
