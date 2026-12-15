const tonos = ['rosa', 'lila', 'lima', 'celeste'];
const tono = { control: 'inline-radio', options: tonos };
const conTono = (base, t) => `${base} ${base}--${t}`;

export default { title: 'componentes' };

export const Tarjeta = { name: 'tarjeta',
  args: { tono: 'rosa', texto: 'tarjeta rosa' },
  argTypes: { tono },
  render: ({ tono, texto }) => `<a class="${conTono('e-tarjeta', tono)}" href="#" style="max-width: 220px">${texto}</a>`,
};

export const Bloque = { name: 'bloque',
  args: { tono: 'lima' },
  argTypes: { tono },
  render: ({ tono }) => `<div class="${conTono('e-bloque', tono)}">bloque ${tono} con <a href="#">un enlace</a></div>`,
};

export const Etiqueta = { name: 'etiqueta',
  args: { tono: 'lila', texto: 'lila' },
  argTypes: { tono },
  render: ({ tono, texto }) => `<span class="${conTono('e-etiqueta', tono)}">${texto}</span>`,
};

export const Pildoras = {
  name: 'píldoras',
  render: () => `<nav>
    <a class="e-pildora" href="#" aria-current="page">inicio</a>
    <a class="e-pildora" href="#">ahora</a>
    <a class="e-pildora" href="#">proyectos</a>
  </nav>`,
};

export const TarjetaConImagen = {
  name: 'tarjeta con imagen',
  args: { imagen: true },
  render: ({ imagen }) => `<a class="e-tarjeta-imagen" href="#" style="max-width: 300px">
    ${imagen ? '<img src="motivos/triangulos.svg" alt="">' : ''}
    <span class="e-tarjeta-imagen__rotulo">tarjeta con imagen<span class="e-meta">${imagen ? 'con un motivo de quilt de foto' : 'sin foto, se ve el fondo lila'}</span></span>
  </a>`,
};

export const Retrato = { name: 'retrato',
  render: () => `<figure class="e-retrato" style="max-width: 300px"><span class="e-retrato__ficha">archivo personal</span><img src="motivos/estrella.svg" alt="" width="460" height="460"><figcaption>un retrato, sin enlace</figcaption></figure>`,
};

export const Nota = { name: 'nota', render: () => `<aside class="e-nota">una nota con cinta washi: lo único ruidoso de la página.</aside>` };

export const Bitacora = {
  name: 'bitácora',
  render: () => `<ul class="e-bitacora" aria-label="bitácora">
    <li><time class="e-bitacora__fecha">2026-12-03</time>estambre sale a su propio repo</li>
    <li><time class="e-bitacora__fecha">2026-11-20</time>primera tarjeta cosida</li>
  </ul>`,
};

export const Ficha = { name: 'ficha',
  render: () => `<dl class="e-ficha" aria-label="ficha">
    <dt>tipografía</dt><dd>ibm plex mono y literata</dd>
    <dt>js</dt><dd>uno solo: el tema</dd>
  </dl>`,
};

export const Noche = { name: 'noche',
  render: () => `<div class="e-noche" style="padding: 16px; border: var(--e-borde)"><p class="e-rotulo">noche</p><p>una sección siempre oscura, con <a href="#">un enlace</a>.</p></div>`,
};
