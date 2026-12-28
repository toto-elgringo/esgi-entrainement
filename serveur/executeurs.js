import * as c from './c.js';
import * as python from './python.js';
import * as rust from './rust.js';

export const EXECUTEURS = { rust, python, c };

export async function etatOutils() {
  const [outilsRust, outilsPython, outilsC] = await Promise.all([rust.outilsRust(), python.outilsPython(), c.outilsC()]);
  return { ...outilsRust, ...outilsPython, ...outilsC };
}

export function rafraichirOutils() {
  for (const executeur of Object.values(EXECUTEURS)) executeur.viderCacheOutils();
  return etatOutils();
}
