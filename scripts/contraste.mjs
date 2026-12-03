// chequea contraste AA de los pares rol/fondo en claro y oscuro. sin dependencias.
// uso: node scripts/contraste.mjs  (sale con 1 si algún par no llega)
import { readFileSync } from 'node:fs';

// solo tonos y roles: lo de @media (alto contraste) es negro/blanco y queda afuera
const css = readFileSync(new URL('../src/tokens.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .split('@media')[0];

const vars = {};
for (const [, nombre, valor] of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[nombre] = valor.trim();

// separa por comas que no estén dentro de paréntesis
function argumentos(s) {
  const partes = [];
  let nivel = 0, actual = '';
  for (const c of s) {
    if (c === ',' && nivel === 0) { partes.push(actual.trim()); actual = ''; continue; }
    if (c === '(') nivel++;
    if (c === ')') nivel--;
    actual += c;
  }
  return [...partes, actual.trim()];
}

function resolver(valor, modo) {
  let m;
  if (/^#[0-9a-f]{6}$/i.test(valor)) return valor.toLowerCase();
  if ((m = valor.match(/^var\((--[\w-]+)\)$/))) return resolver(vars[m[1]] ?? `falta ${m[1]}`, modo);
  if ((m = valor.match(/^light-dark\((.*)\)$/))) return resolver(argumentos(m[1])[modo === 'claro' ? 0 : 1], modo);
  throw new Error(`no sé resolver: ${valor}`);
}

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
}

const superficies = ['--e-fondo', '--e-superficie', '--e-bloque-lima', '--e-bloque-lila', '--e-bloque-rosa', '--e-bloque-celeste'];
const bloques = superficies.slice(2);

// [texto, fondos, mínimo]
const pares = [
  ['--e-tinta', superficies, 4.5],
  ['--e-tinta-suave', superficies, 4.5],
  ['--e-acento', superficies, 4.5],
  ['--e-visitado', superficies, 4.5],
  ['--e-etiqueta-tinta', bloques, 4.5],
  ['--e-sobre-resaltador', ['--e-resaltador'], 4.5],
  ['--tono-delineador', ['--e-alfiler-lila'], 4.5], // .e-pildora[aria-current]
  ['--e-display', superficies, 3], // solo texto grande
];

let fallas = 0;
for (const modo of ['claro', 'oscuro']) {
  for (const [texto, fondos, minimo] of pares) {
    for (const fondo of fondos) {
      const r = contraste(resolver(`var(${texto})`, modo), resolver(`var(${fondo})`, modo));
      const ok = r >= minimo;
      if (!ok) fallas++;
      console.log(`${ok ? 'ok  ' : 'NO  '} ${modo.padEnd(6)} ${r.toFixed(2).padStart(5)}:1 (mín ${minimo}) ${texto} sobre ${fondo}`);
    }
  }
}

console.log(fallas ? `\n${fallas} par(es) sin contraste suficiente` : '\ntodos los pares pasan');
process.exit(fallas ? 1 : 0);
