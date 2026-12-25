import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { problemesFiche } from '../js/fiches.js';
import { imagesDuCours } from '../js/figures.js';
import { idVideoValide } from '../js/videos.js';
import { avecFormules, DOMAINES_CODE, DOMAINES_REPONSES } from '../js/domaines.js';
import { dollarsEquilibres, validerChapitre, validerExercices, validerProgramme, validerQuiz } from '../js/maths/validation.js';
import * as contenuCode from '../serveur/contenu-code.js';
import { EXECUTEURS } from '../serveur/executeurs.js';
import { validerExercice, validerMetaChapitre, validerQuiz as validerQuizCode } from '../serveur/validation-code.js';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dossierContenu = path.join(racine, 'contenu');
const [domaineDemande, prefixe = '', prefixeExercice = ''] = (process.argv[2] ?? '').split('/');
const EN_PARALLELE = 4;

function indenter(texte = '') {
  return texte
    .trim()
    .split('\n')
    .map((ligne) => `          ${ligne}`)
    .join('\n');
}

async function enParallele(taches, limite) {
  const resultats = [];
  let prochain = 0;
  async function ouvrier() {
    while (prochain < taches.length) {
      const index = prochain++;
      resultats[index] = await taches[index]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limite, taches.length) }, ouvrier));
  return resultats;
}

async function imagesManquantes(dossier, cours) {
  const manquantes = [];
  for (const src of imagesDuCours(cours ?? '')) {
    await access(path.join(dossier, ...src.split('/'))).catch(() => manquantes.push(`cours.md : image introuvable « ${src} »`));
  }
  return manquantes;
}

async function miniaturesManquantes(dossier, videos) {
  const manquantes = [];
  for (const video of Array.isArray(videos) ? videos : []) {
    if (!idVideoValide(video?.id)) continue;
    await access(path.join(dossier, 'images', 'videos', `${video.id}.jpg`)).catch(() => manquantes.push(`miniature introuvable pour la vidéo ${video.id} (node scripts/videos.js miniatures)`));
  }
  return manquantes;
}

async function verifierChapitreReponses(domaine, chapitreId, idsMatieres) {
  const dossier = path.join(dossierContenu, domaine, chapitreId);
  const options = { formules: avecFormules(domaine) };
  const problemes = [];
  try {
    const meta = await contenuCode.lireJsonContenu(path.join(dossier, 'chapitre.json'));
    problemes.push(...validerChapitre(meta, idsMatieres));
    problemes.push(...(await miniaturesManquantes(dossier, meta?.videos)));
    const cours = await contenuCode.lireTexte(path.join(dossier, 'cours.md'));
    if (cours === null) problemes.push('cours.md manquant');
    else if (options.formules && !dollarsEquilibres(cours)) problemes.push('cours.md : un « $ » n\'est pas fermé');
    problemes.push(...(await imagesManquantes(dossier, cours)));
    problemes.push(...problemesFiche(await contenuCode.lireTexte(path.join(dossier, 'fiche.md')), options));
    problemes.push(...validerQuiz((await contenuCode.lireJsonContenu(path.join(dossier, 'quiz.json'))) ?? [], options));
    const exercices = await contenuCode.lireJsonContenu(path.join(dossier, 'exercices.json'));
    if (exercices === null) problemes.push('exercices.json manquant');
    else problemes.push(...validerExercices(exercices, options));
    return { problemes, nbExercices: exercices?.length ?? 0 };
  } catch (erreur) {
    return { problemes: [...problemes, erreur.message], nbExercices: 0 };
  }
}

async function verifierDomaineReponses(domaine) {
  console.log(`\n=== ${domaine} ===`);
  const programme = await contenuCode.lireJsonContenu(path.join(dossierContenu, domaine, 'programme.json'));
  if (programme === null) {
    console.log('(pas encore de contenu)');
    return { total: 0, enErreur: 0 };
  }
  const problemesProgramme = validerProgramme(programme);
  for (const probleme of problemesProgramme) console.log(`✗ ${probleme}`);
  if (problemesProgramme.length > 0) return { total: 0, enErreur: 1 };

  const idsMatieres = programme.matieres.map((matiere) => matiere.id);
  let total = 0;
  let enErreur = 0;
  for (const chapitreId of programme.chapitres.filter((id) => id.startsWith(prefixe))) {
    const { problemes, nbExercices } = await verifierChapitreReponses(domaine, chapitreId, idsMatieres);
    total += nbExercices;
    console.log(`${problemes.length === 0 ? '✓' : '✗'} ${chapitreId} (${nbExercices} exercices)`);
    for (const probleme of problemes) console.log(`    - ${probleme}`);
    if (problemes.length > 0) enErreur++;
  }
  return { total, enErreur };
}

async function verifierCode(executeur, exercice) {
  const problemes = [];
  const solution = await executeur.verifierExercice(exercice, exercice.solution);
  if (solution.statut !== 'reussi') {
    problemes.push(`la solution ne passe pas (${solution.statut}) :\n${indenter(solution.sortie)}`);
  } else if (solution.avertissements?.trim()) {
    problemes.push(`la solution produit des avertissements :\n${indenter(solution.avertissements)}`);
  }
  const depart = await executeur.verifierExercice(exercice, exercice.depart);
  if (depart.statut === 'reussi') problemes.push('le code de départ passe déjà la vérification');
  return problemes;
}

