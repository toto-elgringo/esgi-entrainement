import { createHash } from 'node:crypto';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { idValide } from '../js/commun.js';
import { DOMAINES_CODE, DOMAINES_REPONSES, LANGAGES } from '../js/domaines.js';
import { taillesDesImages } from './tailles-images.js';

export class ContenuIntrouvable extends Error {
  constructor(message = 'Contenu introuvable') {
    super(message);
  }
}

export function fichiersExercice(langage) {
  const extension = LANGAGES[langage]?.extension;
  if (!extension) throw new ContenuIntrouvable(`Langage inconnu : ${langage}`);
  return {
    depart: `depart.${extension}`,
    solution: `solution.${extension}`,
    tests: `tests.${extension}`,
  };
}

function exigerIds(...ids) {
  if (!ids.every(idValide)) throw new ContenuIntrouvable();
}

export async function lireTexte(fichier) {
  try {
    return await fs.readFile(fichier, 'utf8');
  } catch (erreur) {
    if (erreur.code === 'ENOENT') return null;
    throw erreur;
  }
}

export async function lireJsonContenu(fichier) {
  const texte = await lireTexte(fichier);
  if (texte === null) return null;
  try {
    return JSON.parse(texte);
  } catch (erreur) {
    throw new Error(`JSON invalide dans ${path.relative(process.cwd(), fichier)} : ${erreur.message}`);
  }
}

async function sousDossiers(dossier) {
  try {
    const entrees = await fs.readdir(dossier, { withFileTypes: true });
    return entrees
      .filter((entree) => entree.isDirectory() && idValide(entree.name))
      .map((entree) => entree.name)
      .sort();
  } catch (erreur) {
    if (erreur.code === 'ENOENT') return [];
    throw erreur;
  }
}

function dossierChapitre(dossierContenu, chapitreId) {
  return path.join(dossierContenu, chapitreId);
}

function dossierExercice(dossierContenu, chapitreId, exerciceId) {
  return path.join(dossierContenu, chapitreId, 'exercices', exerciceId);
}

export async function listerIdsChapitres(dossierContenu) {
  const ids = await sousDossiers(dossierContenu);
  const avecMeta = await Promise.all(ids.map(async (id) => ((await lireTexte(path.join(dossierContenu, id, 'chapitre.json'))) === null ? null : id)));
  return avecMeta.filter(Boolean);
}

export async function listerIdsExercices(dossierContenu, chapitreId) {
  exigerIds(chapitreId);
  return sousDossiers(path.join(dossierChapitre(dossierContenu, chapitreId), 'exercices'));
}

export async function lireMetaChapitre(dossierContenu, chapitreId) {
  exigerIds(chapitreId);
  return lireJsonContenu(path.join(dossierChapitre(dossierContenu, chapitreId), 'chapitre.json'));
}

export async function lireCours(dossierContenu, chapitreId) {
  exigerIds(chapitreId);
  const cours = await lireTexte(path.join(dossierChapitre(dossierContenu, chapitreId), 'cours.md'));
  if (cours === null) throw new ContenuIntrouvable(`Pas de cours pour ${chapitreId}`);
  return cours;
}

export async function lireQuiz(dossierContenu, chapitreId) {
  exigerIds(chapitreId);
  return (await lireJsonContenu(path.join(dossierChapitre(dossierContenu, chapitreId), 'quiz.json'))) ?? [];
}

function presentationExercice(meta) {
  return {
    titre: meta.titre,
    difficulte: meta.difficulte ?? 1,
    type: meta.type ?? 'tests',
    indices: meta.indices ?? [],
  };
}

export async function lireExercice(dossierContenu, langage, chapitreId, exerciceId) {
  exigerIds(chapitreId, exerciceId);
  const fichiers = fichiersExercice(langage);
  const dossier = dossierExercice(dossierContenu, chapitreId, exerciceId);
  const meta = await lireJsonContenu(path.join(dossier, 'exercice.json'));
  if (!meta) throw new ContenuIntrouvable(`Exercice introuvable : ${chapitreId}/${exerciceId}`);

  const [enonce, depart, solution, tests, sortie, entree] = await Promise.all(
    ['enonce.md', fichiers.depart, fichiers.solution, fichiers.tests, 'sortie.txt', 'entree.txt'].map((nom) => lireTexte(path.join(dossier, nom))),
  );

  return {
    langage,
    chapitreId,
    id: exerciceId,
    ...presentationExercice(meta),
    enonce: enonce ?? '',
    depart,
    solution,
    tests,
    sortieAttendue: sortie,
    entree,
  };
}

