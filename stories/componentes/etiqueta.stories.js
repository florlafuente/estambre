import { docs } from '../readme.js';
import { conTono, todosLosTonos, tono } from '../tonos.js';

export default { title: 'componentes/etiqueta', parameters: docs('`.e-etiqueta`') };

export const Etiqueta = { name: 'etiqueta',
  args: { tono: 'lila', texto: 'lila' },
  argTypes: { tono },
  render: ({ tono, texto }) => `<span class="${conTono('e-etiqueta', tono)}">${texto}</span>`,
};

export const Tonos = { name: 'todos los tonos', ...todosLosTonos(Etiqueta.render) };
