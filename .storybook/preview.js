import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-400-italic.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/literata/latin-400.css';
import '@fontsource/literata/latin-400-italic.css';
import '@fontsource/literata/latin-500.css';
import '@fontsource/literata/latin-500-italic.css';
import '../index.css';
import '../src/tema.js';
import './docs.css';
import { tema } from './tema-storybook.js';

// el tema se elige desde la barra: escribe data-tema en <html>, igual que <estambre-tema>
export default {
  tags: ['autodocs'],
  globalTypes: {
    tema: {
      description: 'tema de estambre',
      toolbar: {
        title: 'tema',
        icon: 'mirror',
        items: [
          { value: 'sistema', title: 'según el sistema' },
          { value: 'claro', title: 'claro' },
          { value: 'oscuro', title: 'oscuro' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { tema: 'sistema' },
  decorators: [
    (story, { globals }) => {
      const raiz = document.documentElement;
      if (globals.tema === 'sistema') delete raiz.dataset.tema;
      else raiz.dataset.tema = globals.tema;
      document.body.classList.add('e-papel');
      return story();
    },
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    docs: { theme: tema },
    a11y: { test: 'error' }, // con `npm run test:stories`, un problema de axe falla
  },
};
