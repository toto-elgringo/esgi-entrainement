import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const PROJET = fileURLToPath(new URL('..', import.meta.url));
const IMPORT = /^(?:import|export)\s[^;]*?from '(\.[^']+)';|^import '(\.[^']+)';/gm;

async function modulesDeDepart(entree, vus = new Set()) {
  for (const [, depuis, seul] of (await fs.readFile(path.join(PROJET, entree), 'utf8')).matchAll(IMPORT)) {
    const chemin = path.posix.join(path.posix.dirname(entree), depuis ?? seul);
    if (vus.has(chemin)) continue;
    vus.add(chemin);
    await modulesDeDepart(chemin, vus);
  }
  return vus;
}

describe('page d’accueil', async () => {
  const html = await fs.readFile(path.join(PROJET, 'index.html'), 'utf8');

  it('précharge exactement les modules nécessaires au démarrage', async () => {
    const precharges = [...html.matchAll(/<link rel="modulepreload" href="([^"]+)">/g)].map(([, chemin]) => chemin);
    assert.deepEqual(precharges.sort(), [...await modulesDeDepart('js/app.js')].sort());
  });

  it('garde les vues lourdes pour plus tard', async () => {
    const modules = await modulesDeDepart('js/app.js');
    for (const vue of ['js/code/exercice.js', 'js/code/editeur.js', 'js/vues/cours.js', 'js/vues/quiz.js', 'js/animations/index.js']) assert.ok(!modules.has(vue), vue);
  });

  it('ne cite que des fichiers qui existent', async () => {
    for (const [, chemin] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) await fs.access(path.join(PROJET, chemin));
  });
});
