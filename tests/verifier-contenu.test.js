import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { principal, verifierDomaine, verifierFormat } from '../scripts/verifier-contenu.js';
import { creerDossierTemporaire, supprimerDossier } from './aide.js';

describe('contenu du site', () => {
  it('respecte le format partout (détail : npm run verifier-contenu -- --format)', async () => {
    assert.deepEqual(await verifierFormat(), []);
  });
});

describe('vérification du format', () => {
  let dossierContenu;

  before(async () => {
    dossierContenu = await creerDossierTemporaire();
    const fichiers = {
      'maths/programme.json': { matieres: [{ id: 'informatique', titre: 'Maths' }], chapitres: ['01-bon', '02-mauvais', '03-casse'] },
      'maths/01-bon/chapitre.json': { titre: 'Bon', matieres: ['informatique'] },
      'maths/01-bon/cours.md': '# Bon\n\n```anim\nvenn\n```\n',
      'maths/01-bon/exercices.json': [],
      'maths/02-mauvais/chapitre.json': { titre: 'Mauvais', matieres: ['inconnue'] },
      'maths/02-mauvais/cours.md': '# Mauvais $\n\n![x](images/absente.webp)\n\n```anim\nvenne\n```\n',
      'maths/02-mauvais/exercices.json': [],
      'maths/03-casse/chapitre.json': '{ "titre": "Casse", }',
      'python/01-bases/chapitre.json': { titre: 'Bases', source: 'cours' },
      'python/01-bases/cours.md': '# Bases',
      'python/01-bases/exercices/01-vide/exercice.json': { titre: 'Vide', difficulte: 1, type: 'tests', indices: [] },
    };
    for (const [chemin, contenu] of Object.entries(fichiers)) {
      const fichier = path.join(dossierContenu, chemin);
      await fs.mkdir(path.dirname(fichier), { recursive: true });
      await fs.writeFile(fichier, typeof contenu === 'string' ? contenu : JSON.stringify(contenu));
    }
  });

  after(() => supprimerDossier(dossierContenu));

  it('signale chaque problème d’un chapitre à réponses', async () => {
    const { chapitres } = await verifierDomaine('maths', { dossierContenu, format: true });
    const problemes = Object.fromEntries(chapitres.map((chapitre) => [chapitre.id, chapitre.problemes.join('\n')]));
    assert.equal(problemes['01-bon'], '');
    assert.match(problemes['02-mauvais'], /matière inconnue/);
    assert.match(problemes['02-mauvais'], /« \$ » n'est pas fermé/);
    assert.match(problemes['02-mauvais'], /image introuvable « images\/absente\.webp »/);
    assert.match(problemes['02-mauvais'], /animation inconnue « venne »/);
    assert.match(problemes['03-casse'], /JSON invalide/);
  });

  it('signale un exercice de code incomplet et un sommaire périmé, sans rien compiler', async () => {
    const { problemes, chapitres } = await verifierDomaine('python', { dossierContenu, format: true });
    assert.match(problemes[0], /sommaire\.json n'est pas à jour/);
    assert.match(chapitres[0].exercices[0].problemes.join('\n'), /tests\.py manquant/);
  });

  it('refuse un domaine inconnu', async (t) => {
    t.mock.method(console, 'error', () => {});
    assert.equal(await principal(['cobol']), 1);
  });
});
