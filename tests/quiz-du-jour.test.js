import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { creerDossierTemporaire, supprimerDossier } from './aide.js';
import { ID_QUIZ, chapitreExisteDans, creerDepotQuiz, creneauDe, verifierQuiz } from '../serveur/quiz-du-jour.js';

const chapitreExiste = (cle) => ['rust/04-ownership', 'maths/01-ensembles-et-logique'].includes(cle);

function question(surcharge = {}) {
  return {
    chapitre: 'rust/04-ownership',
    question: 'Que fait `clone` ?',
    choix: ['Copie en profondeur', 'Déplace', 'Emprunte', 'Libère'],
    reponse: 0,
    explication: 'clone fait une copie en profondeur de la valeur.',
    ...surcharge,
  };
}

function quiz(questions = [question(), question()]) {
  return {
    groupe: 'Rust',
    chapitres: [{ cle: 'rust/04-ownership', titre: 'Ownership' }],
    questions,
  };
}

function erreurs(questions, options = {}) {
  return verifierQuiz(quiz(questions), { chapitreExiste, ...options });
}

test('ID_QUIZ accepte les ids valides seulement', () => {
  assert.ok(ID_QUIZ.test('2026-11-28-matin'));
  assert.ok(ID_QUIZ.test('2026-11-28-soir-12'));
  assert.ok(!ID_QUIZ.test('../progression'));
  assert.ok(!ID_QUIZ.test('x'));
});

test('creneauDe donne le jour et le moment à Paris', () => {
  assert.deepEqual(creneauDe(new Date('2026-11-28T07:01:00Z')), { jour: '2026-11-28', moment: 'matin' });
  assert.deepEqual(creneauDe(new Date('2026-11-28T19:00:00Z')), { jour: '2026-11-28', moment: 'soir' });
  assert.deepEqual(creneauDe(new Date('2026-11-28T23:30:00Z')), { jour: '2026-11-29', moment: 'matin' });
});

test('verifierQuiz accepte un quiz valide', () => {
  assert.deepEqual(erreurs([question(), question()]), []);
});

test('verifierQuiz signale les erreurs de la question 2', () => {
  const cas = {
    'trois choix': question({ choix: ['a', 'b', 'c'], explication: 'a' }),
    'choix identiques': question({ choix: ['Copie en profondeur', ' Copie en profondeur ', 'x', 'y'] }),
    'reponse hors limites': question({ reponse: 4 }),
    'explication vide': question({ explication: '  ' }),
    'chapitre inconnu': question({ chapitre: 'rust/99-inconnu' }),
    'bon choix non cité': question({ explication: 'Rien à voir.' }),
  };
  for (const [nom, mauvaise] of Object.entries(cas)) {
    const liste = erreurs([question(), mauvaise]);
    assert.ok(liste.length > 0, nom);
    assert.ok(liste.every((e) => e.includes('question 2')), `${nom} : ${liste.join(' | ')}`);
  }
});

test('verifierQuiz signale groupe vide, chapitres vides et 11 questions', () => {
  const liste = verifierQuiz({ groupe: ' ', chapitres: [], questions: Array.from({ length: 11 }, () => question()) }, { chapitreExiste });
  assert.ok(liste.some((e) => e.includes('groupe')));
  assert.ok(liste.some((e) => e.includes('chapitres')));
  assert.ok(liste.some((e) => e.includes('questions')));
});

test('verifierQuiz refuse un quiz sans questions ou non objet', () => {
  assert.ok(verifierQuiz({ groupe: 'a', chapitres: [{ cle: 'a/b', titre: 't' }], questions: [] }, { chapitreExiste }).length > 0);
  assert.ok(verifierQuiz(null, { chapitreExiste }).length > 0);
});

test('verifierQuiz ancien accepte chapitre null et explication sans citation', () => {
  const ancienne = question({ chapitre: null, explication: 'Rien à voir.' });
  assert.deepEqual(erreurs([ancienne], { ancien: true }), []);
  assert.ok(erreurs([ancienne]).length > 0);
});

test('verifierQuiz ignore la mise en forme pour la citation', () => {
  const liste = erreurs([question({ choix: ['$x^2$', 'b', 'c', 'd'], reponse: 0, explication: 'La réponse est **X^2** ici.' })]);
  assert.deepEqual(liste, []);
});

test('verifierQuiz vérifie bonus', () => {
  assert.deepEqual(erreurs([question({ bonus: true })]), []);
  assert.ok(erreurs([question({ bonus: 'oui' })]).length > 0);
});

