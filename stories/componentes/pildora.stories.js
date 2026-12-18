import { docs } from '../readme.js';

export default { title: 'componentes/píldora', parameters: docs('`.e-pildora`') };

export const Pildoras = {
  name: 'píldoras',
  render: () => `<nav>
    <a class="e-pildora" href="#" aria-current="page">inicio</a>
    <a class="e-pildora" href="#">ahora</a>
    <a class="e-pildora" href="#">proyectos</a>
  </nav>`,
};
