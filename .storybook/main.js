export default {
  framework: '@storybook/html-vite',
  stories: ['../stories/*.stories.js'],
  // los motivos de quilt que usan las stories con <img>
  staticDirs: [{ from: '../src/motivos', to: '/motivos' }],
};
