import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, afterEach, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { creerProgression } from '../serveur/progression.js';
import { creerServeur } from '../serveur/serveur.js';
import { creerDossierTemporaire, supprimerDossier } from './aide.js';
import { lancerNavigateur, navigateurTrouve } from './aide-navigateur.js';

const PROJET = fileURLToPath(new URL('..', import.meta.url));
const PUBLICS = ['index.html', 'favicon.svg', 'favicon.ico', 'css', 'js', 'vendor'];
const IMAGE_WEBP = 'UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';

const PARAGRAPHES = Array.from({ length: 60 }, (_, i) => `Paragraphe ${i + 1} du cours.`).join('\n\n');

const CONTENU = {
  'maths/programme.json': { matieres: [{ id: 'informatique', titre: 'Maths info' }, { id: 'examens-blancs', titre: 'Examens blancs' }], chapitres: ['01-suites', '02-sujet'] },
  'maths/01-suites/chapitre.json': { titre: 'Suites', matieres: ['informatique', 'examens-blancs'], duree: 30 },
  'maths/01-suites/cours.md': `# Suites\n\n![Un schéma](images/schema.webp "Schéma du prof")\n\n\`\`\`python\nprint(1)\n\`\`\`\n\n${PARAGRAPHES}`,
  'maths/01-suites/fiche.md': '# Fiche suites\n\nÀ savoir.',
  'maths/01-suites/quiz.json': [
    { question: 'Un plus un ?', choix: ['deux', 'trois'], reponse: 0, explication: 'Voir le cours.' },
    { question: 'Deux plus deux ?', choix: ['cinq', 'quatre'], reponse: 1, explication: 'Voir le cours.' },
  ],
  'maths/01-suites/exercices.json': [
    { id: 'e1', titre: 'Calcul', difficulte: 2, enonce: 'Calcule.', questions: [{ type: 'nombre', intitule: '2 + 2', reponse: 4, explication: 'Addition.' }], correction: 'Quatre.', indices: ['Compte.'] },
    { id: 'e2', titre: 'Trous', difficulte: 1, enonce: 'Complète.', questions: [{ type: 'trous', trous: '```python\nx = ___\n___(x)\n```', reponse: [['1'], ['print']], explication: 'Code.' }], correction: 'x = 1' },
  ],
  'maths/02-sujet/chapitre.json': { titre: 'Sujet', matieres: ['informatique'] },
  'maths/02-sujet/cours.md': '# Sujet\n\n```anim\nexp-ln\n```\n\n```anim\ntri\nalgo: bulles\n```\n',
  'maths/02-sujet/exercices.json': [],
  'python/01-bases/chapitre.json': { titre: 'Bases', source: 'cours' },
  'python/01-bases/cours.md': '# Bases',
  'python/01-bases/exercices/01-double/exercice.json': { titre: 'Le double', difficulte: 1, type: 'tests', indices: ['Multiplie.'] },
  'python/01-bases/exercices/01-double/enonce.md': 'Écris double.',
  'python/01-bases/exercices/01-double/depart.py': 'def double(x):\n    pass\n',
  'python/01-bases/exercices/01-double/solution.py': 'def double(x):\n    return x * 2\n',
  'python/01-bases/exercices/01-double/tests.py': 'def test_a():\n    assert double(2) == 4\n',
  'python/01-bases/exercices/02-triple/exercice.json': { titre: 'Le triple', difficulte: 1, type: 'tests', indices: [] },
  'python/01-bases/exercices/02-triple/enonce.md': 'Écris triple.',
  'python/01-bases/exercices/02-triple/depart.py': 'def triple(x):\n    pass\n',
};

async function preparerSite() {
  const racine = await creerDossierTemporaire();
  for (const nom of PUBLICS) await fs.cp(path.join(PROJET, nom), path.join(racine, nom), { recursive: true });
  for (const [chemin, contenu] of Object.entries(CONTENU)) {
    const fichier = path.join(racine, 'contenu', chemin);
    await fs.mkdir(path.dirname(fichier), { recursive: true });
    await fs.writeFile(fichier, typeof contenu === 'string' ? contenu : JSON.stringify(contenu));
  }
  await fs.mkdir(path.join(racine, 'contenu', 'maths', '01-suites', 'images'), { recursive: true });
  await fs.writeFile(path.join(racine, 'contenu', 'maths', '01-suites', 'images', 'schema.webp'), Buffer.from(IMAGE_WEBP, 'base64'));
  return racine;
}

