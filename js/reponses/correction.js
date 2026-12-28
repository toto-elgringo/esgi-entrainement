import { verifierQuestion } from './verification.js';

function corrigerAuto(reponse, evaluation) {
  if (!String(reponse ?? '').trim()) return { etat: 'illisible', message: 'Écris d’abord ta réponse.' };
  if (evaluation === true) return { etat: 'juste', message: 'Tu as indiqué que tu avais bon.', modele: true };
  if (evaluation === false) return { etat: 'faux', message: 'À revoir : compare avec la réponse attendue.', modele: true };
  return { etat: 'attente', message: '', modele: true };
}

function corrigerQuestion(question, reponse) {
  const { juste, erreur, trous } = verifierQuestion(question, reponse);
  if (trous) {
    const bonnes = trous.filter(Boolean).length;
    return { etat: juste ? 'juste' : 'faux', message: juste ? 'Juste !' : `Pas encore : ${bonnes} / ${trous.length} cases justes.`, trous };
  }
  if (juste) return { etat: 'juste', message: 'Juste !' };
  if (erreur === 'Réponse vide') return { etat: 'illisible', message: 'Pas encore de réponse.' };
  if (erreur) return { etat: 'illisible', message: `Je n’ai pas compris ta réponse : ${erreur}` };
  return { etat: 'faux', message: 'Pas encore.' };
}

export function corrigerReponses(questions, reponses) {
  return questions.map((question, index) => (question.type === 'auto'
    ? corrigerAuto(reponses[index], reponses[`evaluation-${index}`])
    : corrigerQuestion(question, reponses[index])));
}

export function bilanCorrection(corrections) {
  const compter = (etat) => corrections.filter((correction) => correction.etat === etat).length;
  return { justes: compter('juste'), enAttente: compter('attente'), total: corrections.length };
}
