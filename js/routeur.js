export const NOM_SITE = 'ESGI Entraînement';

const PAGES = { cours: 'Cours', quiz: 'Quiz', supports: 'Supports originaux', fiche: 'Fiche de révision' };
const VUES_DE_LECTURE = ['cours', 'fiche', 'supports'];
const PARTIES_EXERCICE = ['exercices', 'saisies', 'codes', 'affichages'];
const PARTIES_QUIZ_DU_JOUR = ['quizDuJour', 'partiesQuiz', 'notesQuiz'];

export function lireRoute(hash) {
  const [vue = '', domaine, chapitre, exerciceId] = hash.replace(/^#\/?/, '').split('/');
  if (vue === 'quiz-du-jour') return { vue, quizId: domaine || null, chapitreCle: null };
  if (vue === 'matiere') return { vue, matiereId: domaine || null, chapitreCle: null };
  return { vue, chapitreCle: domaine && chapitre ? `${domaine}/${chapitre}` : null, exerciceId };
}

export function adresseMatiere(id) {
  return id ? `#/matiere/${id}` : '#/';
}

export function titrePage(route, { chapitre, matiere }) {
  if (route.vue === 'quiz-du-jour') return `Quiz du jour · ${NOM_SITE}`;
  if (!route.vue || !chapitre) return matiere ? `${matiere.titre} · ${NOM_SITE}` : NOM_SITE;
  const page = route.vue === 'exercice'
    ? chapitre.exercices.find((exercice) => exercice.id === route.exerciceId)?.titre ?? 'Exercice'
    : PAGES[route.vue] ?? 'Cours';
  return `${page} – ${chapitre.titre} · ${NOM_SITE}`;
}

export function vueConcernee(route, touches) {
  if (VUES_DE_LECTURE.includes(route.vue)) return false;
  if (route.vue === 'exercice') {
    const cle = `${route.chapitreCle}/${route.exerciceId}`;
    return touches.some((touche) => PARTIES_EXERCICE.includes(touche.partie) && touche.cle === cle);
  }
  if (route.vue === 'quiz') return touches.some(({ partie, cle }) => partie === 'partiesQuiz' && cle === route.chapitreCle);
  if (route.vue === 'quiz-du-jour' && route.quizId) {
    return touches.some(({ partie, cle }) => PARTIES_QUIZ_DU_JOUR.includes(partie) && (cle === route.quizId || cle === `jour/${route.quizId}`));
  }
  if (route.vue === 'quiz-du-jour') return touches.some(({ partie }) => PARTIES_QUIZ_DU_JOUR.includes(partie));
  return touches.length > 0;
}
