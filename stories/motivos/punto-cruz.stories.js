import { docs } from '../readme.js';

export default { title: 'motivos/punto cruz', parameters: docs('punto cruz') };

export const PuntoCruz = {
  name: 'punto cruz',
  render: () => `<hr class="e-punto-cruz">
    <div class="e-marco-bordado e-tarjeta--lila"><span class="e-flor e-flor--punto-cruz" style="color: var(--e-acento); font-size: 40px"></span> un marco bordado, con su flor en punto cruz</div>`,
};