test('chapitreExisteDans vérifie le format et le dossier', async () => {
  const racine = await creerDossierTemporaire();
  try {
    await fs.mkdir(path.join(racine, 'rust', '04-ownership'), { recursive: true });
    const existe = chapitreExisteDans(racine);
    assert.equal(existe('rust/04-ownership'), true);
    assert.equal(existe('rust/99-inconnu'), false);
    assert.equal(existe('../rust/04-ownership'), false);
    assert.equal(existe('rust'), false);
    assert.equal(existe(null), false);
  } finally {
    await supprimerDossier(racine);
  }
});

async function avecDepot(fonction) {
  const dossier = await creerDossierTemporaire();
  try {
    await fonction(creerDepotQuiz(path.join(dossier, 'depot'), { chapitreExiste }), path.join(dossier, 'depot'));
  } finally {
    await supprimerDossier(dossier);
  }
}

const options = { chapitreExiste };

test('ajouter réserve des ids successifs sans écraser', async () => {
  await avecDepot(async (depot, dossier) => {
    const maintenant = new Date('2026-11-28T07:01:30Z');
    const premier = await depot.ajouter(quiz(), { maintenant });
    const second = await depot.ajouter(quiz(), { maintenant });
    assert.equal(premier.id, '2026-11-28-matin');
    assert.equal(second.id, '2026-11-28-matin-2');
    assert.equal(premier.format, 'esgi-quiz-du-jour');
    assert.equal(premier.version, 1);
    assert.equal(premier.moment, 'matin');
    assert.equal(premier.importe, false);
    assert.equal(premier.creeLe, maintenant.toISOString());
    assert.deepEqual((await fs.readdir(dossier)).sort(), ['2026-11-28-matin-2.json', '2026-11-28-matin.json']);
    assert.deepEqual(await depot.lire('2026-11-28-matin'), premier);
  });
});

test('ajouter en parallèle donne des ids distincts', async () => {
  await avecDepot(async (depot, dossier) => {
    const maintenant = new Date('2026-11-28T07:01:30Z');
    const resultats = await Promise.all([1, 2, 3, 4].map(() => depot.ajouter(quiz(), { maintenant })));
    assert.equal(new Set(resultats.map((r) => r.id)).size, 4);
    assert.equal((await fs.readdir(dossier)).length, 4);
  });
});

test('ajouter vérifie le quiz avec chapitreExiste du dépôt', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    const depot = creerDepotQuiz(path.join(dossier, 'depot'), { chapitreExiste });
    await assert.rejects(depot.ajouter(quiz([question({ chapitre: 'rust/99-inconnu' })])), (erreur) => erreur.erreurs.length === 1);
  } finally {
    await supprimerDossier(dossier);
  }
});

test('ajouter rejette un quiz invalide sans rien écrire', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    const depot = creerDepotQuiz(path.join(dossier, 'depot'), options);
    const invalide = quiz([question(), question({ reponse: 4 })]);
    await assert.rejects(depot.ajouter(invalide), (erreur) => {
      assert.ok(erreur instanceof Error);
      assert.ok(erreur.message.includes('question 2'));
      assert.ok(Array.isArray(erreur.erreurs) && erreur.erreurs.length === 1);
      return true;
    });
    const fichiers = await fs.readdir(path.join(dossier, 'depot')).catch(() => []);
    assert.deepEqual(fichiers, []);
  } finally {
    await supprimerDossier(dossier);
  }
});

test('lister ignore les fichiers invalides et trie du plus récent au plus ancien', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    const depot = creerDepotQuiz(path.join(dossier, 'depot'), options);
    await depot.ajouter(quiz(), { maintenant: new Date('2026-11-27T07:00:00Z') });
    await depot.ajouter(quiz(), { maintenant: new Date('2026-11-28T19:00:00Z') });
    const base = path.join(dossier, 'depot');
    await fs.writeFile(path.join(base, 'cassé.json'), '{');
    await fs.writeFile(path.join(base, '2026-11-27-soir.json'), JSON.stringify({ id: '2026-11-27-soir' }));
    await fs.writeFile(path.join(base, '2026-11-26-soir.json'), '');
    await fs.writeFile(path.join(base, '.2026-11-26-matin.json.abc.tmp'), '{}');
    const sansDate = { ...quiz(), id: '2026-11-25-soir', moment: 'soir' };
    await fs.writeFile(path.join(base, '2026-11-25-soir.json'), JSON.stringify(sansDate));
    const chapitresTexte = { ...quiz(), id: '2026-11-24-soir', moment: 'soir', creeLe: '2026-11-24T19:00:00Z', chapitres: 'x' };
    await fs.writeFile(path.join(base, '2026-11-24-soir.json'), JSON.stringify(chapitresTexte));
    assert.equal(await depot.lire('2026-11-25-soir'), null);
    assert.equal(await depot.lire('2026-11-24-soir'), null);
    const liste = await depot.lister();
    assert.deepEqual(liste.map((r) => r.id), ['2026-11-28-soir', '2026-11-27-matin']);
    assert.deepEqual(Object.keys(liste[0]).sort(), ['chapitres', 'creeLe', 'groupe', 'id', 'importe', 'moment', 'nombreQuestions']);
    assert.equal(liste[0].nombreQuestions, 2);
  } finally {
    await supprimerDossier(dossier);
  }
});

