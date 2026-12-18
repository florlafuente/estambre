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

// ── piezas de bordado y quilting ──
export const Bastidor = { name: 'bastidor (con bordado)',
  render: () => `<div class="e-bastidor" style="width: 380px; margin-top: 40px"><svg class="e-bordado" width="290" height="70" viewBox="0 0 290 70" role="img" aria-label="fl0ra, bordado en punto cruz"><path pathLength="2" style="--i: 0" d="M1.7 21.7L8.3 28.3M8.3 21.7L1.7 28.3"/><path pathLength="2" style="--i: 1" d="M11.7 11.7L18.3 18.3M18.3 11.7L11.7 18.3"/><path pathLength="2" style="--i: 2" d="M11.7 21.7L18.3 28.3M18.3 21.7L11.7 28.3"/><path pathLength="2" style="--i: 3" d="M11.7 31.7L18.3 38.3M18.3 31.7L11.7 38.3"/><path pathLength="2" style="--i: 4" d="M11.7 41.7L18.3 48.3M18.3 41.7L11.7 48.3"/><path pathLength="2" style="--i: 5" d="M11.7 51.7L18.3 58.3M18.3 51.7L11.7 58.3"/><path pathLength="2" style="--i: 6" d="M11.7 61.7L18.3 68.3M18.3 61.7L11.7 68.3"/><path pathLength="2" style="--i: 7" d="M21.7 1.7L28.3 8.3M28.3 1.7L21.7 8.3"/><path pathLength="2" style="--i: 8" d="M21.7 21.7L28.3 28.3M28.3 21.7L21.7 28.3"/><path pathLength="2" style="--i: 9" d="M31.7 1.7L38.3 8.3M38.3 1.7L31.7 8.3"/><path pathLength="2" style="--i: 10" d="M31.7 21.7L38.3 28.3M38.3 21.7L31.7 28.3"/><path pathLength="2" style="--i: 11" d="M71.7 1.7L78.3 8.3M78.3 1.7L71.7 8.3"/><path pathLength="2" style="--i: 12" d="M71.7 61.7L78.3 68.3M78.3 61.7L71.7 68.3"/><path pathLength="2" style="--i: 13" d="M81.7 1.7L88.3 8.3M88.3 1.7L81.7 8.3"/><path pathLength="2" style="--i: 14" d="M81.7 11.7L88.3 18.3M88.3 11.7L81.7 18.3"/><path pathLength="2" style="--i: 15" d="M81.7 21.7L88.3 28.3M88.3 21.7L81.7 28.3"/><path pathLength="2" style="--i: 16" d="M81.7 31.7L88.3 38.3M88.3 31.7L81.7 38.3"/><path pathLength="2" style="--i: 17" d="M81.7 41.7L88.3 48.3M88.3 41.7L81.7 48.3"/><path pathLength="2" style="--i: 18" d="M81.7 51.7L88.3 58.3M88.3 51.7L81.7 58.3"/><path pathLength="2" style="--i: 19" d="M81.7 61.7L88.3 68.3M88.3 61.7L81.7 68.3"/><path pathLength="2" style="--i: 20" d="M91.7 61.7L98.3 68.3M98.3 61.7L91.7 68.3"/><path pathLength="2" style="--i: 21" d="M121.7 11.7L128.3 18.3M128.3 11.7L121.7 18.3"/><path pathLength="2" style="--i: 22" d="M121.7 21.7L128.3 28.3M128.3 21.7L121.7 28.3"/><path pathLength="2" style="--i: 23" d="M121.7 31.7L128.3 38.3M128.3 31.7L121.7 38.3"/><path pathLength="2" style="--i: 24" d="M121.7 41.7L128.3 48.3M128.3 41.7L121.7 48.3"/><path pathLength="2" style="--i: 25" d="M121.7 51.7L128.3 58.3M128.3 51.7L121.7 58.3"/><path pathLength="2" style="--i: 26" d="M131.7 1.7L138.3 8.3M138.3 1.7L131.7 8.3"/><path pathLength="2" style="--i: 27" d="M131.7 41.7L138.3 48.3M138.3 41.7L131.7 48.3"/><path pathLength="2" style="--i: 28" d="M131.7 61.7L138.3 68.3M138.3 61.7L131.7 68.3"/><path pathLength="2" style="--i: 29" d="M141.7 1.7L148.3 8.3M148.3 1.7L141.7 8.3"/><path pathLength="2" style="--i: 30" d="M141.7 31.7L148.3 38.3M148.3 31.7L141.7 38.3"/><path pathLength="2" style="--i: 31" d="M141.7 61.7L148.3 68.3M148.3 61.7L141.7 68.3"/><path pathLength="2" style="--i: 32" d="M151.7 1.7L158.3 8.3M158.3 1.7L151.7 8.3"/><path pathLength="2" style="--i: 33" d="M151.7 21.7L158.3 28.3M158.3 21.7L151.7 28.3"/><path pathLength="2" style="--i: 34" d="M151.7 61.7L158.3 68.3M158.3 61.7L151.7 68.3"/><path pathLength="2" style="--i: 35" d="M161.7 11.7L168.3 18.3M168.3 11.7L161.7 18.3"/><path pathLength="2" style="--i: 36" d="M161.7 21.7L168.3 28.3M168.3 21.7L161.7 28.3"/><path pathLength="2" style="--i: 37" d="M161.7 31.7L168.3 38.3M168.3 31.7L161.7 38.3"/><path pathLength="2" style="--i: 38" d="M161.7 41.7L168.3 48.3M168.3 41.7L161.7 48.3"/><path pathLength="2" style="--i: 39" d="M161.7 51.7L168.3 58.3M168.3 51.7L161.7 58.3"/><path pathLength="2" style="--i: 40" d="M181.7 21.7L188.3 28.3M188.3 21.7L181.7 28.3"/><path pathLength="2" style="--i: 41" d="M181.7 31.7L188.3 38.3M188.3 31.7L181.7 38.3"/><path pathLength="2" style="--i: 42" d="M181.7 41.7L188.3 48.3M188.3 41.7L181.7 48.3"/><path pathLength="2" style="--i: 43" d="M181.7 51.7L188.3 58.3M188.3 51.7L181.7 58.3"/><path pathLength="2" style="--i: 44" d="M181.7 61.7L188.3 68.3M188.3 61.7L181.7 68.3"/><path pathLength="2" style="--i: 45" d="M191.7 31.7L198.3 38.3M198.3 31.7L191.7 38.3"/><path pathLength="2" style="--i: 46" d="M201.7 21.7L208.3 28.3M208.3 21.7L201.7 28.3"/><path pathLength="2" style="--i: 47" d="M211.7 21.7L218.3 28.3M218.3 21.7L211.7 28.3"/><path pathLength="2" style="--i: 48" d="M221.7 31.7L228.3 38.3M228.3 31.7L221.7 38.3"/><path pathLength="2" style="--i: 49" d="M241.7 51.7L248.3 58.3M248.3 51.7L241.7 58.3"/><path pathLength="2" style="--i: 50" d="M251.7 21.7L258.3 28.3M258.3 21.7L251.7 28.3"/><path pathLength="2" style="--i: 51" d="M251.7 41.7L258.3 48.3M258.3 41.7L251.7 48.3"/><path pathLength="2" style="--i: 52" d="M251.7 61.7L258.3 68.3M258.3 61.7L251.7 68.3"/><path pathLength="2" style="--i: 53" d="M261.7 21.7L268.3 28.3M268.3 21.7L261.7 28.3"/><path pathLength="2" style="--i: 54" d="M261.7 41.7L268.3 48.3M268.3 41.7L261.7 48.3"/><path pathLength="2" style="--i: 55" d="M261.7 61.7L268.3 68.3M268.3 61.7L261.7 68.3"/><path pathLength="2" style="--i: 56" d="M271.7 21.7L278.3 28.3M278.3 21.7L271.7 28.3"/><path pathLength="2" style="--i: 57" d="M271.7 41.7L278.3 48.3M278.3 41.7L271.7 48.3"/><path pathLength="2" style="--i: 58" d="M271.7 61.7L278.3 68.3M278.3 61.7L271.7 68.3"/><path pathLength="2" style="--i: 59" d="M281.7 31.7L288.3 38.3M288.3 31.7L281.7 38.3"/><path pathLength="2" style="--i: 60" d="M281.7 41.7L288.3 48.3M288.3 41.7L281.7 48.3"/><path pathLength="2" style="--i: 61" d="M281.7 51.7L288.3 58.3M288.3 51.7L281.7 58.3"/><path pathLength="2" style="--i: 62" d="M281.7 61.7L288.3 68.3M288.3 61.7L281.7 68.3"/></svg><p class="e-meta" style="margin: 0; letter-spacing: .14em; text-transform: uppercase">bordado en buenos aires</p></div>`,
};

