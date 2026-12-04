import { dollarsEquilibres } from './maths/validation.js';

export const MATIERE_FICHES = { id: 'fiches', titre: 'Fiches de révision', domaine: null };

const MATIERES_SANS_FICHES = ['examens-blancs', MATIERE_FICHES.id];

export const LARGEUR_PANNEAU = { min: 280, defaut: 420, maxPart: 0.6 };

export function estMatiereFiches(matiere) {
  return matiere === MATIERE_FICHES.id;
}

export function sectionsFiches(matieres, chapitres) {
  return matieres
    .filter((matiere) => !MATIERES_SANS_FICHES.includes(matiere.id))
    .map((matiere) => ({
      matiere: matiere.id,
      titre: matiere.titre,
      chapitres: chapitres.filter((chapitre) => chapitre.fiche && chapitre.matieres.includes(matiere.id)),
    }))
    .filter((section) => section.chapitres.length > 0);
}

export function compterFiches(sections) {
  return new Set(sections.flatMap((section) => section.chapitres.map((chapitre) => chapitre.cle))).size;
}

export function sectionDeFiche(sections, cle, preferee = null) {
  const avecFiche = sections.filter((section) => section.chapitres.some((chapitre) => chapitre.cle === cle));
  return avecFiche.find((section) => section.matiere === preferee) ?? avecFiche[0] ?? null;
}

export function fichesVoisines(sections, cle, preferee = null) {
  const section = sectionDeFiche(sections, cle, preferee);
  if (!section) return { section: null, precedente: null, suivante: null };
  const index = section.chapitres.findIndex((chapitre) => chapitre.cle === cle);
  return { section, precedente: section.chapitres[index - 1] ?? null, suivante: section.chapitres[index + 1] ?? null };
}

export function choixPanneau(sections, choix = {}, chapitreOuvert = null, matiereOuverte = null) {
  if (sections.length === 0) return null;
  const enregistree = sections.find((section) => section.matiere === choix.matiere);
  if (enregistree?.chapitres.some((chapitre) => chapitre.cle === choix.cle)) return { matiere: enregistree.matiere, cle: choix.cle };
  if (chapitreOuvert?.fiche) {
    const section = sectionDeFiche(sections, chapitreOuvert.cle, matiereOuverte);
    if (section) return { matiere: section.matiere, cle: chapitreOuvert.cle };
  }
  const section = enregistree ?? sections.find((candidate) => candidate.matiere === matiereOuverte) ?? sections[0];
  return { matiere: section.matiere, cle: section.chapitres[0].cle };
}

export function bornerLargeur(largeur, largeurFenetre) {
  const max = Math.max(LARGEUR_PANNEAU.min, Math.round(largeurFenetre * LARGEUR_PANNEAU.maxPart));
  if (!Number.isFinite(largeur)) return Math.min(LARGEUR_PANNEAU.defaut, max);
  return Math.min(Math.max(Math.round(largeur), LARGEUR_PANNEAU.min), max);
}

export function problemesFiche(texte, { formules = false } = {}) {
  if (texte === null || texte === undefined) return [];
  if (texte.trim() === '') return ['fiche.md vide'];
  const problemes = [];
  if (!/^# \S/.test(texte.trimStart())) problemes.push('fiche.md : doit commencer par « # Titre du chapitre »');
  if (formules && !dollarsEquilibres(texte)) problemes.push('fiche.md : un « $ » n’est pas fermé');
  return problemes;
}
