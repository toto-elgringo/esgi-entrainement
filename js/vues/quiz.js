import { chargerQuiz } from '../catalogue.js';
import { avecFormules, estDomaineCode, langageDe, langueDe, LANGAGES } from '../domaines.js';
import { echapper } from '../outils.js';
import {
  compterBonnes,
  compterRepondues,
  estTerminee,
  lancerQuiz,
  messageScore,
  nouvellePartie,
  partieValide,
  peutReinitialiser,
  questionsDeLaPartie,
  questionsRatees,
  texteCompteur,
} from '../quiz-moteur.js';

export {
  compterBonnes,
  compterRepondues,
  estTerminee,
  messageScore,
  nouvellePartie,
  partieValide,
  peutReinitialiser,
  questionsDeLaPartie,
  questionsRatees,
  texteCompteur,
};

export async function afficherQuiz(ctx, chapitre) {
  const questions = await chargerQuiz(chapitre);
  if (ctx.obsolete()) return;
  const premier = chapitre.exercices[0];
  const options = {
    formules: avecFormules(chapitre.domaine),
    langue: langueDe(chapitre.domaine),
    surligneur: estDomaineCode(chapitre.domaine) ? LANGAGES[langageDe(chapitre.domaine)].surligneur : undefined,
  };

  if (questions.length === 0) {
    ctx.conteneur.innerHTML = `
      <section class="quiz">
        <p class="fil">${echapper(chapitre.titre)} · Quiz</p>
        <h1>Quiz : ${echapper(chapitre.titre)}</h1>
        <p class="message-vide">0 questions. Clique sur une réponse pour voir la correction.</p>
        <p>Pas encore de quiz pour ce chapitre.</p>
        <div class="score-quiz" hidden></div>
      </section>`;
    return;
  }

  const enTete = (partie) => {
    const record = ctx.progression.quiz[chapitre.cle];
    const nombre = questionsDeLaPartie(partie, questions).length;
    const intro = partie.selection
      ? `${nombre} question${nombre > 1 ? 's' : ''} ratée${nombre > 1 ? 's' : ''} à refaire.`
      : `${questions.length} questions. Clique sur une réponse pour voir la correction.${record ? ` Ton meilleur score : ${record.score} / ${record.total}.` : ''}`;
    return `
        <p class="fil">${echapper(chapitre.titre)} · Quiz</p>
        <h1>Quiz : ${echapper(chapitre.titre)}</h1>
        <p class="message-vide">${intro}</p>`;
  };

  const enregistree = ctx.partieQuiz(chapitre.cle);
  lancerQuiz({
    conteneur: ctx.conteneur,
    questions,
    partie: partieValide(enregistree, questions) ? enregistree : nouvellePartie(questions),
    enTete,
    optionsDe: () => options,
    piedScore: () => (premier ? `<a class="bouton principal" href="#/exercice/${chapitre.cle}/${premier.id}">Passer aux exercices →</a>` : ''),
    enregistrerPartie: (partie) => ctx.enregistrerPartieQuiz(chapitre.cle, partie),
    enregistrerScore: (bonnes, total) => ctx.enregistrerQuiz(chapitre.cle, bonnes, total),
  });
}
