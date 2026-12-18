import { docs } from '../readme.js';

export default { title: 'componentes/tarjeta con imagen', parameters: docs('`.e-tarjeta-imagen`') };

export const TarjetaConImagen = {
  name: 'tarjeta con imagen',
  args: { imagen: true },
  render: ({ imagen }) => `<a class="e-tarjeta-imagen" href="#" style="max-width: 300px">
    ${imagen ? '<img src="motivos/triangulos.svg" alt="">' : ''}
    <span class="e-tarjeta-imagen__rotulo">tarjeta con imagen<span class="e-meta">${imagen ? 'con un motivo de quilt de foto' : 'sin foto, se ve el fondo lila'}</span></span>
  </a>`,
};
