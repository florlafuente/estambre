import { docs } from '../readme.js';

export default { title: 'motivos/quilt', parameters: docs('`.e-quilt`') };

export const Quilt = { name: 'quilt',
  args: { motivo: 'ohio' },
  argTypes: { motivo: { control: 'inline-radio', options: ['gansos', 'churn-dash', 'ohio'] } },
  render: ({ motivo }) => `<p style="font-size: 40px; color: var(--e-acento)"><span class="e-quilt e-quilt--${motivo}" aria-hidden="true"></span></p>`,
};
