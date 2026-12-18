import { docs } from '../readme.js';

export default { title: 'motivos/flor', parameters: docs('`.e-flor`') };

export const Flor = { name: 'flor',
  args: { tamaño: 'normal', puntoCruz: false },
  argTypes: { tamaño: { control: 'inline-radio', options: ['chica', 'normal', 'grande'] } },
  render: ({ tamaño, puntoCruz }) => {
    const clases = ['e-flor', tamaño !== 'normal' && `e-flor--${tamaño}`, puntoCruz && 'e-flor--punto-cruz'].filter(Boolean).join(' ');
    return `<p style="font-size: 40px; color: var(--e-acento)"><span class="${clases}"></span></p>`;
  },
};
