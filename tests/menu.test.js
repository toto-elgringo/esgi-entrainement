import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { dessinerProgressionGlobale } from '../js/menu.js';

const chapitre = {
  cle: 'rust/01-bases',
  domaine: 'rust',
  exercices: [{ id: 'a' }, { id: 'b' }],
};

describe('progression de l’entête', () => {
  it('sépare le mot « exercices » pour pouvoir le cacher sur téléphone', () => {
    const conteneur = { innerHTML: '' };
    dessinerProgressionGlobale(conteneur, [chapitre], { exercices: { 'rust/01-bases/a': { reussi: true } }, quiz: {} });
    assert.match(conteneur.innerHTML, /<span>1 \/ 2<span class="mot-exercices"> exercices<\/span><\/span>/);
  });

  it('reste vide sans chapitre', () => {
    const conteneur = { innerHTML: 'ancien' };
    dessinerProgressionGlobale(conteneur, [], { exercices: {}, quiz: {} });
    assert.equal(conteneur.innerHTML, '');
  });
});