export async function lireExercicesAReponses(dossierContenu, chapitreId) {
  exigerIds(chapitreId);
  return lireJsonContenu(path.join(dossierChapitre(dossierContenu, chapitreId), 'exercices.json'));
}

async function existe(fichier) {
  try {
    return (await fs.stat(fichier)).isFile();
  } catch {
    return false;
  }
}

async function resumeExerciceDeCode(dossierContenu, chapitreId, exerciceId) {
  const dossier = dossierExercice(dossierContenu, chapitreId, exerciceId);
  const [meta, avecEntree] = await Promise.all([lireJsonContenu(path.join(dossier, 'exercice.json')), existe(path.join(dossier, 'entree.txt'))]);
  if (!meta) throw new ContenuIntrouvable(`Exercice introuvable : ${chapitreId}/${exerciceId}`);
  return { id: exerciceId, ...presentationExercice(meta), ...(avecEntree ? { avecEntree: true } : {}) };
}

async function chapitreCode(dossierContenu, id) {
  const [meta, exercicesAReponses, quiz, idsExercices] = await Promise.all([
    lireMetaChapitre(dossierContenu, id),
    lireExercicesAReponses(dossierContenu, id),
    lireQuiz(dossierContenu, id),
    listerIdsExercices(dossierContenu, id),
  ]);
  const exercicesDeCode = await Promise.all(idsExercices.map((exerciceId) => resumeExerciceDeCode(dossierContenu, id, exerciceId)));
  const chapitre = {
    id,
    titre: meta.titre,
    description: meta.description ?? '',
    source: meta.source ?? 'fondamentaux',
    ...(meta.matieres ? { matieres: meta.matieres } : {}),
    ...(meta.duree ? { duree: meta.duree } : {}),
    ...(meta.examen ? { examen: meta.examen } : {}),
    ...(meta.supports ? { supports: meta.supports } : {}),
    ...(meta.videos ? { videos: meta.videos } : {}),
    ...(exercicesAReponses ? { exercicesAReponses: true } : {}),
  };
  return { chapitre, quiz, exercicesDeCode, exercicesAReponses: exercicesAReponses ?? [] };
}

function nombreQuestions(quiz) {
  return Array.isArray(quiz) ? quiz.length : 0;
}

export async function construireSommaire(dossierContenu) {
  const lus = await Promise.all((await listerIdsChapitres(dossierContenu)).map((id) => chapitreCode(dossierContenu, id)));
  return {
    chapitres: lus.map(({ chapitre, quiz, exercicesDeCode, exercicesAReponses }) => ({
      ...chapitre,
      exercices: [...exercicesAReponses, ...exercicesDeCode],
      quiz,
    })),
  };
}

const aUneFiche = (dossier) => existe(path.join(dossier, 'fiche.md'));

const marqueFiche = (fiche) => (fiche ? { fiche: true } : {});

const marqueImages = (tailles) => (Object.keys(tailles).length > 0 ? { taillesImages: tailles } : {});

const marqueVideos = (videos) => (Array.isArray(videos) && videos.length > 0 ? { avecVideos: true } : {});

const exerciceAReponsesLeger = ({ id, titre, difficulte }) => ({ id, titre, difficulte, aReponses: true });

function signalerDansLeJournal(dossier, id, erreur) {
  console.error(`Chapitre illisible, retiré du site : ${path.basename(dossier)}/${id} (${erreur.message})`);
}

async function lireChapitres(dossier, ids, lireUn, signaler) {
  const enErreur = [];
  const lus = await Promise.all(ids.map(async (id) => {
    try {
      return await lireUn(id);
    } catch (erreur) {
      signaler(dossier, id, erreur);
      enErreur.push(id);
      return null;
    }
  }));
  const chapitres = lus.filter(Boolean);
  return enErreur.length > 0 ? { chapitres, chapitresEnErreur: enErreur.sort() } : { chapitres };
}

export async function sommaireDomaineCode(dossierContenu, { signaler = signalerDansLeJournal } = {}) {
  return lireChapitres(dossierContenu, await listerIdsChapitres(dossierContenu), async (id) => {
    const [{ chapitre, quiz, exercicesDeCode, exercicesAReponses }, fiche, tailles] = await Promise.all([
      chapitreCode(dossierContenu, id),
      aUneFiche(dossierChapitre(dossierContenu, id)),
      taillesDesImages(dossierChapitre(dossierContenu, id)),
    ]);
    const { videos, ...leger } = chapitre;
    return {
      ...leger,
      ...marqueVideos(videos),
      exercices: [...exercicesAReponses.map(exerciceAReponsesLeger), ...exercicesDeCode],
      nombreQuestions: nombreQuestions(quiz),
      ...marqueFiche(fiche),
      ...marqueImages(tailles),
    };
  }, signaler);
}

