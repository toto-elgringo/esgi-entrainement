import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { validerExercice, validerMetaChapitre, validerQuiz } from '../serveur/validation-code.js';

const exerciceValide = {
  titre: 'Le double',
  type: 'tests',
  difficulte: 1,
  indices: [],
  enonce: 'Écris double.',
  depart: 'fn main() {}',
  solution: 'fn main() {}',
  tests: 'mod tests {}',
  sortieAttendue: null,
};

describe('validation', () => {
  it('accepte un chapitre bien formé', () => {
    assert.deepEqual(validerMetaChapitre({ titre: 'Bases', source: 'cours' }), []);
  });

  it('refuse un chapitre sans titre ou avec une source inconnue', () => {
    assert.equal(validerMetaChapitre(null).length, 1);
    assert.equal(validerMetaChapitre({ titre: '', source: 'autre' }).length, 2);
  });

  it('accepte un sujet d’examen et refuse ses champs mal formés', () => {
    const sujet = { titre: 'Partiel', source: 'cours', duree: 120, matieres: ['examens-blancs'], examen: 'Partiel 1' };
    assert.deepEqual(validerMetaChapitre(sujet), []);
    assert.equal(validerMetaChapitre({ ...sujet, matieres: [] }).length, 1);
    assert.equal(validerMetaChapitre({ ...sujet, matieres: ['../x'] }).length, 1);
    assert.equal(validerMetaChapitre({ ...sujet, duree: 0 }).length, 1);
    assert.equal(validerMetaChapitre({ ...sujet, examen: ' ' }).length, 1);
  });

  it('vérifie l’indice de la bonne réponse du quiz', () => {
    const quiz = [{ question: 'Q ?', choix: ['a', 'b'], reponse: 2, explication: 'E' }];
    assert.match(validerQuiz(quiz)[0], /reponse/);
    assert.deepEqual(validerQuiz([{ ...quiz[0], reponse: 1 }]), []);
    assert.equal(validerQuiz({}).length, 1);
  });

  it('accepte un exercice bien formé', () => {
    assert.deepEqual(validerExercice(exerciceValide, 'rust'), []);
  });

  it('exige une fonction main et les tests', () => {
    const problemes = validerExercice({ ...exerciceValide, depart: 'fn autre() {}', tests: '' }, 'rust');
    assert.equal(problemes.length, 2);
  });

  it('exige sortie.txt pour un exercice de type sortie', () => {
    const problemes = validerExercice({ ...exerciceValide, type: 'sortie', tests: null }, 'rust');
    assert.deepEqual(problemes, ['sortie.txt manquant']);
  });
});
