import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { etatQuiz, filtrerQuiz, libelleCreneau, messageFinQuizDuJour, nombreAFaire, texteEtat, titreQuiz } from '../js/quiz-du-jour.js';
import { ligneQuiz, texteChapitres } from '../js/vues/quiz-du-jour.js';

const resume = (id, nombreQuestions = 6) => ({ id, creeLe: '2026-11-28T07:01:00Z', moment: 'matin', groupe: 'Rust', chapitres: [], nombreQuestions, importe: false });

function progression({ quizDuJour = {}, partiesQuiz = {}, notesQuiz = {} } = {}) {
  return { exercices: {}, quiz: {}, quizDuJour, partiesQuiz, notesQuiz };
}

describe('état d’un quiz du jour', () => {
  it('est à faire sans note ni partie', () => {
    assert.deepEqual(etatQuiz(resume('2026-11-28-matin'), progression()), { etat: 'a-faire', note: null, repondues: 0, aNote: false });
  });

  it('est en cours dès qu’une partie a des réponses', () => {
    const p = progression({ partiesQuiz: { 'jour/2026-11-28-matin': { ordres: [], reponses: { 0: 1, 3: 2 } } } });
    assert.deepEqual(etatQuiz(resume('2026-11-28-matin'), p), { etat: 'en-cours', note: null, repondues: 2, aNote: false });
  });

  it('reste à faire avec une partie sans réponse', () => {
    const p = progression({ partiesQuiz: { 'jour/2026-11-28-matin': { ordres: [], reponses: {} } } });
    assert.equal(etatQuiz(resume('2026-11-28-matin'), p).etat, 'a-faire');
  });

  it('est fait dès qu’une note existe, même avec une partie en cours', () => {
    const p = progression({
      quizDuJour: { '2026-11-28-matin': { score: 5, total: 6 } },
      partiesQuiz: { 'jour/2026-11-28-matin': { ordres: [], reponses: { 0: 1 } } },
    });
    const etat = etatQuiz(resume('2026-11-28-matin'), p);
    assert.equal(etat.etat, 'fait');
    assert.deepEqual(etat.note, { score: 5, total: 6 });
  });

  it('signale une note perso', () => {
    const p = progression({ notesQuiz: { '2026-11-28-matin': 'Revoir Copy' } });
    assert.equal(etatQuiz(resume('2026-11-28-matin'), p).aNote, true);
    assert.equal(etatQuiz(resume('2026-11-27-soir'), p).aNote, false);
  });

  it('accepte une progression sans les nouvelles parties', () => {
    assert.equal(etatQuiz(resume('2026-11-28-matin'), { exercices: {}, quiz: {} }).etat, 'a-faire');
  });
});

describe('liste des quiz du jour', () => {
  const liste = [resume('2026-11-28-matin'), resume('2026-11-27-soir'), resume('2026-11-27-matin')];
  const p = progression({
    quizDuJour: { '2026-11-27-soir': { score: 5, total: 6 } },
    partiesQuiz: { 'jour/2026-11-28-matin': { ordres: [], reponses: { 0: 1 } } },
  });

  it('compte les quiz à faire ou en cours', () => {
    assert.equal(nombreAFaire(liste, p), 2);
    assert.equal(nombreAFaire([], p), 0);
  });

  it('filtre les quiz à faire seulement si demandé', () => {
    assert.deepEqual(filtrerQuiz(liste, p, true).map((quiz) => quiz.id), ['2026-11-28-matin', '2026-11-27-matin']);
    assert.equal(filtrerQuiz(liste, p, false).length, 3);
  });

  it('donne le texte de chaque état', () => {
    assert.equal(texteEtat({ etat: 'a-faire', note: null, repondues: 0 }, 6), 'À faire');
    assert.equal(texteEtat({ etat: 'en-cours', note: null, repondues: 2 }, 6), 'En cours (2/6)');
    assert.equal(texteEtat({ etat: 'fait', note: { score: 5, total: 6 }, repondues: 0 }, 6), '✓ 5/6');
  });
});

describe('libellés', () => {
  it('donne le jour et le moment à l’heure de Paris', () => {
    assert.equal(libelleCreneau({ creeLe: '2026-11-28T07:01:00Z', moment: 'matin' }), 'sam. 28 nov. · matin');
    assert.equal(libelleCreneau({ creeLe: '2026-11-27T23:30:00Z', moment: 'soir' }), 'sam. 28 nov. · soir');
  });

  it('ne plante pas sur une date invalide', () => {
    assert.equal(libelleCreneau({ creeLe: '', moment: 'soir' }), 'soir');
    assert.equal(libelleCreneau({ creeLe: 'abc', moment: 'matin' }), 'matin');
  });

  it('donne le titre d’un quiz', () => {
    assert.equal(titreQuiz({ creeLe: '2026-11-28T19:00:00Z', moment: 'soir' }), 'Quiz du sam. 28 nov. · soir');
  });
});

describe('message de fin', () => {
  it('ne parle pas de chapitre', () => {
    assert.equal(messageFinQuizDuJour(5, 5), 'Parfait !');
    for (const bonnes of [0, 2, 3, 4]) assert.ok(!messageFinQuizDuJour(bonnes, 5).includes('chapitre'));
    assert.equal(messageFinQuizDuJour(0, 5), 'Relis les cours, puis retente le quiz.');
  });
});

describe('lignes de la liste', () => {
  const p = progression({
    quizDuJour: { '2026-11-27-soir': { score: 5, total: 6 } },
    notesQuiz: { '2026-11-27-soir': 'À revoir' },
  });

  it('montre l’état, la note perso et le lien du quiz', () => {
    const html = ligneQuiz({ ...resume('2026-11-27-soir'), creeLe: '2026-11-27T19:00:00Z', moment: 'soir', chapitres: [{ cle: 'rust/04-ownership', titre: 'Ownership', parties: [] }] }, p);
    assert.match(html, /href="#\/quiz-du-jour\/2026-11-27-soir"/);
    assert.match(html, /ven\. 27 nov\. · soir/);
    assert.match(html, /✓ 5\/6/);
    assert.match(html, /📝/);
    assert.match(html, /Ownership/);
    assert.doesNotMatch(html, /Telegram/);
  });

  it('signale un quiz importé de Telegram et échappe le texte', () => {
    const html = ligneQuiz({ ...resume('2026-11-20-soir'), groupe: 'Anglais <b>', importe: true }, p);
    assert.match(html, /Telegram/);
    assert.match(html, /À faire/);
    assert.match(html, /Anglais &lt;b&gt;/);
    assert.doesNotMatch(html, /📝/);
  });

  it('résume les chapitres et les parties tirées', () => {
    const chapitres = [
      { cle: 'rust/04-ownership', titre: 'Ownership', parties: ['6. Copy et Clone', '7. Move'] },
      { cle: 'rust-avance/07-macros', titre: 'Macros', parties: [] },
    ];
    assert.equal(texteChapitres(chapitres), 'Ownership (6. Copy et Clone, 7. Move) · Macros');
  });
});
