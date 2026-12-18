// storybook con los colores de estambre, en claro u oscuro según el sistema.
// storybook no lee variables css acá: son los hex de src/tokens.css, a mano.
import { create } from 'storybook/theming';

const oscuro = matchMedia('(prefers-color-scheme: dark)').matches;
const c = oscuro
  ? { fondo: '#241b33', tinta: '#fbf6ec', suave: '#ddcbe0', linea: '#756480', acento: '#ffacd0', panel: '#382b51' }
  : { fondo: '#fbf6ec', tinta: '#241b33', suave: '#5e5169', linea: '#cbbbc8', acento: '#a32162', panel: '#eee6fb' };

// la flor (src/flor.svg) y el nombre
const marca = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 40" width="190" height="40"><path fill="${c.acento}" transform="translate(0 8) scale(.6)" d="M16 0H24V8H16ZM8 8H32V16H8ZM0 16H16V24H0ZM24 16H40V24H24ZM8 24H32V32H8ZM16 32H24V40H16Z"/><text x="34" y="28" fill="${c.tinta}" font-family="ui-monospace, Menlo, monospace" font-weight="600" font-size="22">estambre</text></svg>`;

export const tema = create({
  base: oscuro ? 'dark' : 'light',
  brandTitle: 'estambre',
  brandUrl: './',
  brandImage: `data:image/svg+xml,${encodeURIComponent(marca)}`,
  fontBase: '"IBM Plex Mono", ui-monospace, monospace',
  fontCode: '"IBM Plex Mono", ui-monospace, monospace',
  colorPrimary: c.acento,
  colorSecondary: c.acento,
  appBg: c.panel,
  appContentBg: c.fondo,
  appPreviewBg: c.fondo,
  appBorderColor: c.linea,
  appBorderRadius: 0,
  textColor: c.tinta,
  textInverseColor: c.fondo,
  textMutedColor: c.suave,
  barBg: c.fondo,
  barTextColor: c.suave,
  barSelectedColor: c.acento,
  barHoverColor: c.acento,
  inputBg: c.fondo,
  inputBorder: c.linea,
  inputTextColor: c.tinta,
  inputBorderRadius: 0,
});
