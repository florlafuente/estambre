import { docs } from '../readme.js';
import { conTono, todosLosTonos, tono } from '../tonos.js';

export default { title: 'componentes/bloque', parameters: docs('`.e-bloque`') };

export const Bloque = { name: 'bloque',
  args: { tono: 'lima' },
  argTypes: { tono },
  render: ({ tono }) => `<div class="${conTono('e-bloque', tono)}">bloque ${tono} con <a href="#">un enlace</a></div>`,
};

export const Tonos = { name: 'todos los tonos', ...todosLosTonos(Bloque.render) };
