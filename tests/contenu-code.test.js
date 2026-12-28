import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { idValide } from '../js/commun.js';
import * as contenu from '../serveur/contenu-code.js';
import { CODE_DEPART, creerContenuExemple, creerDossierTemporaire, supprimerDossier } from './aide.js';

describe('contenu des exercices de code', () => {
  let racine;
  let dossierContenu;

  before(async () => {
    racine = await creerDossierTemporaire();
    dossierContenu = (await creerContenuExemple(racine)).rust;
  });

  after(() => supprimerDossier(racine));

  it('accepte seulement les identifiants en minuscules, chiffres et tirets', () => {
    assert.equal(idValide('02-premiers-pas'), true);
    assert.equal(idValide('../secret'), false);
    assert.equal(idValide('Dossier_Invalide'), false);
    assert.equal(idValide(undefined), false);
  });

  it('construit le sommaire dans l’ordre en ignorant les dossiers invalides', async () => {
    const { chapitres } = await contenu.construireSommaire(dossierContenu);
    assert.deepEqual(chapitres.map((chapitre) => chapitre.id), ['01-bases', '02-vide']);
    assert.equal(chapitres[0].source, 'cours');
    assert.equal(chapitres[0].quiz.length, 1);
    assert.deepEqual(chapitres[0].exercices[0], {
      id: '01-double',
      titre: 'Le double',
      difficulte: 1,
      type: 'tests',
      indices: ['Multiplie par 2'],
    });
    assert.deepEqual(chapitres[1].exercices, []);
  });

  it('lit un exercice complet', async () => {
    const exercice = await contenu.lireExercice(dossierContenu, 'rust', '01-bases', '01-double');
    assert.equal(exercice.type, 'tests');
    assert.equal(exercice.depart, CODE_DEPART);
    assert.match(exercice.tests, /mod tests/);
    assert.equal(exercice.sortieAttendue, null);
  });

  it('lit la sortie attendue d’un exercice de type sortie', async () => {
    const exercice = await contenu.lireExercice(dossierContenu, 'rust', '01-bases', '02-bonjour');
    assert.equal(exercice.sortieAttendue, 'Bonjour\n');
  });

  it('refuse les chemins dangereux et les contenus absents', async () => {
    await assert.rejects(contenu.lireExercice(dossierContenu, 'rust', '..', '01-double'), contenu.ContenuIntrouvable);
    await assert.rejects(contenu.lireExercice(dossierContenu, 'rust', '01-bases', '99-absent'), contenu.ContenuIntrouvable);
    await assert.rejects(contenu.lireCours(dossierContenu, '02-vide'), contenu.ContenuIntrouvable);
  });

  it('donne le nombre de questions au lieu du quiz dans le sommaire de l’API', async () => {
    const { chapitres } = await contenu.sommaireDomaineCode(dossierContenu);
    assert.equal(chapitres[0].nombreQuestions, 1);
    assert.equal('quiz' in chapitres[0], false);
    assert.equal(chapitres[1].nombreQuestions, 0);
  });

  it('signale les chapitres qui ont une fiche de révision', async () => {
    await fs.writeFile(path.join(dossierContenu, '01-bases', 'fiche.md'), '# Fiche');
    const { chapitres } = await contenu.sommaireDomaineCode(dossierContenu);
    assert.equal(chapitres[0].fiche, true);
    assert.equal('fiche' in chapitres[1], false);
    const { chapitres: sansFiche } = await contenu.construireSommaire(dossierContenu);
    assert.equal('fiche' in sansFiche[0], false);
    await fs.rm(path.join(dossierContenu, '01-bases', 'fiche.md'));
  });

  it('prend les exercices à réponses d’un chapitre de code qui a un exercices.json', async () => {
    const dossierChapitre = path.join(dossierContenu, '03-questions');
    const questions = [{ id: 'box', titre: 'Box', difficulte: 1, enonce: 'e', questions: [], correction: 'c' }];
    await fs.mkdir(dossierChapitre, { recursive: true });
    await fs.writeFile(path.join(dossierChapitre, 'chapitre.json'), JSON.stringify({ titre: 'Questions', source: 'cours' }));
    await fs.writeFile(path.join(dossierChapitre, 'exercices.json'), JSON.stringify(questions));
    const { chapitres } = await contenu.sommaireDomaineCode(dossierContenu);
    const chapitre = chapitres.find((candidat) => candidat.id === '03-questions');
    assert.equal(chapitre.exercicesAReponses, true);
    assert.deepEqual(chapitre.exercices, [{ id: 'box', titre: 'Box', difficulte: 1, aReponses: true }]);
    assert.equal('exercicesAReponses' in chapitres[0], false);
    await fs.rm(dossierChapitre, { recursive: true });
  });

  it('met les questions puis les exercices de code dans un sujet mixte, avec ses matières, sa durée et son examen', async () => {
    const dossierChapitre = path.join(dossierContenu, '03-partiel');
    const dossierExercice = path.join(dossierChapitre, 'exercices', '02-code');
    const questions = [{ id: '01-qcm', titre: 'QCM', difficulte: 1, enonce: 'e', questions: [], correction: 'c' }];
    await fs.mkdir(dossierExercice, { recursive: true });
    await fs.writeFile(path.join(dossierChapitre, 'chapitre.json'), JSON.stringify({ titre: 'Partiel', source: 'cours', duree: 120, matieres: ['examens-blancs'], examen: 'Partiel 1' }));
    await fs.writeFile(path.join(dossierChapitre, 'exercices.json'), JSON.stringify(questions));
    await fs.writeFile(path.join(dossierExercice, 'exercice.json'), JSON.stringify({ titre: 'Code', difficulte: 2, type: 'tests', indices: [] }));
    const { chapitres } = await contenu.sommaireDomaineCode(dossierContenu);
    const chapitre = chapitres.find((candidat) => candidat.id === '03-partiel');
    assert.deepEqual(chapitre.exercices.map((exercice) => exercice.id), ['01-qcm', '02-code']);
    assert.equal('questions' in chapitre.exercices[1], false);
    assert.deepEqual(chapitre.matieres, ['examens-blancs']);
    assert.equal(chapitre.duree, 120);
    assert.equal(chapitre.examen, 'Partiel 1');
    assert.equal('examen' in chapitres[0], false);
    await fs.rm(dossierChapitre, { recursive: true });
  });

  it('garde les autres chapitres quand un fichier est cassé, et le signale', async () => {
    const casse = path.join(dossierContenu, '04-casse');
    await fs.mkdir(casse, { recursive: true });
    await fs.writeFile(path.join(casse, 'chapitre.json'), '{ "titre": "Virgule", }');
    const messages = [];
    const { chapitres, chapitresEnErreur } = await contenu.sommaireDomaineCode(dossierContenu, { signaler: (_, id, erreur) => messages.push(`${id} ${erreur.message}`) });
    assert.deepEqual(chapitres.map((chapitre) => chapitre.id), ['01-bases', '02-vide']);
    assert.deepEqual(chapitresEnErreur, ['04-casse']);
    assert.match(messages[0], /^04-casse JSON invalide/);
    await fs.rm(casse, { recursive: true });
  });

  it('n’envoie pas les vidéos dans le sommaire de l’API, seulement leur présence', async () => {
    const dossierChapitre = path.join(dossierContenu, '05-videos');
    await fs.mkdir(dossierChapitre, { recursive: true });
    await fs.writeFile(path.join(dossierChapitre, 'chapitre.json'), JSON.stringify({ titre: 'Vidéos', videos: [{ id: 'abcdefghijk' }] }));
    const chapitre = (await contenu.sommaireDomaineCode(dossierContenu)).chapitres.at(-1);
    assert.equal(chapitre.avecVideos, true);
    assert.equal('videos' in chapitre, false);
    assert.equal((await contenu.construireSommaire(dossierContenu)).chapitres.at(-1).videos.length, 1);
    await fs.rm(dossierChapitre, { recursive: true });
  });

  it('refuse un domaine inconnu', async () => {
    await assert.rejects(contenu.sommaireDomaine(path.join(racine, 'contenu'), 'cobol'), contenu.ContenuIntrouvable);
    await assert.rejects(contenu.sommaireDomaine(path.join(racine, 'contenu'), '__proto__'), contenu.ContenuIntrouvable);
  });
});