export const Polaroid = { name: 'polaroid',
  args: { giro: 4 },
  render: ({ giro }) => `<figure class="e-polaroid" style="width: 260px; --e-giro: ${giro}deg"><div style="aspect-ratio: 1; background: var(--e-superficie-rosa)"></div><figcaption>hexágonos de tela rosa, foto analógica</figcaption></figure>`,
};

export const Parches = { name: 'parches',
  render: () => `<div style="display: flex; gap: 40px; align-items: center; flex-wrap: wrap">
<article class="e-parche e-parche--ovalo" style="width: 300px"><div><p class="e-titulo" style="font-size: 18px; margin: 0">Notas desde el cuarto piso</p><a href="#">Leer la newsletter</a></div></article>
<article class="e-parche e-parche--circulo e-parche--lila" style="width: 220px"><div><p class="e-titulo" style="font-size: 18px; margin: 0">Are.na</p><a href="#">Ver mis canales</a></div></article>
<article class="e-parche e-parche--hexagono e-parche--lima" style="width: 260px"><div><p class="e-titulo" style="font-size: 18px; margin: 0">GitHub</p><a href="#">Ver repositorios</a></div></article></div>`,
};

export const EtiquetaQuilt = { name: 'etiqueta de quilt',
  render: () => `<div class="e-etiqueta-quilt" style="max-width: 420px; --e-giro: -1.5deg"><p class="e-rotulo" style="margin: 0 0 8px">colofón</p><p style="margin: 0">hecho a mano en buenos aires · astro, html y css</p></div>`,
};

