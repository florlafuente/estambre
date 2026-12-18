// cada story se abre en chromium, en claro y en oscuro, y pasa por axe
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [storybookTest({ configDir: '.storybook' })],
  test: {
    browser: {
      enabled: true,
      headless: true,
      instances: ['light', 'dark'].map((colorScheme) => ({
        browser: 'chromium',
        name: colorScheme === 'light' ? 'claro' : 'oscuro',
        provider: playwright({ contextOptions: { colorScheme } }),
      })),
    },
  },
});
