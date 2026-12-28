import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { animationsDuCours, nomsDesAnimations } from '../js/animations/index.js';
import { avecFormules, DOMAINES_CODE, DOMAINES_REPONSES } from '../js/domaines.js';
import { imagesDuCours } from '../js/figures.js';
import { dollarsEquilibres, problemesFiche, validerChapitre, validerExercices, validerProgramme, validerQuiz } from '../js/reponses/validation.js';
import { idVideoValide } from '../js/videos.js';
import * as contenuCode from '../serveur/contenu-code.js';
import { EXECUTEURS } from '../serveur/executeurs.js';
import { validerExercice, validerMetaChapitre, validerQuiz as validerQuizCode } from '../serveur/validation-code.js';

export const DOSSIER_CONTENU = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'contenu');
const EN_PARALLELE = 4;
const OPTION_FORMAT = '--format';
const ANIMATIONS = new Set(nomsDesAnimations());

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

async function fichiersManquants(chemins, message) {
  const manquants = [];
  for (const [nom, chemin] of chemins) await access(chemin).catch(() => manquants.push(message(nom)));
  return manquants;
}

async function problemesCours(dossier, { formules = false } = {}) {
  const cours = await contenuCode.lireTexte(path.join(dossier, 'cours.md'));
  if (cours === null) return ['cours.md manquant'];
  return [
    ...(formules && !dollarsEquilibres(cours) ? ['cours.md : un « $ » n\'est pas fermé'] : []),
    ...animationsDuCours(cours).filter((nom) => !ANIMATIONS.has(nom)).map((nom) => `cours.md : animation inconnue « ${nom} »`),
    ...(await fichiersManquants(
      imagesDuCours(cours).map((src) => [src, path.join(dossier, ...src.split('/'))]),
      (src) => `cours.md : image introuvable « ${src} »`,
    )),
  ];
}

function miniaturesManquantes(dossier, videos) {
  const ids = (Array.isArray(videos) ? videos : []).map((video) => video?.id).filter(idVideoValide);
  return fichiersManquants(
    ids.map((id) => [id, path.join(dossier, 'images', 'videos', `${id}.jpg`)]),
    (id) => `miniature introuvable pour la vidéo ${id} (node scripts/videos.js miniatures)`,
  );
}

const ligneExercice = (id, problemes) => ({ id, problemes });

async function verifierChapitreReponses(dossier, domaine, idsMatieres) {
  const options = { formules: avecFormules(domaine) };
  const problemes = [];
  let nbExercices = 0;
  try {
    const meta = await contenuCode.lireJsonContenu(path.join(dossier, 'chapitre.json'));
    problemes.push(...validerChapitre(meta, idsMatieres), ...(await miniaturesManquantes(dossier, meta?.videos)), ...(await problemesCours(dossier, options)));
    problemes.push(...problemesFiche(await contenuCode.lireTexte(path.join(dossier, 'fiche.md')), options));
    problemes.push(...validerQuiz((await contenuCode.lireJsonContenu(path.join(dossier, 'quiz.json'))) ?? [], options));
    const exercices = await contenuCode.lireJsonContenu(path.join(dossier, 'exercices.json'));
    if (exercices === null) problemes.push('exercices.json manquant');
    else problemes.push(...validerExercices(exercices, options));
    nbExercices = exercices?.length ?? 0;
  } catch (erreur) {
    problemes.push(erreur.message);
  }
  return { problemes, nbExercices, exercices: [] };
}

async function verifierDomaineReponses({ dossierContenu, domaine, prefixe }) {
  const programme = await contenuCode.lireJsonContenu(path.join(dossierContenu, domaine, 'programme.json'));
  if (programme === null) return { problemes: [], chapitres: [] };
  const problemes = validerProgramme(programme);
  if (problemes.length > 0) return { problemes, chapitres: [] };
  const idsMatieres = programme.matieres.map((matiere) => matiere.id);
  const chapitres = [];
  for (const id of programme.chapitres.filter((candidat) => candidat.startsWith(prefixe))) {
    chapitres.push({ id, ...(await verifierChapitreReponses(path.join(dossierContenu, domaine, id), domaine, idsMatieres)) });
  }
  return { problemes: [], chapitres };
}