const raison = navigateurTrouve ? (typeof WebSocket === 'function' ? false : 'Node 22 ou plus nécessaire') : 'Chrome introuvable';

describe('parcours dans un vrai navigateur', { skip: raison, timeout: 180_000 }, () => {
  let racine;
  let serveur;
  let adresse;
  let navigateur;
  let page;
  let progression;

  before(async () => {
    racine = await preparerSite();
    progression = creerProgression(path.join(racine, 'donnees', 'progression.json'));
    serveur = creerServeur({ racine, dossierContenu: path.join(racine, 'contenu'), progression });
    await new Promise((resoudre) => serveur.listen(0, '127.0.0.1', resoudre));
    adresse = `http://127.0.0.1:${serveur.address().port}`;
    navigateur = await lancerNavigateur(adresse);
  });

  after(async () => {
    await navigateur?.fermer();
    serveur?.closeAllConnections();
    await new Promise((resoudre) => serveur.close(resoudre));
    await supprimerDossier(racine);
  });

  async function nouvelle(chemin) {
    page = await navigateur.nouvellePage();
    await page.ouvrir(chemin);
    return page;
  }

  afterEach(async () => {
    const erreurs = page?.erreurs ?? [];
    await page?.fermer();
    page = null;
    assert.deepEqual(erreurs, []);
  });

  it('choisit une matière, ouvre un cours puis revient en arrière', async () => {
    await nouvelle();
    assert.equal(await page.texte('h1'), 'ESGI Entraînement');
    await page.cliquer('a[href="#/matiere/informatique"]');
    await page.attendre('document.querySelector("#contenu h1").textContent === "Maths info"');
    assert.equal(await page.lire('document.activeElement.tagName'), 'H1');
    await page.aller('#/cours/maths/01-suites');
    assert.equal(await page.texte('article h1'), 'Suites');
    await page.voir('article code.hljs');
    assert.equal(await page.lire('document.querySelector("article img").getAttribute("height")'), '1');
    await page.lire('history.back()');
    await page.attendre('document.querySelector("#contenu h1")?.textContent === "Maths info"');
    await page.lire('history.back()');
    await page.attendre('document.querySelector("#contenu h1")?.textContent === "ESGI Entraînement"');
  });

  it('ne charge ni les énoncés, ni les vues, ni la coloration sur l’accueil', async () => {
    await nouvelle();
    const lus = page.requetes.join('\n');
    assert.doesNotMatch(lus, /exercices\.json|highlight|katex|codemirror|js\/code\/exercice|js\/quiz-moteur/);
  });

  it('ouvre directement le lien d’une matière et garde la matière au rechargement', async () => {
    await nouvelle('#/matiere/python');
    assert.equal(await page.texte('#contenu h1'), 'Scripting Python');
    await page.ouvrir('');
    await page.attendre('location.hash === "#/matiere/python"');
    await page.aller('#/matiere/inconnue');
    assert.match(await page.texte('#contenu .alerte'), /Matière introuvable/);
  });

  it('agrandit une image et la ferme avec Échap ou en changeant de page', async () => {
    await nouvelle('#/cours/maths/01-suites');
    await page.cliquer('.capture-cadre');
    assert.equal(await page.lire('document.querySelector("dialog.capture-agrandie").open'), true);
    await page.touche('Escape');
    await page.attendre('!document.querySelector("dialog")');
    await page.cliquer('.capture-cadre');
    await page.aller('#/quiz/maths/01-suites');
    assert.equal(await page.lire('document.querySelectorAll("dialog").length'), 0);
  });

  it('termine un quiz, garde le score et repart de zéro avec le titre en focus', async () => {
    await nouvelle('#/quiz/maths/01-suites');
    await page.cliquer('.question[data-index="0"] [data-choix="0"]');
    assert.match(await page.texte('.question[data-index="0"] .explication'), /Bonne réponse/);
    await page.cliquer('.question[data-index="1"] [data-choix="0"]');
    assert.match(await page.texte('.score-quiz'), /1 \/ 2/);
    assert.match(await page.texte('#menu a[href="#/quiz/maths/01-suites"]'), /1\/2/);
    await page.cliquer('.score-quiz [data-recommencer]');
    assert.equal(await page.lire('document.activeElement.tagName'), 'H1');
    assert.equal(await page.lire('document.querySelectorAll(".explication:not([hidden])").length'), 0);
  });

  it('corrige un exercice à réponses et coche le menu', async () => {
    await nouvelle('#/exercice/maths/01-suites/e1');
    await page.lire('document.querySelector("[data-saisie]").focus()');
    await page.ecrire('5');
    await page.touche('Enter');
    await page.attendre('document.querySelector(".question-maths").dataset.etat === "faux"');
    assert.match(await page.texte('[data-resultat]'), /0 \/ 1 bonne réponse/);
    await page.lire('document.querySelector("[data-saisie]").value = ""; document.querySelector("[data-saisie]").focus()');
    await page.ecrire('4');
    await page.touche('Enter');
    await page.attendre('!document.querySelector("#contenu [data-badge]").hidden');
    assert.match(await page.texte('#menu a[href="#/exercice/maths/01-suites/e1"]'), /réussi/);
  });

  it('garde les cases d’un texte à trous dans le code coloré', async () => {
    await nouvelle('#/exercice/maths/01-suites/e2');
    assert.equal(await page.lire('document.querySelectorAll("[data-trous] input").length'), 2);
    for (const [position, valeur] of [[0, '1'], [1, 'print']]) {
      await page.lire(`document.querySelector('[data-case="${position}"]').focus()`);
      await page.ecrire(valeur);
    }
    await page.cliquer('button[type="submit"]');
    await page.attendre('!document.querySelector("#contenu [data-badge]").hidden');
  });

  it('écrit du code, l’enregistre et sort de l’éditeur au clavier', async () => {
    await nouvelle('#/exercice/python/01-bases/01-double');
    await page.voir('.CodeMirror');
    await page.lire('document.querySelector(".CodeMirror").CodeMirror.focus()');
    const libelle = await page.lire('document.activeElement.getAttribute("aria-label")');
    assert.match(libelle, /Ton code/);
    await page.touche('Tab');
    assert.match(await page.lire('document.querySelector(".CodeMirror").CodeMirror.getValue()'), /^ {4}def/);
    await page.attendre('document.querySelector("[data-etat]").textContent === "Enregistré"');
    await page.touche('Escape');
    await page.touche('Tab');
    assert.equal(await page.lire('Boolean(document.activeElement.closest(".CodeMirror"))'), false);
    assert.match(await page.lire('document.querySelector(".CodeMirror").CodeMirror.getValue()'), /^ {4}def/);
  });

  it('n’affiche pas « Réussi » sur l’exercice ouvert pendant une vérification', async () => {
    await nouvelle('#/exercice/python/01-bases/01-double');
    await page.lire(`
      window.vraiFetch = window.fetch;
      window.fetch = (chemin, options) => String(chemin).includes('/verifier')
        ? new Promise((resoudre) => { window.repondre = () => resoudre(new Response(JSON.stringify({ statut: 'reussi', sortie: '' }))); })
        : window.vraiFetch(chemin, options);
    `);
    await page.attendre('!document.querySelector("[data-action=verifier]").disabled');
    await page.cliquer('[data-action="verifier"]');
    await page.attendre('window.repondre');
    await page.aller('#/exercice/python/01-bases/02-triple');
    await page.attendre('document.querySelector("#contenu h1").textContent === "Le triple"');
    await page.lire('window.repondre()');
    await page.attendre('document.querySelector(\'#menu a[href="#/exercice/python/01-bases/01-double"]\').classList.contains("reussi")');
    assert.equal(await page.lire('document.querySelector("#contenu [data-badge]").hidden'), true);
  });

  it('garde la place dans le cours quand la progression change sur un autre appareil', async () => {
    await nouvelle('#/cours/maths/01-suites');
    await page.lire('document.querySelector("#contenu").scrollTop = 600; document.querySelector("article").dataset.temoin = "oui"');
    await page.attendre('localStorage.getItem("esgi-entrainement-synchronise") === "1"');
    await progression.appliquer([{ partie: 'exercices', cle: 'maths/01-suites/e2', valeur: { essais: 3, reussi: true }, faitLe: Date.now() }]);
    await page.lire('document.dispatchEvent(new Event("visibilitychange"))');
    await page.attendre('document.querySelector(\'#menu a[href="#/exercice/maths/01-suites/e2"]\').classList.contains("reussi")');
    assert.equal(await page.lire('document.querySelector("article").dataset.temoin'), 'oui');
    assert.equal(await page.lire('document.querySelector("#contenu").scrollTop'), 600);
  });

  it('déplace un point d’animation avec les flèches et nomme chaque dessin', async () => {
    await nouvelle('#/cours/maths/02-sujet');
    await page.voir('[data-anim="exp-ln"] [role="button"]');
    const place = () => page.lire('Number(document.querySelector(\'[data-anim="exp-ln"] [role="button"]\').getAttribute("cx"))');
    const avant = await place();
    await page.lire('document.querySelector(\'[data-anim="exp-ln"] [role="button"]\').focus()');
    for (let i = 0; i < 4; i += 1) await page.touche('ArrowLeft');
    assert.ok(await place() < avant);
    await page.lire('document.querySelector(\'[data-anim="tri"]\').scrollIntoView()');
    await page.voir('[data-anim="tri"] svg');
    assert.equal(await page.lire('document.getElementById(document.querySelector(\'[data-anim="tri"] svg\').getAttribute("aria-labelledby")).textContent'), 'Le tri, case par case');
  });

  it('dit que la progression est aussi sur le serveur', async () => {
    await nouvelle();
    await page.attendre('/sur le serveur/.test(document.querySelector("[data-texte=enregistrement]").textContent)');
  });

  it('propose de réessayer après une panne, et y arrive', async () => {
    await nouvelle('#/matiere/informatique');
    await page.lire('window.vraiFetch = window.fetch; window.fetch = () => Promise.reject(new TypeError("Failed to fetch"))');
    await page.aller('#/cours/maths/02-sujet');
    assert.match(await page.texte('#contenu .alerte'), /Le serveur local ne répond pas/);
    await page.lire('window.fetch = window.vraiFetch');
    await page.cliquer('[data-reessayer]');
    await page.attendre('document.querySelector("article h1")?.textContent === "Sujet"');
  });

  it('change de thème et le garde', async () => {
    await nouvelle();
    await page.cliquer('#bouton-theme');
    assert.equal(await page.lire('document.documentElement.dataset.theme'), 'clair');
    await page.ouvrir('?encore');
    assert.equal(await page.lire('document.documentElement.dataset.theme'), 'clair');
  });

  it('va au contenu depuis le premier lien et règle la largeur des fiches au clavier', async () => {
    await nouvelle('#/cours/maths/01-suites');
    await page.lire('document.activeElement.blur()');
    await page.touche('Tab');
    assert.equal(await page.lire('document.activeElement.id'), 'lien-contenu');
    await page.touche('Enter');
    assert.equal(await page.lire('document.activeElement.tagName'), 'H1');
    assert.equal(await page.lire('location.hash'), '#/cours/maths/01-suites');
    await page.cliquer('#bouton-fiches');
    await page.voir('[data-fiche-corps] h1');
    const largeur = () => page.lire('Number(document.querySelector("[data-poignee-fiches]").getAttribute("aria-valuenow"))');
    const avant = await largeur();
    await page.lire('document.querySelector("[data-poignee-fiches]").focus()');
    await page.touche('ArrowLeft');
    assert.equal(await largeur(), avant + 20);
  });

  it('bloque la page derrière le menu sur téléphone et garde « Pause » dans l’entête', async () => {
    await nouvelle('#/matiere/examens-blancs');
    await page.taille(390, 800);
    await page.aller('#/cours/maths/01-suites');
    await page.cliquer('#chrono [data-action-chrono="demarrer"]');
    const visible = (action) => page.lire(`getComputedStyle(document.querySelector('#chrono [data-action-chrono="${action}"]')).display !== 'none'`);
    assert.equal(await visible('pause'), true);
    assert.equal(await visible('terminer'), false);
    await page.cliquer('#bouton-menu');
    assert.equal(await page.lire('document.querySelector("#contenu").inert'), true);
    assert.equal(await page.lire('Boolean(document.activeElement.closest("#menu-lateral"))'), true);
    await page.touche('Escape');
    assert.equal(await page.lire('document.querySelector("#contenu").inert'), false);
    assert.equal(await page.lire('document.activeElement.id'), 'bouton-menu');
  });
});