describe('sommaire d’un domaine à réponses', () => {
  let racine;
  let dossier;

  before(async () => {
    racine = await creerDossierTemporaire();
    dossier = path.join(racine, 'anglais');
    await fs.mkdir(path.join(dossier, '01-a'), { recursive: true });
    await fs.mkdir(path.join(dossier, '02-casse'), { recursive: true });
    await fs.mkdir(path.join(dossier, '03-sans-exercices'), { recursive: true });
    await fs.writeFile(path.join(dossier, 'programme.json'), JSON.stringify({ matieres: [{ id: 'anglais', titre: 'Anglais' }], chapitres: ['03-sans-exercices', '01-a', '02-casse', '04-absent'] }));
    await fs.writeFile(path.join(dossier, '01-a', 'chapitre.json'), JSON.stringify({ titre: 'A', matieres: ['anglais'] }));
    await fs.writeFile(path.join(dossier, '01-a', 'exercices.json'), JSON.stringify([{ id: 'x', titre: 'X', difficulte: 2, enonce: 'Long texte', questions: [{ type: 'nombre' }], correction: 'Longue correction' }]));
    await fs.writeFile(path.join(dossier, '01-a', 'quiz.json'), JSON.stringify([{}, {}, {}]));
    await fs.writeFile(path.join(dossier, '02-casse', 'chapitre.json'), '{ pas du json');
    await fs.writeFile(path.join(dossier, '03-sans-exercices', 'chapitre.json'), JSON.stringify({ titre: 'C' }));
  });

  after(() => supprimerDossier(racine));

  it('signale la fiche de révision d’un chapitre à réponses', async () => {
    await fs.writeFile(path.join(dossier, '01-a', 'fiche.md'), '# Fiche');
    const { chapitres } = await contenu.sommaireDomaineReponses(dossier);
    assert.equal(chapitres.find((chapitre) => chapitre.id === '01-a').fiche, true);
    assert.equal('fiche' in chapitres.find((chapitre) => chapitre.id === '03-sans-exercices'), false);
    await fs.rm(path.join(dossier, '01-a', 'fiche.md'));
  });

  it('suit l’ordre du programme et signale les chapitres illisibles', async () => {
    const signales = [];
    const sommaire = await contenu.sommaireDomaineReponses(dossier, { signaler: (_, id) => signales.push(id) });
    assert.deepEqual(sommaire.matieres, [{ id: 'anglais', titre: 'Anglais' }]);
    assert.deepEqual(sommaire.chapitres, [
      { titre: 'C', id: '03-sans-exercices', exercices: [], nombreQuestions: 0 },
      { titre: 'A', matieres: ['anglais'], id: '01-a', exercices: [{ id: 'x', titre: 'X', difficulte: 2, aReponses: true }], nombreQuestions: 3 },
    ]);
    assert.deepEqual(sommaire.chapitresEnErreur, ['02-casse']);
    assert.deepEqual(signales, ['02-casse']);
  });

  it('renvoie un sommaire vide sans programme', async () => {
    assert.deepEqual(await contenu.sommaireDomaineReponses(path.join(racine, 'absent')), { matieres: [], chapitres: [] });
  });

  it('garde le sommaire en mémoire et le recalcule après un changement', async () => {
    let surChangement;
    const sommaires = contenu.creerSommaires(racine, { surveiller: (_, rappel) => { surChangement = rappel; return { close() {} }; } });
    const premier = await sommaires.lire('anglais');
    await fs.writeFile(path.join(dossier, '01-a', 'chapitre.json'), JSON.stringify({ titre: 'A modifié', matieres: ['anglais'] }));
    assert.equal(await sommaires.lire('anglais'), premier);
    surChangement();
    assert.equal((await sommaires.lire('anglais')).chapitres[1].titre, 'A modifié');
    sommaires.fermer();
  });

  it('ne vide que le domaine modifié, et donne une empreinte stable', async () => {
    let surChangement;
    const sommaires = contenu.creerSommaires(racine, { surveiller: (_, rappel) => { surChangement = rappel; return { close() {} }; } });
    const anglais = await sommaires.lire('anglais');
    const maths = await sommaires.lire('maths');
    const { texte, etag } = await sommaires.lireTexte('anglais');
    assert.deepEqual(JSON.parse(texte), anglais);
    surChangement('change', path.join('maths', '01-a', 'cours.md'));
    assert.equal(await sommaires.lire('anglais'), anglais);
    assert.notEqual(await sommaires.lire('maths'), maths);
    surChangement('change', 'anglais');
    assert.notEqual(await sommaires.lire('anglais'), anglais);
    assert.equal((await sommaires.lireTexte('anglais')).etag, etag);
    sommaires.fermer();
  });

  it('relit le contenu à chaque fois quand la surveillance est impossible', async () => {
    const sommaires = contenu.creerSommaires(racine, { surveiller: () => null });
    assert.equal(sommaires.enCache, false);
    const premier = await sommaires.lire('anglais');
    assert.notEqual(await sommaires.lire('anglais'), premier);
    sommaires.fermer();
  });
});
