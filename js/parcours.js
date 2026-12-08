import { SECTIONS, titreSection } from './domaines.js';

const ORDRE_SECTIONS = Object.keys(SECTIONS);

function rangSection(domaine) {
  const rang = ORDRE_SECTIONS.indexOf(domaine);
  return rang === -1 ? ORDRE_SECTIONS.length : rang;
}

function comparerExamens(a, b) {
  if (!a.examen || !b.examen) return Number(Boolean(a.examen)) - Number(Boolean(b.examen));
  return a.examen.localeCompare(b.examen, 'fr', { numeric: true });
}

export function trierParSection(chapitres) {
  return [...chapitres].sort((a, b) => rangSection(a.domaine) - rangSection(b.domaine) || comparerExamens(a, b));
}

export function sectionsDeChapitres(chapitres) {
  const sections = [];
  for (const chapitre of chapitres) {
    let section = sections.at(-1);
    if (section?.domaine !== chapitre.domaine) {
      section = { domaine: chapitre.domaine, titre: titreSection(chapitre.domaine), chapitres: [], parties: [] };
      sections.push(section);
    }
    section.chapitres.push(chapitre);
    const examen = chapitre.examen ?? null;
    const partie = section.parties.at(-1);
    if (partie && partie.titre === examen) partie.chapitres.push(chapitre);
    else section.parties.push({ titre: examen, chapitres: [chapitre] });
  }
  return sections;
}

export function cleExercice(chapitreCle, exerciceId) {
  return `${chapitreCle}/${exerciceId}`;
}

export function chapitresDeMatiere(chapitres, matiere) {
  if (!matiere) return [];
  return chapitres.filter((chapitre) => chapitre.matieres.includes(matiere));
}

export function listeExercices(chapitres) {
  return chapitres.flatMap((chapitre) =>
    chapitre.exercices.map((exercice) => ({ ...exercice, chapitreCle: chapitre.cle })),
  );
}

export function lienExercice(exercice) {
  return `#/exercice/${exercice.chapitreCle}/${exercice.id}`;
}

export function estReussi(progression, chapitreCle, exerciceId) {
  return Boolean(progression.exercices[cleExercice(chapitreCle, exerciceId)]?.reussi);
}

export function voisins(chapitres, chapitreCle, exerciceId) {
  const liste = listeExercices(chapitres);
  const index = liste.findIndex((exercice) => exercice.chapitreCle === chapitreCle && exercice.id === exerciceId);
  if (index === -1) return { precedent: null, suivant: null };
  return {
    precedent: liste[index - 1] ?? null,
    suivant: liste[index + 1] ?? null,
  };
}

export function prochainExercice(chapitres, progression) {
  return listeExercices(chapitres).find((exercice) => !estReussi(progression, exercice.chapitreCle, exercice.id)) ?? null;
}

export function compterProgression(chapitres, progression) {
  const exercices = listeExercices(chapitres);
  return {
    reussis: exercices.filter((exercice) => estReussi(progression, exercice.chapitreCle, exercice.id)).length,
    total: exercices.length,
  };
}
