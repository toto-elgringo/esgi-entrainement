import { demander, ErreurApi } from './api.js';
import { DOMAINES_CODE, DOMAINES_REPONSES, estDomaineCode, langageDe, LANGAGES, trierMatieres } from './domaines.js';
import { MATIERE_FICHES } from './fiches.js';

async function lire(chemin, format = 'json') {
  const reponse = await demander(chemin, { cache: 'no-cache' });
  if (!reponse.ok) throw new ErreurApi(`Impossible de charger ${chemin} (erreur ${reponse.status}).`, reponse.status);
  return format === 'texte' ? reponse.text() : reponse.json();
}

const VIDE = { matieres: [], chapitres: [], illisibles: [] };

function preparerDomaine(domaine, sommaire) {
  const chapitres = Array.isArray(sommaire?.chapitres) ? sommaire.chapitres : [];
  const illisibles = (sommaire?.chapitresEnErreur ?? []).map((id) => ({ domaine, id }));
  if (chapitres.length === 0) return { ...VIDE, illisibles };
  const matiere = DOMAINES_CODE[domaine]?.matiere;
  return {
    matieres: (matiere ? [matiere] : sommaire.matieres ?? []).map((declaree) => ({ ...declaree, domaine })),
    chapitres: chapitres.map((chapitre) => ({
      ...chapitre,
      cle: `${domaine}/${chapitre.id}`,
      domaine,
      matieres: chapitre.matieres ?? (matiere ? [matiere.id] : []),
      exercices: chapitre.exercices ?? [],
      nombreQuestions: chapitre.nombreQuestions ?? 0,
    })),
    illisibles,
  };
}

async function chargerDomaine(domaine) {
  try {
    return preparerDomaine(domaine, await lire(`api/sommaire/${encodeURIComponent(domaine)}`));
  } catch (erreur) {
    return erreur.statut === 404 ? VIDE : { ...VIDE, panne: { domaine, erreur } };
  }
}

export function fusionnerMatieres(matieres) {
  const parId = new Map();
  for (const matiere of matieres) {
    const deja = parId.get(matiere.id);
    if (!deja) parId.set(matiere.id, { ...matiere });
    else if (deja.domaine !== matiere.domaine) deja.domaine = null;
  }
  return [...parId.values()];
}

export async function chargerCatalogue() {
  const domaines = await Promise.all([...Object.keys(DOMAINES_CODE), ...Object.keys(DOMAINES_REPONSES)].map(chargerDomaine));
  const pannes = domaines.flatMap((domaine) => domaine.panne ?? []);
  if (pannes.length === domaines.length) throw pannes[0].erreur;
  const chapitres = domaines.flatMap((domaine) => domaine.chapitres);
  const matieres = fusionnerMatieres(domaines.flatMap((domaine) => domaine.matieres));
  if (chapitres.some((chapitre) => chapitre.fiche)) matieres.push({ ...MATIERE_FICHES });
  return {
    matieres: trierMatieres(matieres),
    chapitres,
    enPanne: pannes.map(({ domaine }) => domaine),
    illisibles: domaines.flatMap((domaine) => domaine.illisibles),
  };
}

const enCache = new Map();

function garderEnCache(chemin, charger) {
  if (!enCache.has(chemin)) {
    const promesse = charger().catch((erreur) => {
      enCache.delete(chemin);
      throw erreur;
    });
    enCache.set(chemin, promesse);
  }
  return enCache.get(chemin);
}

function lireTexteEnCache(chemin) {
  return garderEnCache(chemin, () => lire(chemin, 'texte'));
}

export function chargerCours(chapitre) {
  return lireTexteEnCache(`contenu/${chapitre.domaine}/${chapitre.id}/cours.md`);
}

export function chargerFiche(chapitre) {
  return lireTexteEnCache(`contenu/${chapitre.domaine}/${chapitre.id}/fiche.md`);
}

function lireListeEnCache(chapitre, nom) {
  const chemin = `contenu/${chapitre.domaine}/${chapitre.id}/${nom}`;
  return garderEnCache(chemin, () =>
    lire(chemin).then(
      (liste) => (Array.isArray(liste) ? liste : []),
      (erreur) => {
        if (erreur.statut === 404) return [];
        throw erreur;
      },
    ));
}

export const chargerQuiz = (chapitre) => lireListeEnCache(chapitre, 'quiz.json');

export async function chargerExerciceAReponses(chapitre, exerciceId) {
  const exercice = (await lireListeEnCache(chapitre, 'exercices.json')).find((candidat) => candidat.id === exerciceId);
  if (!exercice) throw new Error('Exercice introuvable');
  return exercice;
}

export async function chargerVideos(chapitre) {
  if (!chapitre.avecVideos) return [];
  const chemin = `contenu/${chapitre.domaine}/${chapitre.id}/chapitre.json`;
  const meta = await garderEnCache(chemin, () => lire(chemin));
  return Array.isArray(meta?.videos) ? meta.videos : [];
}

export function chargerFichierCode(domaine, chapitreId, exerciceId, nom) {
  return lireTexteEnCache(`contenu/${domaine}/${chapitreId}/exercices/${exerciceId}/${nom}`);
}

export function prechargerExercice(exercice) {
  if (!exercice?.chapitreCle) return Promise.resolve();
  const [domaine, chapitreId] = exercice.chapitreCle.split('/');
  if (exercice.aReponses) return lireListeEnCache({ domaine, id: chapitreId }, 'exercices.json').catch(() => null);
  if (!estDomaineCode(domaine)) return Promise.resolve();
  const { extension } = LANGAGES[langageDe(domaine)];
  return Promise.all(['enonce.md', `depart.${extension}`].map((nom) => chargerFichierCode(domaine, chapitreId, exercice.id, nom).catch(() => null)));
}

export function plusTard(action) {
  if (typeof requestIdleCallback === 'function') requestIdleCallback(() => action(), { timeout: 3000 });
  else setTimeout(action, 500);
}
