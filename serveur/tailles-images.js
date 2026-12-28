import fs from 'node:fs/promises';
import path from 'node:path';

const OCTETS_LUS = 40;

export function lireTailleWebp(octets) {
  if (octets.length < 30 || octets.toString('latin1', 0, 4) !== 'RIFF' || octets.toString('latin1', 8, 12) !== 'WEBP') return null;
  const format = octets.toString('latin1', 12, 16);
  if (format === 'VP8 ') return [octets.readUInt16LE(26) & 0x3fff, octets.readUInt16LE(28) & 0x3fff];
  if (format === 'VP8L') {
    const bits = octets.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
  }
  if (format === 'VP8X') return [octets.readUIntLE(24, 3) + 1, octets.readUIntLE(27, 3) + 1];
  return null;
}

async function tailleDuFichier(fichier) {
  const poignee = await fs.open(fichier, 'r');
  try {
    const { buffer, bytesRead } = await poignee.read(Buffer.alloc(OCTETS_LUS), 0, OCTETS_LUS, 0);
    return lireTailleWebp(buffer.subarray(0, bytesRead));
  } finally {
    await poignee.close();
  }
}

export async function taillesDesImages(dossierChapitre) {
  const noms = (await fs.readdir(path.join(dossierChapitre, 'images')).catch(() => [])).filter((nom) => nom.endsWith('.webp')).sort();
  const tailles = await Promise.all(noms.map(async (nom) => [`images/${nom}`, await tailleDuFichier(path.join(dossierChapitre, 'images', nom)).catch(() => null)]));
  return Object.fromEntries(tailles.filter(([, taille]) => taille));
}
