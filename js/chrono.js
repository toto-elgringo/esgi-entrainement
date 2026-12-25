import { estObjet } from './commun.js';

export const ESSAIS_GARDES = 30;

export function lireChrono(chrono) {
  const propre = estObjet(chrono) ? chrono : {};
  return {
    cumul: Number.isFinite(propre.cumul) && propre.cumul > 0 ? propre.cumul : 0,
    demarreLe: Number.isFinite(propre.demarreLe) ? propre.demarreLe : null,
    essais: Array.isArray(propre.essais) ? propre.essais : [],
  };
}

export function tempsEcoule(chrono, maintenant) {
  const { cumul, demarreLe } = lireChrono(chrono);
  return cumul + (demarreLe === null ? 0 : Math.max(0, maintenant - demarreLe));
}

export function etatChrono(chrono) {
  const { cumul, demarreLe } = lireChrono(chrono);
  if (demarreLe !== null) return 'en-cours';
  return cumul > 0 ? 'en-pause' : 'arrete';
}

export function demarrer(chrono, maintenant) {
  const actuel = lireChrono(chrono);
  if (actuel.demarreLe !== null) return actuel;
  return { ...actuel, demarreLe: maintenant };
}

export function mettreEnPause(chrono, maintenant) {
  const actuel = lireChrono(chrono);
  if (actuel.demarreLe === null) return actuel;
  return { ...actuel, cumul: tempsEcoule(actuel, maintenant), demarreLe: null };
}

export function terminer(chrono, maintenant, { reussis, total }) {
  const actuel = lireChrono(chrono);
  const essai = { finiLe: maintenant, duree: Math.round(tempsEcoule(actuel, maintenant)), reussis, total };
  return { cumul: 0, demarreLe: null, essais: [...actuel.essais, essai].slice(-ESSAIS_GARDES) };
}

export function abandonner(chrono) {
  return { ...lireChrono(chrono), cumul: 0, demarreLe: null };
}

const partReussie = ({ reussis, total }) => (total > 0 ? reussis / total : 0);

export function meilleurEssai(essais) {
  return essais.reduce((meilleur, essai) => {
    if (meilleur === null) return essai;
    const ecart = partReussie(essai) - partReussie(meilleur);
    return ecart > 0 || (ecart === 0 && essai.duree < meilleur.duree) ? essai : meilleur;
  }, null);
}

export function supprimerEssai(chrono, finiLe) {
  const actuel = lireChrono(chrono);
  return { ...actuel, essais: actuel.essais.filter((essai) => essai.finiLe !== finiLe) };
}

const deuxChiffres = (n) => String(n).padStart(2, '0');

export function formaterChrono(ms) {
  const secondes = Math.floor(Math.max(0, ms) / 1000);
  const heures = Math.floor(secondes / 3600);
  const minutes = Math.floor((secondes % 3600) / 60);
  const reste = secondes % 60;
  return heures > 0 ? `${heures}:${deuxChiffres(minutes)}:${deuxChiffres(reste)}` : `${deuxChiffres(minutes)}:${deuxChiffres(reste)}`;
}

export function formaterDuree(ms) {
  const secondes = Math.round(Math.max(0, ms) / 1000);
  const heures = Math.floor(secondes / 3600);
  const minutes = Math.floor((secondes % 3600) / 60);
  const reste = secondes % 60;
  if (heures > 0) return `${heures} h ${deuxChiffres(minutes)}`;
  if (minutes > 0) return reste > 0 ? `${minutes} min ${deuxChiffres(reste)} s` : `${minutes} min`;
  return `${reste} s`;
}

export function texteDureeConseillee(minutes) {
  if (!Number.isInteger(minutes) || minutes <= 0) return '';
  return formaterDuree(minutes * 60000);
}

export function depasse(ms, minutes) {
  return Number.isInteger(minutes) && minutes > 0 && ms > minutes * 60000;
}
