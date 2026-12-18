const tonos = ['rosa', 'lila', 'lima', 'celeste'];
export const tono = { control: 'inline-radio', options: tonos };
export const conTono = (base, t) => `${base} ${base}--${t}`;

// los cuatro tonos juntos, para comparar. el nombre va en cada story: storybook lo lee sin ejecutar
export const todosLosTonos = (render) => ({
  parameters: { controls: { disable: true } },
  render: () => `<div style="display: flex; flex-wrap: wrap; gap: var(--e-espacio-2)">${tonos.map((t) => render({ tono: t, texto: t })).join('')}</div>`,
});
