import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { suivreSortieClavier, SURBRILLANCE_OCCURRENCES } from '../js/code/editeur.js';

describe('surbrillance des occurrences', () => {
  it('surligne toute sélection, même d’un seul caractère ou de plusieurs mots', () => {
    assert.equal(SURBRILLANCE_OCCURRENCES.minChars, 1);
    assert.notEqual(SURBRILLANCE_OCCURRENCES.wordsOnly, true);
  });

  it('ne surligne rien quand il n’y a pas de sélection', () => {
    assert.equal(SURBRILLANCE_OCCURRENCES.showToken, false);
  });
});

describe('sortie de l’éditeur au clavier', () => {
  it('laisse passer Tab après Échap, jusqu’à la touche suivante', () => {
    const changements = [];
    const sortie = suivreSortieClavier((demandee) => changements.push(demandee));
    sortie.touche({ key: 'a' });
    assert.equal(sortie.demandee(), false);
    sortie.touche({ key: 'Escape' });
    sortie.touche({ key: 'Shift' });
    sortie.touche({ key: 'Tab' });
    assert.equal(sortie.demandee(), true);
    sortie.touche({ key: 'a' });
    assert.equal(sortie.demandee(), false);
    sortie.touche({ key: 'Escape' });
    sortie.oublier();
    assert.deepEqual(changements, [true, false, true, false]);
  });
});
