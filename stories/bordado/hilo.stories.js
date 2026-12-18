import { docs } from '../readme.js';

export default { title: 'bordado y quilting/hilo', parameters: docs('`.e-hilo`') };

export const Hilo = { name: 'hilo (bitácora)',
  render: () => `<ol class="e-hilo" style="max-width: 420px"><li><time>2026-11-25</time>refactor de este sitio.</li><li><time>2026-11-25</time>leyendo "jayber crow", de wendell berry.</li><li><time>2026-11-20</time>tejiendo un sweater multicolor.</li></ol>`,
};
