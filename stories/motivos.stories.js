export default { title: 'motivos' };

export const Flor = { name: 'flor',
  args: { tamaño: 'normal', puntoCruz: false },
  argTypes: { tamaño: { control: 'inline-radio', options: ['chica', 'normal', 'grande'] } },
  render: ({ tamaño, puntoCruz }) => {
    const clases = ['e-flor', tamaño !== 'normal' && `e-flor--${tamaño}`, puntoCruz && 'e-flor--punto-cruz'].filter(Boolean).join(' ');
    return `<p style="font-size: 40px; color: var(--e-acento)"><span class="${clases}"></span></p>`;
  },
};

export const Quilt = { name: 'quilt',
  args: { motivo: 'ohio' },
  argTypes: { motivo: { control: 'inline-radio', options: ['gansos', 'churn-dash', 'ohio'] } },
  render: ({ motivo }) => `<p style="font-size: 40px; color: var(--e-acento)"><span class="e-quilt e-quilt--${motivo}" aria-hidden="true"></span></p>`,
};

export const PuntoCruz = {
  name: 'punto cruz',
  render: () => `<hr class="e-punto-cruz">
    <div class="e-marco-bordado e-tarjeta--lila"><span class="e-flor e-flor--punto-cruz" style="color: var(--e-acento); font-size: 40px"></span> un marco bordado, con su flor en punto cruz</div>`,
};