async function essayerSolutions(executeur, exercice) {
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

async function verifierExerciceCode(langage, dossier, chapitreId, exerciceId, format) {
  try {
    const exercice = await contenuCode.lireExercice(dossier, langage, chapitreId, exerciceId);
    const problemes = validerExercice(exercice, langage);
    return problemes.length > 0 || format ? problemes : await essayerSolutions(EXECUTEURS[langage], exercice);
  } catch (erreur) {
    return [erreur.message];
  }
}

async function problemesChapitreCode(dossier, chapitreId) {
  const dossierChapitre = path.join(dossier, chapitreId);
  const problemes = [];
  try {
    const meta = await contenuCode.lireMetaChapitre(dossier, chapitreId);
    problemes.push(...validerMetaChapitre(meta), ...(await miniaturesManquantes(dossierChapitre, meta?.videos)));
    problemes.push(...validerQuizCode(await contenuCode.lireQuiz(dossier, chapitreId)), ...(await problemesCours(dossierChapitre)));
    problemes.push(...problemesFiche(await contenuCode.lireTexte(path.join(dossierChapitre, 'fiche.md'))));
  } catch (erreur) {
    problemes.push(erreur.message);
  }
  return problemes;
}

async function problemesExercicesAReponses(dossier, chapitreId, idsDeCode) {
  try {
    const exercices = await contenuCode.lireExercicesAReponses(dossier, chapitreId);
    if (exercices === null) return { problemes: [], nombre: 0 };
    const doublons = Array.isArray(exercices) ? exercices.filter((exercice) => idsDeCode.includes(exercice.id)) : [];
    return {
      nombre: Array.isArray(exercices) ? exercices.length : 0,
      problemes: [...validerExercices(exercices, { formules: false }), ...doublons.map((exercice) => `${exercice.id} : même « id » qu’un dossier de exercices/`)],
    };
  } catch (erreur) {
    return { problemes: [erreur.message], nombre: 0 };
  }
}

async function sommaireAJour(domaine, dossier) {
  const attendu = JSON.stringify(await contenuCode.construireSommaire(dossier));
  const actuel = await contenuCode.lireJsonContenu(path.join(dossier, 'sommaire.json'));
  return JSON.stringify(actuel) === attendu ? [] : [`contenu/${domaine}/sommaire.json n'est pas à jour : lance « npm run sommaire »`];
}

async function verifierDomaineCode({ dossierContenu, domaine, prefixe, prefixeExercice, format }) {
  const { langage } = DOMAINES_CODE[domaine];
  const dossier = path.join(dossierContenu, domaine);
  const problemes = prefixe ? [] : await sommaireAJour(domaine, dossier).catch((erreur) => [erreur.message]);
  const chapitres = [];
  for (const id of (await contenuCode.listerIdsChapitres(dossier)).filter((candidat) => candidat.startsWith(prefixe))) {
    const tousLesIds = await contenuCode.listerIdsExercices(dossier, id);
    const ids = tousLesIds.filter((candidat) => candidat.startsWith(prefixeExercice));
    const reponses = await problemesExercicesAReponses(dossier, id, tousLesIds);
    const resultats = await enParallele(ids.map((exerciceId) => () => verifierExerciceCode(langage, dossier, id, exerciceId, format)), EN_PARALLELE);
    chapitres.push({
      id,
      nbExercices: reponses.nombre + ids.length,
      problemes: [...(await problemesChapitreCode(dossier, id)), ...reponses.problemes],
      exercices: ids.map((exerciceId, index) => ligneExercice(exerciceId, resultats[index])),
    });
  }
  return { problemes, chapitres };
}

export async function verifierDomaine(domaine, { dossierContenu = DOSSIER_CONTENU, prefixe = '', prefixeExercice = '', format = false } = {}) {
  const demande = { dossierContenu, domaine, prefixe, prefixeExercice, format };
  return Object.hasOwn(DOMAINES_CODE, domaine) ? verifierDomaineCode(demande) : verifierDomaineReponses(demande);
}

export const DOMAINES = [...Object.keys(DOMAINES_REPONSES), ...Object.keys(DOMAINES_CODE)];

export async function verifierFormat(dossierContenu = DOSSIER_CONTENU) {
  const problemes = [];
  for (const domaine of DOMAINES) {
    const resultat = await verifierDomaine(domaine, { dossierContenu, format: true });
    problemes.push(...resultat.problemes.map((probleme) => `${domaine} : ${probleme}`));
    for (const chapitre of resultat.chapitres) {
      problemes.push(...chapitre.problemes.map((probleme) => `${domaine}/${chapitre.id} : ${probleme}`));
      for (const exercice of chapitre.exercices) problemes.push(...exercice.problemes.map((probleme) => `${domaine}/${chapitre.id}/${exercice.id} : ${probleme}`));
    }
  }
  return problemes;
}

function ecrireLigne(retrait, nom, problemes) {
  console.log(`${retrait}${problemes.length === 0 ? '✓' : '✗'} ${nom}`);
  for (const probleme of problemes) console.log(`${retrait}    - ${probleme}`);
}

function ecrireDomaine(domaine, { problemes, chapitres }) {
  console.log(`\n=== ${domaine} ===`);
  if (chapitres.length === 0 && problemes.length === 0) console.log('(pas encore de contenu)');
  for (const probleme of problemes) console.log(`✗ ${probleme}`);
  for (const chapitre of chapitres) {
    ecrireLigne('', `${chapitre.id} (${chapitre.nbExercices} exercices)`, chapitre.problemes);
    for (const exercice of chapitre.exercices) ecrireLigne('  ', exercice.id, exercice.problemes);
  }
}

const compter = ({ problemes, chapitres }) => ({
  total: chapitres.reduce((somme, chapitre) => somme + chapitre.nbExercices, 0),
  enErreur: problemes.length + chapitres.reduce((somme, chapitre) => somme + Number(chapitre.problemes.length > 0) + chapitre.exercices.filter((exercice) => exercice.problemes.length > 0).length, 0),
});

export async function principal(args) {
  const format = args.includes(OPTION_FORMAT);
  const [domaineDemande, prefixe = '', prefixeExercice = ''] = (args.find((argument) => argument !== OPTION_FORMAT) ?? '').split('/');
  const domaines = domaineDemande ? [domaineDemande] : DOMAINES;
  if (!domaines.every((domaine) => DOMAINES.includes(domaine))) {
    console.error(`Usage : npm run verifier-contenu [-- ${OPTION_FORMAT}] [-- <domaine> | <domaine>/<début du chapitre>[/<début de l'exercice>]]\nDomaines : ${DOMAINES.join(', ')}`);
    return 1;
  }
  let total = 0;
  let enErreur = 0;
  for (const domaine of domaines) {
    const resultat = await verifierDomaine(domaine, { prefixe, prefixeExercice, format });
    ecrireDomaine(domaine, resultat);
    const comptes = compter(resultat);
    total += comptes.total;
    enErreur += comptes.enErreur;
  }
  console.log(`\n${total} exercice(s) vérifié(s)${format ? ' (format seulement)' : ''}, ${enErreur} élément(s) avec problème.`);
  return enErreur > 0 ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await principal(process.argv.slice(2));
