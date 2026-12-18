export default {
  framework: '@storybook/html-vite',
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  // storybook 11 lee el orden del menú de acá, no de preview.js
  storySorts: [
    {
      order: ['introducción', 'fundamentos', ['tokens', 'tipografía'], 'motivos', ['flor', 'quilt', 'punto cruz'], 'componentes', 'bordado y quilting', 'web components', 'decisiones'],
    },
  ],
  // los motivos de quilt que usan las stories con <img>
  staticDirs: [
    { from: '../src/motivos', to: '/motivos' },
    { from: '../node_modules/@fontsource/ibm-plex-mono/files', to: '/fuentes' }, // para el menú (manager-head.html)
  ],
};
