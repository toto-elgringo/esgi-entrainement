import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { aideSaisie, reperesQuestions } from '../js/reponses/exercice.js';

describe('repères des questions d’un exercice', () => {
  it('garde les lettres par défaut', () => {
    assert.deepEqual(reperesQuestions([{ intitule: '$A \cup B$' }, { intitule: 'b) seul' }]), ['a)', 'b)']);
  });

  it('numérote quand chaque intitulé reprend déjà la lettre du sujet', () => {
    assert.deepEqual(reperesQuestions([{ intitule: 'a) Rédige' }, { intitule: 'a) Calcule' }, { intitule: 'b) Développe' }]), ['1.', '2.', '3.']);
  });
});

describe('aide de saisie d’une question', () => {
  it('parle de ln et de racines seulement là où il y a des formules', () => {
    assert.match(aideSaisie({ type: 'nombre' }), /ln\(2\)/);
    assert.equal(aideSaisie({ type: 'nombre' }, { formules: false }), 'Un nombre : 12, 2.5…');
  });
});
