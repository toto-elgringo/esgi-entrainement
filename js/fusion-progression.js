import { estObjet } from './commun.js';

export const PARTIES = ['exercices', 'quiz', 'saisies', 'codes', 'partiesQuiz', 'affichages', 'quizDuJour', 'notesQuiz', 'chronos'];
export const PARTIES_GARDEES_A_ZERO = ['notesQuiz'];

const CLES_INTERDITES = ['__proto__', 'constructor', 'prototype'];

const LONGUEUR_MAX_CLE = 300;
const LONGUEUR_MAX_CODE = 500_000;

export function progressionVide() {
  return Object.fromEntries(PARTIES.map((partie) => [partie, {}]));
}

const entierPositif = (n) => Number.isInteger(n) && n >= 0;

const exerciceValide = (valeur) => estObjet(valeur) && entierPositif(valeur.essais) && typeof valeur.reussi === 'boolean';

const quizValide = (valeur) => estObjet(valeur)
  && typeof valeur.score === 'number' && Number.isFinite(valeur.score) && valeur.score >= 0
  && Number.isInteger(valeur.total) && valeur.total > 0
  && valeur.score <= valeur.total;

const noteValide = (valeur) => typeof valeur === 'string' && valeur.length >= 1 && valeur.length <= 20000;

const dureeValide = (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0;

const essaiValide = (essai) => estObjet(essai)
  && typeof essai.finiLe === 'number' && Number.isFinite(essai.finiLe)
  && dureeValide(essai.duree)
  && entierPositif(essai.reussis) && entierPositif(essai.total) && essai.reussis <= essai.total;

const chronoValide = (valeur) => estObjet(valeur)
  && dureeValide(valeur.cumul)
  && (valeur.demarreLe === null || (typeof valeur.demarreLe === 'number' && Number.isFinite(valeur.demarreLe)))
  && Array.isArray(valeur.essais) && valeur.essais.length <= 100 && valeur.essais.every(essaiValide);

export function changementValide(changement) {
  if (!estObjet(changement)) return false;
  const { partie, cle, valeur, faitLe } = changement;
  if (!PARTIES.includes(partie)) return false;
  if (typeof cle !== 'string' || cle === '' || cle.length > LONGUEUR_MAX_CLE || CLES_INTERDITES.includes(cle)) return false;
  if (typeof faitLe !== 'number' || !Number.isFinite(faitLe)) return false;
  if (valeur === undefined) return false;
  if (valeur === null) return true;
  if (partie === 'exercices') return exerciceValide(valeur);
  if (partie === 'quiz' || partie === 'quizDuJour') return quizValide(valeur);
  if (partie === 'notesQuiz') return noteValide(valeur);
  if (partie === 'chronos') return chronoValide(valeur);
  if (partie === 'codes') return typeof valeur === 'string' && valeur.length <= LONGUEUR_MAX_CODE;
  return estObjet(valeur);
}

export function clesModifiees(avant, apres) {
  return PARTIES.flatMap((partie) => {
    const anciennes = avant?.[partie] ?? {};
    const nouvelles = apres?.[partie] ?? {};
    return [...new Set([...Object.keys(anciennes), ...Object.keys(nouvelles)])]
      .filter((cle) => JSON.stringify(anciennes[cle]) !== JSON.stringify(nouvelles[cle]))
      .map((cle) => ({ partie, cle }));
  });
}

function fusionnerExercice(existant, recu) {
  if (!estObjet(existant)) return recu;
  return {
    essais: Math.max(existant.essais ?? 0, recu.essais ?? 0),
    reussi: Boolean(existant.reussi || recu.reussi),
  };
}

function fusionnerQuiz(existant, recu) {
  if (!estObjet(existant)) return recu;
  return recu.score / recu.total > existant.score / existant.total ? recu : existant;
}

export function appliquerChangement(etat, { partie, cle, valeur, faitLe }) {
  const { progression, dates, supprimes } = etat;
  const id = `${partie}/${cle}`;
  const cumul = partie === 'exercices' || partie === 'quiz' || partie === 'quizDuJour';
  const actuel = () => (Object.hasOwn(progression[partie], cle) ? progression[partie][cle] : null);

  if (valeur === null) {
    if (Object.hasOwn(dates, id) && dates[id] > faitLe) return { retenu: false, valeur: actuel() };
    delete progression[partie][cle];
    delete dates[id];
    supprimes[id] = Math.max(supprimes[id] ?? faitLe, faitLe);
    return { retenu: true, valeur: null };
  }

  if (Object.hasOwn(supprimes, id) && supprimes[id] > faitLe) return { retenu: false, valeur: actuel() };

  if (cumul) {
    const existant = actuel();
    progression[partie][cle] = partie === 'exercices' ? fusionnerExercice(existant, valeur) : fusionnerQuiz(existant, valeur);
    dates[id] = Math.max(dates[id] ?? faitLe, faitLe);
  } else {
    if (Object.hasOwn(dates, id) && dates[id] >= faitLe && Object.hasOwn(progression[partie], cle)) {
      return { retenu: false, valeur: actuel() };
    }
    progression[partie][cle] = valeur;
    dates[id] = faitLe;
  }
  return { retenu: true, valeur: progression[partie][cle] };
}