test('lister renvoie une liste vide sans dossier', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    assert.deepEqual(await creerDepotQuiz(path.join(dossier, 'absent')).lister(), []);
  } finally {
    await supprimerDossier(dossier);
  }
});

test('lire refuse les ids invalides et renvoie null si absent ou invalide', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    const depot = creerDepotQuiz(path.join(dossier, 'depot'), options);
    await fs.writeFile(path.join(dossier, 'progression.json'), '{"questions":[]}');
    assert.equal(await depot.lire('../progression'), null);
    assert.equal(await depot.lire('x'), null);
    assert.equal(await depot.lire('2026-11-28-matin'), null);
    await fs.mkdir(path.join(dossier, 'depot'));
    await fs.writeFile(path.join(dossier, 'depot', '2026-11-28-matin.json'), '{');
    assert.equal(await depot.lire('2026-11-28-matin'), null);
  } finally {
    await supprimerDossier(dossier);
  }
});

test('importer garde creeLe et moment et marque importe', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    const depot = creerDepotQuiz(path.join(dossier, 'depot'), options);
    const ancien = { ...quiz([question({ chapitre: null, explication: 'Court.' })]), creeLe: '2026-11-20T20:00:00.000Z', moment: 'soir' };
    const stocke = await depot.importer(ancien);
    assert.equal(stocke.id, '2026-11-20-soir');
    assert.equal(stocke.importe, true);
    assert.equal(stocke.creeLe, '2026-11-20T20:00:00.000Z');
    assert.equal(stocke.moment, 'soir');
    const second = await depot.importer(ancien);
    assert.equal(second.id, '2026-11-20-soir-2');
    await assert.rejects(depot.importer({ ...ancien, creeLe: 'pas une date' }));
    await assert.rejects(depot.importer({ ...ancien, moment: 'nuit' }));
  } finally {
    await supprimerDossier(dossier);
  }
});

test('importer stocke creeLe en UTC et le tri reste chronologique', async () => {
  const dossier = await creerDossierTemporaire();
  try {
    const depot = creerDepotQuiz(path.join(dossier, 'depot'), options);
    const decale = await depot.importer({ ...quiz(), creeLe: '2026-11-25T08:00:12+01:00', moment: 'matin' });
    assert.equal(decale.creeLe, '2026-11-25T07:00:12.000Z');
    await depot.importer({ ...quiz(), creeLe: '2026-11-25T07:30:00.000Z', moment: 'soir' });
    const liste = await depot.lister();
    assert.deepEqual(liste.map((r) => r.id), ['2026-11-25-soir', '2026-11-25-matin']);
  } finally {
    await supprimerDossier(dossier);
  }
});

test('l’explication peut citer le choix malgré la ponctuation et les apostrophes', () => {
  const ponctuation = question({ choix: ['Elle est copiée.', 'Déplace', 'Emprunte', 'Libère'], explication: 'Au final, elle est copiée, car le type est Copy.' });
  assert.deepEqual(erreurs([ponctuation]), []);
  const apostrophe = question({ choix: ['l’ownership', 'Déplace', 'Emprunte', 'Libère'], explication: "C’est bien l'ownership qui change." });
  assert.deepEqual(erreurs([apostrophe]), []);
});

test('les balises HTML dangereuses sont refusées sauf pour un ancien quiz', () => {
  const champs = [
    { question: 'Que fait <script>x</script> ?' },
    { choix: ['Copie en profondeur', '<IFRAME src=x>', 'Emprunte', 'Libère'] },
    { explication: 'clone fait une copie en profondeur. <style>a{}</style>' },
  ];
  for (const surcharge of champs) {
    assert.deepEqual(erreurs([question(surcharge)]), ['question 1 : balise HTML interdite']);
    assert.deepEqual(erreurs([question(surcharge)], { ancien: true }), []);
  }
});

test('les génériques Rust restent autorisés', () => {
  const generique = question({ question: 'Que vaut `Vec<char>`, Box<Object> ou Vec<Link> ?', explication: 'clone fait une copie en profondeur de Vec<char>.' });
  assert.deepEqual(erreurs([generique]), []);
});
