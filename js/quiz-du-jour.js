import { appelerApi } from './api.js';

const FORMAT_JOUR = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'short', day: 'numeric', month: 'short' });
const INACTIF = { active: false, quiz: [] };

let listeEnCours = null;

export function chargerListeQuiz() {
  if (listeEnCours) return listeEnCours;
  const chargement = appelerApi('api/quiz-du-jour')
    .then((reponse) => (reponse?.active && Array.isArray(reponse.quiz) ? { active: true, quiz: reponse.quiz } : INACTIF))
    .catch((erreur) => {
      if (listeEnCours === chargement) listeEnCours = null;
      return { ...INACTIF, erreur };
    });
  listeEnCours = chargement;
  return chargement;
}

export function oublierListeQuiz() {
  listeEnCours = null;
}

export async function chargerQuizDuJour(id) {
  try {
    const quiz = await appelerApi(`api/quiz-du-jour/${encodeURIComponent(id)}`);
    return Array.isArray(quiz?.questions) && quiz.questions.length > 0 ? quiz : null;
  } catch (erreur) {
    if (erreur.statut === 404) return null;
    throw erreur;
  }
}

export function etatQuiz(resume, progression) {
  const note = progression.quizDuJour?.[resume.id] ?? null;
  const partie = progression.partiesQuiz?.[`jour/${resume.id}`];
  const repondues = Object.keys(partie?.reponses ?? {}).length;
  const aNote = typeof progression.notesQuiz?.[resume.id] === 'string';
  const etat = note ? 'fait' : repondues > 0 ? 'en-cours' : 'a-faire';
  return { etat, note: note ? { score: note.score, total: note.total } : null, repondues, aNote };
}

export function nombreAFaire(liste, progression) {
  return liste.filter((resume) => etatQuiz(resume, progression).etat !== 'fait').length;
}

export function filtrerQuiz(liste, progression, seulementAFaire) {
  return seulementAFaire ? liste.filter((resume) => etatQuiz(resume, progression).etat !== 'fait') : liste;
}

export function texteAFaire(nombre) {
  return `${nombre} à faire`;
}

export function texteEtat(etat, total) {
  if (etat.etat === 'fait') return `✓ ${etat.note.score}/${etat.note.total}`;
  if (etat.etat === 'en-cours') return `En cours (${etat.repondues}/${total})`;
  return 'À faire';
}

export function libelleCreneau(resume) {
  const date = new Date(resume.creeLe);
  if (Number.isNaN(date.getTime())) return resume.moment;
  return `${FORMAT_JOUR.format(date)} · ${resume.moment}`;
}

export function titreQuiz(resume) {
  return `Quiz du ${libelleCreneau(resume)}`;
}

export function messageFinQuizDuJour(bonnes, total) {
  const ratio = bonnes / total;
  if (ratio === 1) return 'Parfait !';
  if (ratio >= 0.75) return 'Très bien ! Relis les explications des questions ratées.';
  if (ratio >= 0.5) return 'Pas mal. Un petit tour par les cours avant de recommencer ?';
  return 'Relis les cours, puis retente le quiz.';
}
