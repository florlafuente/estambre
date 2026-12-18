// la documentación se escribe una sola vez, en el README: cada story muestra su sección.
import readme from '../README.md?raw';

const REPO = 'https://github.com/florlafuente/estambre/blob/main/';

// los enlaces relativos del README apuntan a github
const enlaces = (md) => md.replace(/\]\((?!https?:|#)([^)]+)\)/g, `](${REPO}$1)`).replace(/\]\(#/g, `](${REPO}README.md#`);

// todo lo que va antes de "tokens", sin el título: los tokens tienen su página
export const introduccion = enlaces(readme.split('\n## tokens\n')[0].replace(/^# .*\n/, ''));

// el texto de una sección "### …", sin su encabezado
export function seccion(titulo) {
  const partes = readme.split(/\n(?=#{2,3} )/);
  const parte = partes.find((p) => p.startsWith(`### ${titulo}\n`));
  if (!parte) throw new Error(`el README no tiene la sección "### ${titulo}"`);
  return enlaces(parte.slice(parte.indexOf('\n') + 1).trim());
}

const conTexto = (texto) => ({ docs: { description: { component: texto } } });
export const docs = (titulo) => conTexto(seccion(titulo));

// la sección "tokens" entera, con sus subsecciones
export const docsTokens = conTexto(enlaces(readme.split('\n## tokens\n')[1].split('\n## ')[0].trim()));
