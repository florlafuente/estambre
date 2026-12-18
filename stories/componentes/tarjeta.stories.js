import { docs } from '../readme.js';
import { conTono, todosLosTonos, tono } from '../tonos.js';

export default { title: 'componentes/tarjeta', parameters: docs('`.e-tarjeta`') };

export const Tarjeta = { name: 'tarjeta',
  args: { tono: 'rosa', texto: 'tarjeta rosa' },
  argTypes: { tono },
  render: ({ tono, texto }) => `<a class="${conTono('e-tarjeta', tono)}" href="#" style="max-width: 220px">${texto}</a>`,
};

export const Tonos = { name: 'todos los tonos', ...todosLosTonos(Tarjeta.render) };
