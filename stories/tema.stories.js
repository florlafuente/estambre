export default {
  title: 'web components/estambre-tema',
  args: { textoClaro: 'modo claro', textoOscuro: 'modo oscuro' },
  render: ({ textoClaro, textoOscuro }) =>
    `<estambre-tema texto-claro="${textoClaro}" texto-oscuro="${textoOscuro}"></estambre-tema>`,
};

export const Switcher = { name: 'switcher' };