async function verifierExerciceCode(langage, dossier, chapitreId, exerciceId) {
  try {
    const exercice = await contenuCode.lireExercice(dossier, langage, chapitreId, exerciceId);
    const problemes = validerExercice(exercice, langage);
    if (problemes.length > 0) return problemes;
    return await verifierCode(EXECUTEURS[langage], exercice);
  } catch (erreur) {
    return [erreur.message];
  }
}

async function problemesChapitreCode(dossier, chapitreId) {
  const problemes = [];
  try {
    const meta = await contenuCode.lireMetaChapitre(dossier, chapitreId);
    problemes.push(...validerMetaChapitre(meta));
    problemes.push(...(await miniaturesManquantes(path.join(dossier, chapitreId), meta?.videos)));
    problemes.push(...validerQuizCode(await contenuCode.lireQuiz(dossier, chapitreId)));
    const cours = await contenuCode.lireCours(dossier, chapitreId).catch(() => problemes.push('cours.md manquant'));
    if (typeof cours === 'string') problemes.push(...(await imagesManquantes(path.join(dossier, chapitreId), cours)));
    problemes.push(...problemesFiche(await contenuCode.lireTexte(path.join(dossier, chapitreId, 'fiche.md'))));
  } catch (erreur) {
    problemes.push(erreur.message);
  }
  return problemes;
}

async function verifierSommaire(domaine, dossier) {
  const attendu = JSON.stringify(await contenuCode.construireSommaire(dossier));
  const actuel = await contenuCode.lireJsonContenu(path.join(dossier, 'sommaire.json'));
  return JSON.stringify(actuel) === attendu ? [] : [`contenu/${domaine}/sommaire.json n'est pas à jour : lance « npm run sommaire »`];
}

async function verifierDomaineCode(domaine) {
  const langage = DOMAINES_CODE[domaine].langage;
  console.log(`\n=== ${domaine} ===`);
  const dossier = path.join(dossierContenu, domaine);
  let total = 0;
  let enErreur = 0;

  if (!prefixe) {
    const problemes = await verifierSommaire(domaine, dossier);
    for (const probleme of problemes) console.log(`✗ ${probleme}`);
    enErreur += problemes.length;
  }

  const idsChapitres = (await contenuCode.listerIdsChapitres(dossier)).filter((id) => id.startsWith(prefixe));
  for (const chapitreId of idsChapitres) {
    console.log(chapitreId);
    const problemesChapitre = await problemesChapitreCode(dossier, chapitreId);
    for (const probleme of problemesChapitre) console.log(`  ✗ ${probleme}`);
    if (problemesChapitre.length > 0) enErreur++;

    const exercicesAReponses = await contenuCode.lireExercicesAReponses(dossier, chapitreId).catch((erreur) => erreur);
    const idsExercices = (await contenuCode.listerIdsExercices(dossier, chapitreId)).filter((id) => id.startsWith(prefixeExercice));
    if (exercicesAReponses !== null) {
      const problemes = exercicesAReponses instanceof Error ? [exercicesAReponses.message] : validerExercices(exercicesAReponses, { formules: false });
      const nombre = Array.isArray(exercicesAReponses) ? exercicesAReponses.length : 0;
      const doublons = Array.isArray(exercicesAReponses) ? exercicesAReponses.filter((exercice) => idsExercices.includes(exercice.id)) : [];
      problemes.push(...doublons.map((exercice) => `${exercice.id} : même « id » qu’un dossier de exercices/`));
      total += nombre;
      console.log(`  ${problemes.length === 0 ? '✓' : '✗'} exercices.json (${nombre} exercices à réponses)`);
      for (const probleme of problemes) console.log(`      - ${probleme}`);
      if (problemes.length > 0) enErreur++;
    }

    const resultats = await enParallele(
      idsExercices.map((exerciceId) => () => verifierExerciceCode(langage, dossier, chapitreId, exerciceId)),
      EN_PARALLELE,
    );
    idsExercices.forEach((exerciceId, index) => {
      total++;
      const problemes = resultats[index];
      console.log(`  ${problemes.length === 0 ? '✓' : '✗'} ${exerciceId}`);
      for (const probleme of problemes) console.log(`      - ${probleme}`);
      if (problemes.length > 0) enErreur++;
    });
  }
  return { total, enErreur };
}

async function principal() {
  const verificateurs = {
    ...Object.fromEntries(Object.keys(DOMAINES_REPONSES).map((domaine) => [domaine, () => verifierDomaineReponses(domaine)])),
    ...Object.fromEntries(Object.keys(DOMAINES_CODE).map((domaine) => [domaine, () => verifierDomaineCode(domaine)])),
  };
  const domaines = domaineDemande ? [domaineDemande] : Object.keys(verificateurs);
  if (!domaines.every((domaine) => domaine in verificateurs)) {
    console.error(`Usage : npm run verifier-contenu [-- <domaine> | <domaine>/<début du chapitre>[/<début de l'exercice>]]\nDomaines : ${Object.keys(verificateurs).join(', ')}`);
    process.exitCode = 1;
    return;
  }

  let total = 0;
  let enErreur = 0;
  for (const domaine of domaines) {
    const resultat = await verificateurs[domaine]();
    total += resultat.total;
    enErreur += resultat.enErreur;
  }
  console.log(`\n${total} exercice(s) vérifié(s), ${enErreur} élément(s) avec problème.`);
  process.exitCode = enErreur > 0 ? 1 : 0;
}

await principal();
