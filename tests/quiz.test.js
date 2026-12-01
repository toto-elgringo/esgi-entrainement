import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { readFileSync } from 'node:fs';
import { assemblerQuestion, htmlQuestion, positionCentree } from '../js/quiz-moteur.js';
import { compterBonnes, estTerminee, nouvellePartie, partieValide, peutReinitialiser, questionsDeLaPartie, questionsRatees, texteCompteur } from '../js/vues/quiz.js';

const questions = [
  { choix: ['a', 'b', 'c'], reponse: 2 },
  { choix: ['vrai', 'faux'], reponse: 0 },
];

describe('partie de quiz', () => {
  it('mélange les choix de chaque question sans en perdre', () => {
    const partie = nouvellePartie(questions);
    assert.deepEqual(partie.reponses, {});
    assert.deepEqual([...partie.ordres[0]].sort(), [0, 1, 2]);
    assert.deepEqual([...partie.ordres[1]].sort(), [0, 1]);
  });

  it('peut garder l’ordre d’origine des choix', () => {
    assert.deepEqual(nouvellePartie(questions, null, { melanger: false }).ordres, [[0, 1, 2], [0, 1]]);
  });

  it('refuse une partie qui ne correspond plus aux questions', () => {
    assert.equal(partieValide(nouvellePartie(questions), questions), true);
    assert.equal(partieValide(null, questions), false);
    assert.equal(partieValide({ ordres: [[0, 1, 2]], reponses: {} }, questions), false);
    assert.equal(partieValide({ ordres: [[0, 1], [0, 1]], reponses: {} }, questions), false);
  });

  it('compte les bonnes réponses et sait quand tout est répondu', () => {
    const partie = { ordres: [[0, 1, 2], [1, 0]], reponses: { 0: 2 } };
    assert.equal(compterBonnes(partie, questions), 1);
    assert.equal(estTerminee(partie, questions), false);
    partie.reponses[1] = 1;
    assert.equal(compterBonnes(partie, questions), 1);
    assert.equal(estTerminee(partie, questions), true);
  });

  it('ne considère jamais un quiz vide comme terminé', () => {
    assert.equal(estTerminee({ ordres: [], reponses: {} }, []), false);
  });
});

describe('compteur et questions ratées', () => {
  const quatre = [
    { choix: ['a', 'b'], reponse: 0 },
    { choix: ['a', 'b'], reponse: 1 },
    { choix: ['a', 'b'], reponse: 0 },
    { choix: ['a', 'b'], reponse: 1 },
  ];

  it('affiche la question en cours et le nombre de bonnes réponses', () => {
    const partie = { ordres: quatre.map(() => [0, 1]), reponses: {} };
    assert.equal(texteCompteur(partie, quatre), 'Question 1 / 4 · 0 bonne');
    partie.reponses = { 0: 0, 1: 0, 2: 0 };
    assert.equal(texteCompteur(partie, quatre), 'Question 4 / 4 · 2 bonnes');
  });

  it('repère les questions ratées', () => {
    const partie = { ordres: quatre.map(() => [0, 1]), reponses: { 0: 0, 1: 0, 2: 0, 3: 0 } };
    assert.deepEqual(questionsRatees(partie, quatre), [1, 3]);
  });

  it('refait seulement les questions ratées, en gardant le format des parties', () => {
    const partie = nouvellePartie(quatre, [1, 3]);
    assert.deepEqual(partie.selection, [1, 3]);
    assert.equal(partieValide(partie, quatre), true);
    assert.deepEqual(questionsDeLaPartie(partie, quatre), [1, 3]);
    assert.equal(texteCompteur(partie, quatre), 'Question 1 / 2 · 0 bonne');
    partie.reponses = { 1: 1 };
    assert.equal(estTerminee(partie, quatre), false);
    partie.reponses[3] = 1;
    assert.equal(estTerminee(partie, quatre), true);
    assert.equal(compterBonnes(partie, quatre), 2);
    assert.deepEqual(questionsRatees(partie, quatre), []);
  });

  it('reprend une ancienne partie sans sélection et refuse une sélection invalide', () => {
    assert.deepEqual(questionsDeLaPartie({ ordres: [], reponses: {} }, quatre), [0, 1, 2, 3]);
    const partie = nouvellePartie(quatre);
    assert.equal(partieValide({ ...partie, selection: [7] }, quatre), false);
    assert.equal(partieValide({ ...partie, selection: [] }, quatre), false);
  });

  it('propose de réinitialiser dès qu’une réponse est donnée ou en revue des ratées', () => {
    const partie = nouvellePartie(questions);
    assert.equal(peutReinitialiser(partie), false);
    partie.reponses[0] = 1;
    assert.equal(peutReinitialiser(partie), true);
    assert.equal(peutReinitialiser(nouvellePartie(questions, [0])), true);
    assert.equal(peutReinitialiser(null), false);
  });
});

describe('affichage de la question', () => {
  it("garde une question d'une ligne dans un paragraphe", () => {
    globalThis.window ??= {};
    const html = htmlQuestion('Que vaut x ?', '<span class="numero">1.</span>');
    assert.equal(html, '<p class="question-texte"><span class="numero">1.</span><span>Que vaut x ?</span></p>');
  });

  it("place le code d'une question sur plusieurs lignes dans un bloc, après la phrase", () => {
    const html = assemblerQuestion("<p>Qu'affiche ce code ?</p><pre><code>let x = 1;\n</code></pre>", '<span class="numero">2.</span>', ' lang="en"');
    assert.equal(html, "<div class=\"question-texte markdown\" lang=\"en\"><p><span class=\"numero\">2.</span>Qu'affiche ce code ?</p><pre><code>let x = 1;\n</code></pre></div>");
  });

  it("met l'en-tête sur sa propre ligne quand la question commence par du code", () => {
    const html = assemblerQuestion('<pre><code>x\n</code></pre>', '<span class="numero">3.</span>');
    assert.equal(html, '<div class="question-texte markdown"><p><span class="numero">3.</span></p><pre><code>x\n</code></pre></div>');
  });
});

describe('défilement vers le score', () => {
  it('centre le score dans la zone de contenu', () => {
    assert.equal(positionCentree({ hautElement: 900, hautZone: 60, defilement: 400, hauteurZone: 600, hauteurElement: 200 }), 1040);
  });

  it('ne descend jamais sous zéro', () => {
    assert.equal(positionCentree({ hautElement: 80, hautZone: 60, defilement: 0, hauteurZone: 600, hauteurElement: 100 }), 0);
  });

  it('ne fait jamais défiler la page entière', () => {
    const source = readFileSync(new URL('../js/quiz-moteur.js', import.meta.url), 'utf8');
    assert.doesNotMatch(source, /scrollIntoView/);
  });
});