export const Hilo = { name: 'hilo (bitácora)',
  render: () => `<ol class="e-hilo" style="max-width: 420px"><li><time>2026-11-25</time>refactor de este sitio.</li><li><time>2026-11-25</time>leyendo "jayber crow", de wendell berry.</li><li><time>2026-11-20</time>tejiendo un sweater multicolor.</li></ol>`,
};

export const Madejas = { name: 'madejas',
  render: () => `<nav style="display: flex; gap: 44px; padding: 16px"><a href="#" class="e-madeja" aria-current="page">Ahora</a><a href="#" class="e-madeja e-madeja--lila">Proyectos</a><a href="#" class="e-madeja e-madeja--lima">Newsletter</a><a href="#" class="e-madeja e-madeja--acento">Escribime</a></nav>`,
};

export const LentejuelasYAlfiler = { name: 'lentejuelas y alfiler',
  render: () => `<div style="display: flex; gap: 24px; align-items: center"><span class="e-lentejuela" style="--e-t: 12px" aria-hidden="true"></span><span class="e-lentejuela" style="--e-t: 18px" aria-hidden="true"></span><span class="e-lentejuela e-lentejuela--brillo" style="--e-t: 24px" aria-hidden="true"></span><span class="e-lentejuela e-lentejuela--brillo" style="--e-t: 32px" aria-hidden="true"></span><span style="position: relative; width: 120px; height: 90px; background: var(--e-superficie-lila)"><span class="e-alfiler" style="left: 53px; top: -6px" aria-hidden="true"></span></span></div>`,
};

export const BloquesQuilt = { name: 'bloques de quilt (con telas)',
  render: () => `<div style="display: flex; gap: 48px; flex-wrap: wrap">
<div class="e-bloque-quilt e-bloque-quilt--ohio" style="width: 240px; --tela-fondo: var(--e-superficie-rosa); --tela-a: var(--e-detalle-rosa); --tela-b: var(--e-superficie-lila)"></div>
<div class="e-bloque-quilt e-bloque-quilt--churn-dash" style="width: 240px; --tela-fondo: var(--e-superficie-lila); --tela-a: var(--e-detalle-lila); --tela-b: var(--e-superficie-celeste)"></div>
<div class="e-bloque-quilt e-bloque-quilt--gansos" style="width: 240px; --tela-fondo: var(--e-superficie-lima); --tela-a: var(--e-detalle-lima); --tela-b: var(--e-detalle-rosa)"></div>
</div><p class="e-meta" style="margin-top: 16px">Con colores del sistema. Con imágenes: <code>--tela-a: url(/telas/guinga.webp); --tela-tam: 140px</code>.</p>`,
};
