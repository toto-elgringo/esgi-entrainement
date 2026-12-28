import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { empreintes, lireVersions } from '../scripts/empreintes-vendor.js';

const VENDOR = fileURLToPath(new URL('../vendor', import.meta.url));
const MARQUES = {
  codemirror: ['codemirror.min.js', (version) => `version="${version}"`],
  highlight: ['highlight.min.js', (version) => `Highlight.js v${version} `],
  katex: ['katex.min.js', (version) => `version:"${version}"`],
  marked: ['marked.min.js', (version) => `marked v${version} `],
};

describe('bibliothèques embarquées', async () => {
  const versions = await lireVersions();

  it('sont toutes déclarées dans versions.json', async () => {
    const dossiers = (await fs.readdir(VENDOR, { withFileTypes: true })).filter((entree) => entree.isDirectory()).map((entree) => entree.name);
    assert.deepEqual(dossiers.sort(), Object.keys(versions).sort());
  });

  for (const [nom, { version, source, fichiers }] of Object.entries(versions)) {
    it(`${nom} ${version} : fichiers intacts et bonne version`, async () => {
      assert.deepEqual(await empreintes(path.join(VENDOR, nom)), fichiers, 'fichier modifié : après une mise à jour voulue, lance node scripts/empreintes-vendor.js');
      const [fichier, marque] = MARQUES[nom];
      assert.ok((await fs.readFile(path.join(VENDOR, nom, fichier), 'utf8')).includes(marque(version)));
      assert.ok(source.endsWith(version));
    });
  }
});