async function chapitreReponses(dossierDomaine, id) {
  if (!idValide(id)) return null;
  const dossier = path.join(dossierDomaine, id);
  const meta = await lireJsonContenu(path.join(dossier, 'chapitre.json'));
  if (!meta || typeof meta !== 'object') return null;
  const [exercices, quiz, fiche, tailles] = await Promise.all([lireJsonContenu(path.join(dossier, 'exercices.json')), lireJsonContenu(path.join(dossier, 'quiz.json')), aUneFiche(dossier), taillesDesImages(dossier)]);
  const { videos, ...leger } = meta;
  return {
    ...leger,
    ...marqueVideos(videos),
    id,
    exercices: (exercices ?? []).map(exerciceAReponsesLeger),
    nombreQuestions: nombreQuestions(quiz),
    ...marqueFiche(fiche),
    ...marqueImages(tailles),
  };
}

export async function sommaireDomaineReponses(dossierDomaine, { signaler = signalerDansLeJournal } = {}) {
  const programme = await lireJsonContenu(path.join(dossierDomaine, 'programme.json'));
  if (!programme) return { matieres: [], chapitres: [] };
  const ids = Array.isArray(programme.chapitres) ? programme.chapitres : [];
  return {
    matieres: Array.isArray(programme.matieres) ? programme.matieres : [],
    ...(await lireChapitres(dossierDomaine, ids, (id) => chapitreReponses(dossierDomaine, id), signaler)),
  };
}

export function domaineConnu(domaine) {
  return typeof domaine === 'string' && (Object.hasOwn(DOMAINES_CODE, domaine) || Object.hasOwn(DOMAINES_REPONSES, domaine));
}

export async function sommaireDomaine(dossierContenu, domaine) {
  if (!domaineConnu(domaine)) throw new ContenuIntrouvable(`Domaine inconnu : ${domaine}`);
  const dossier = path.join(dossierContenu, domaine);
  return Object.hasOwn(DOMAINES_CODE, domaine)
    ? sommaireDomaineCode(dossier)
    : sommaireDomaineReponses(dossier);
}

function surveiller(dossier, surChangement) {
  try {
    const surveillance = fsSync.watch(dossier, { recursive: true }, surChangement);
    surveillance.unref();
    return surveillance;
  } catch {
    return null;
  }
}

function serialiser(sommaire) {
  const texte = JSON.stringify(sommaire);
  return { texte, etag: `W/"${createHash('sha1').update(texte).digest('base64url')}"` };
}

export function creerSommaires(dossierContenu, { surveiller: brancher = surveiller } = {}) {
  const cache = new Map();
  let surveillance = brancher(dossierContenu, (_, nom) => {
    const domaine = typeof nom === 'string' ? nom.split(/[\\/]/)[0] : null;
    if (domaineConnu(domaine)) cache.delete(domaine);
    else cache.clear();
  });
  surveillance?.on?.('error', () => {
    surveillance.close();
    surveillance = null;
    cache.clear();
  });

  function calculer(domaine) {
    const sommaire = sommaireDomaine(dossierContenu, domaine);
    const texte = sommaire.then(serialiser);
    texte.catch(() => {});
    return { sommaire, texte };
  }

  function entree(domaine) {
    if (!surveillance) return calculer(domaine);
    if (!cache.has(domaine)) {
      const calcul = calculer(domaine);
      cache.set(domaine, calcul);
      calcul.sommaire.catch(() => {
        if (cache.get(domaine) === calcul) cache.delete(domaine);
      });
    }
    return cache.get(domaine);
  }

  function fermer() {
    surveillance?.close();
    surveillance = null;
    cache.clear();
  }

  return {
    lire: (domaine) => entree(domaine).sommaire,
    lireTexte: (domaine) => entree(domaine).texte,
    preparer: () => Promise.allSettled([...Object.keys(DOMAINES_CODE), ...Object.keys(DOMAINES_REPONSES)].map((domaine) => entree(domaine).sommaire)),
    fermer,
    get enCache() { return surveillance !== null; },
  };
}
