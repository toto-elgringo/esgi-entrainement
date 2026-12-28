import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VENDOR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'vendor');
const FICHIER = path.join(VENDOR, 'versions.json');

export async function empreintes(dossier) {
  const chemins = (await fs.readdir(dossier, { recursive: true, withFileTypes: true }))
    .filter((entree) => entree.isFile())
    .map((entree) => path.join(entree.parentPath, entree.name))
    .sort();
  return Object.fromEntries(await Promise.all(chemins.map(async (chemin) => [
    path.relative(dossier, chemin).replaceAll('\\', '/'),
    createHash('sha256').update(await fs.readFile(chemin)).digest('hex'),
  ])));
}

export const lireVersions = async () => JSON.parse(await fs.readFile(FICHIER, 'utf8'));

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const versions = await lireVersions();
  for (const [nom, bibliotheque] of Object.entries(versions)) bibliotheque.fichiers = await empreintes(path.join(VENDOR, nom));
  await fs.writeFile(FICHIER, `${JSON.stringify(versions, null, 2)}\n`);
  console.log(`vendor/versions.json mis à jour : ${Object.keys(versions).join(', ')}.`);
}
