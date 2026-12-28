import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { dollarsEquilibres, latexSain, validerChapitre, validerExercices, validerProgramme, validerQuiz } from '../js/reponses/validation.js';

const exercice = {
  id: 'derivee',
  titre: 'Une dérivée',
  difficulte: 1,
  enonce: 'Dérive $f(x) = x^2$.',
  questions: [{ intitule: "$f'(x)$", type: 'expression', reponse: '2x', acceptes: ['x + x'], refuses: ['x^2'], explication: 'On abaisse l’exposant : $(x^2)' + "'" + ' = 2x$.' }],
  indices: ['La dérivée de $x^n$ est $nx^{n-1}$.'],
  correction: "$f'(x) = 2x$.",
};

describe('validation du contenu', () => {
  it('accepte un programme bien formé et refuse les doublons', () => {
    const programme = { matieres: [{ id: 'info', titre: 'Info' }], chapitres: ['01-a', '02-b'] };
    assert.deepEqual(validerProgramme(programme), []);
    assert.equal(validerProgramme({ ...programme, chapitres: ['01-a', '01-a'] }).length, 1);
  });

  it('vérifie les matières d’un chapitre', () => {
    assert.deepEqual(validerChapitre({ titre: 'A', matieres: ['info'] }, ['info']), []);
    assert.equal(validerChapitre({ titre: 'A', matieres: ['autre'] }, ['info']).length, 1);
    assert.deepEqual(validerChapitre({ titre: 'A', matieres: ['info'], duree: 90 }, ['info']), []);
    assert.equal(validerChapitre({ titre: 'A', matieres: ['info'], duree: '1 h' }, ['info']).length, 1);
    assert.equal(validerChapitre({ titre: 'A', matieres: ['info'], duree: 0 }, ['info']).length, 1);
  });

  it('accepte un exercice correct', () => {
    assert.deepEqual(validerExercices([exercice]), []);
  });

  it('détecte une réponse de référence fausse et des exemples incohérents', () => {
    const casse = { ...exercice, questions: [{ type: 'expression', reponse: '2x', acceptes: ['3x'], refuses: ['2x'], explication: 'E' }] };
    assert.equal(validerExercices([casse]).length, 2);
  });

  it('exige une explication pour chaque question', () => {
    const sansExplication = { ...exercice, questions: [{ ...exercice.questions[0], explication: undefined }] };
    assert.match(validerExercices([sansExplication])[0], /explication/);
  });

  it('vérifie les textes à trous', () => {
    const trous = { ...exercice, questions: [{ type: 'trous', trous: 'Le tri fusion est en ___ et ___.', reponse: [['O(n log n)'], ['stable']], acceptes: [['o(nlogn)', 'Stable']], refuses: [['O(n)', 'stable']], explication: 'E' }] };
    assert.deepEqual(validerExercices([trous]), []);
    const casesEnTrop = { ...trous, questions: [{ ...trous.questions[0], reponse: [['O(n log n)']] }] };
    assert.match(validerExercices([casesEnTrop])[0], /par case \(2 cases\)/);
    const sansCase = { ...trous, questions: [{ ...trous.questions[0], trous: 'Rien à compléter', reponse: [] }] };
    assert.match(validerExercices([sansCase])[0], /au moins une case/);
    const caseVide = { ...trous, questions: [{ ...trous.questions[0], reponse: [['O(n log n)'], []] }] };
    assert.match(validerExercices([caseVide])[0], /chaque case/);
  });

  it('détecte les identifiants en double', () => {
    assert.match(validerExercices([exercice, exercice])[0], /double/);
  });

  it('détecte les formules cassées', () => {
    assert.equal(dollarsEquilibres('$x$ et $y'), false);
    assert.equal(latexSain('$\neq$'), false);
    assert.equal(latexSain('$\\neq$'), true);
    assert.equal(latexSain('$$\na\n$$'), true);
    assert.equal(latexSain('A $x$ b.\n- $y$ c'), true);
    assert.equal(latexSain('A $x\ny$'), false);
  });

  it('vérifie l’indice de la bonne réponse du quiz', () => {
    const quiz = [{ question: 'Q ?', choix: ['a', 'b'], reponse: 2, explication: 'E' }];
    assert.equal(validerQuiz(quiz).length, 1);
    assert.deepEqual(validerQuiz([{ ...quiz[0], reponse: 0 }]), []);
  });
});
