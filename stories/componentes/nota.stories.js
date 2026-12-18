import { docs } from '../readme.js';

export default { title: 'componentes/nota', parameters: docs('`.e-nota`') };

export const Nota = { name: 'nota', render: () => `<aside class="e-nota">una nota con cinta washi: lo único ruidoso de la página.</aside>` };
