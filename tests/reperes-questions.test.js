import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { reperesQuestions } from '../js/maths/exercice.js';

describe('repères des questions d’un exercice', () => {
  it('garde les lettres par défaut', () => {
    assert.deepEqual(reperesQuestions([{ intitule: '$A \cup B$' }, { intitule: 'b) seul' }]), ['a)', 'b)']);
  });

  it('numérote quand chaque intitulé reprend déjà la lettre du sujet', () => {
    assert.deepEqual(reperesQuestions([{ intitule: 'a) Rédige' }, { intitule: 'a) Calcule' }, { intitule: 'b) Développe' }]), ['1.', '2.', '3.']);
  });
});
