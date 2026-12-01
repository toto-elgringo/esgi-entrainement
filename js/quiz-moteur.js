import { colorerCode, rendreMarkdown, rendreMarkdownEnLigne } from './outils.js';

const LETTRES = ['A', 'B', 'C', 'D', 'E', 'F'];

function melangerTableau(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

export function messageScore(bonnes, total) {
  const ratio = bonnes / total;
  if (ratio === 1) return 'Parfait, tu maîtrises ce chapitre !';
  if (ratio >= 0.75) return 'Très bien ! Relis les explications des questions ratées.';
  if (ratio >= 0.5) return 'Pas mal. Un petit tour par le cours avant de recommencer ?';
  return 'Relis le cours, puis retente le quiz.';
}

export function nouvellePartie(questions, selection = null, { melanger = true } = {}) {
  const partie = {
    ordres: questions.map((question) => {
      const ordre = question.choix.map((_, position) => position);
      return melanger ? melangerTableau(ordre) : ordre;
    }),
    reponses: {},
  };
  if (selection) partie.selection = [...selection];
  return partie;
}

export function questionsDeLaPartie(partie, questions) {
  return Array.isArray(partie?.selection) ? partie.selection : questions.map((_, index) => index);
}

export function partieValide(partie, questions) {
  const selectionValide = partie?.selection === undefined
    || (Array.isArray(partie.selection)
      && partie.selection.length > 0
      && partie.selection.every((index) => Number.isInteger(index) && index >= 0 && index < questions.length));
  return Array.isArray(partie?.ordres)
    && Boolean(partie.reponses)
    && typeof partie.reponses === 'object'
    && selectionValide
    && partie.ordres.length === questions.length
    && partie.ordres.every((ordre, index) => ordre.length === questions[index].choix.length);
}

export function compterBonnes(partie, questions) {
  return questionsDeLaPartie(partie, questions).filter((index) => partie.reponses[index] === questions[index].reponse).length;
}

export function compterRepondues(partie, questions) {
  return questionsDeLaPartie(partie, questions).filter((index) => partie.reponses[index] !== undefined).length;
}

export function estTerminee(partie, questions) {
  const indices = questionsDeLaPartie(partie, questions);
  return indices.length > 0 && indices.every((index) => partie.reponses[index] !== undefined);
}

export function questionsRatees(partie, questions) {
  return questionsDeLaPartie(partie, questions).filter((index) => partie.reponses[index] !== undefined && partie.reponses[index] !== questions[index].reponse);
}

export function peutReinitialiser(partie) {
  return Array.isArray(partie?.selection) || Object.keys(partie?.reponses ?? {}).length > 0;
}

export function htmlQuestion(texte, entete, { formules = true, langue } = {}) {
  const attributLangue = langue ? ` lang="${langue}"` : '';
  if (!texte.includes('\n')) return `<p class="question-texte">${entete}<span${attributLangue}>${rendreMarkdownEnLigne(texte, { formules })}</span></p>`;
  return assemblerQuestion(rendreMarkdown(texte, { formules }), entete, attributLangue);
}

export function assemblerQuestion(html, entete, attributLangue = '') {
  const contenu = html.startsWith('<p>') ? html.replace('<p>', () => `<p>${entete}`) : `<p>${entete}</p>${html}`;
  return `<div class="question-texte markdown"${attributLangue}>${contenu}</div>`;
}

export function positionCentree({ hautElement, hautZone, defilement, hauteurZone, hauteurElement }) {
  return Math.max(0, hautElement - hautZone + defilement - (hauteurZone - hauteurElement) / 2);
}

function centrerDansLaZone(element) {
  const zone = element.closest('.contenu');
  if (!zone) return;
  const top = positionCentree({
    hautElement: element.getBoundingClientRect().top,
    hautZone: zone.getBoundingClientRect().top,
    defilement: zone.scrollTop,
    hauteurZone: zone.clientHeight,
    hauteurElement: element.offsetHeight,
  });
  zone.scrollTo({ top, behavior: 'smooth' });
}

export function texteCompteur(partie, questions) {
  const total = questionsDeLaPartie(partie, questions).length;
  const repondues = compterRepondues(partie, questions);
  const bonnes = compterBonnes(partie, questions);
  const position = Math.min(repondues + 1, total);
  return `Question ${position} / ${total} · ${bonnes} bonne${bonnes > 1 ? 's' : ''}`;
}

export function lancerQuiz({
  conteneur,
  questions,
  partie: partieInitiale,
  enTete,
  optionsDe,
  apresCorrection = () => '',
  etiquetteDe = () => '',
  piedScore = () => '',
  enregistrerPartie,
  enregistrerScore,
  melanger = true,
  messageFin = messageScore,
}) {
  conteneur.innerHTML = '<div class="quiz-zone-haut"></div><div class="quiz-zone-bas"></div>';
  const zoneHaut = conteneur.querySelector('.quiz-zone-haut');
  const zoneBas = conteneur.querySelector('.quiz-zone-bas');

  function blocQuestion(question, index, numero, ordre) {
    const { formules, langue } = optionsDe(question);
    const attributLangue = langue ? ` lang="${langue}"` : '';
    const enLigne = (texte) => rendreMarkdownEnLigne(texte, { formules });
    const choix = ordre
      .map((position, rang) => `<button data-choix="${position}"${attributLangue}>${melanger ? '' : `<span class="lettre">${LETTRES[rang]})</span> `}${enLigne(question.choix[position])}</button>`)
      .join('');
    return `
      <div class="question" data-index="${index}">
        ${htmlQuestion(question.question, `<span class="numero">${numero}.</span>${etiquetteDe(question)}`, { formules, langue })}
        <div class="choix">${choix}</div>
        <div class="explication markdown" role="status" tabindex="-1" hidden></div>
      </div>`;
  }

  function corrigerQuestion(bloc, question, choisi) {
    const juste = choisi === question.reponse;
    bloc.querySelectorAll('button[data-choix]').forEach((choix) => {
      const position = Number(choix.dataset.choix);
      choix.disabled = true;
      if (position === question.reponse) choix.classList.add('correct');
      if (position === choisi && !juste) choix.classList.add('incorrect');
    });

    const { formules, surligneur } = optionsDe(question);
    const explication = bloc.querySelector('.explication');
    explication.innerHTML = `<p><strong>${juste ? 'Bonne réponse !' : 'Raté.'}</strong></p>${rendreMarkdown(question.explication, { formules })}${apresCorrection(question)}`;
    colorerCode(explication, surligneur);
    explication.hidden = false;
    return explication;
  }

  function afficherScore(section, partie) {
    const bonnes = compterBonnes(partie, questions);
    const total = questionsDeLaPartie(partie, questions).length;
    const ratees = questionsRatees(partie, questions).length;
    const score = section.querySelector('.score-quiz');
    score.innerHTML = `
      <div class="valeur">${bonnes} / ${total}</div>
      <p>${partie.selection ? 'Questions ratées revues.' : messageFin(bonnes, total)}</p>
      <div class="barre-outils centree">
        ${ratees > 0 ? `<button class="bouton" data-refaire-ratees>Refaire seulement les questions ratées (${ratees})</button>` : ''}
        <button class="bouton" data-recommencer>Recommencer tout le quiz</button>
        ${piedScore()}
      </div>`;
    score.hidden = false;
    return score;
  }

  function demarrer(partie) {
    const indices = questionsDeLaPartie(partie, questions);

    zoneHaut.innerHTML = `
      <section class="quiz">
        ${enTete(partie)}
        <div class="compteur-quiz"><span data-compteur></span><button class="bouton discret" data-recommencer hidden>↺ Réinitialiser le quiz</button></div>${indices.map((index, rang) => blocQuestion(questions[index], index, rang + 1, partie.ordres[index])).join('')}
        <div class="score-quiz" hidden></div>
      </section>`;

    const section = zoneHaut.querySelector('.quiz');
    const compteur = section.querySelector('[data-compteur]');
    const reinitialiser = section.querySelector('.compteur-quiz [data-recommencer]');
    const blocDe = (index) => section.querySelector(`.question[data-index="${index}"]`);
    const majCompteur = () => {
      compteur.textContent = estTerminee(partie, questions) ? `Terminé · ${compterBonnes(partie, questions)} / ${indices.length} bonnes` : texteCompteur(partie, questions);
      reinitialiser.hidden = !peutReinitialiser(partie);
    };
    indices.forEach((index) => {
      colorerCode(blocDe(index).querySelector('.question-texte'), optionsDe(questions[index]).surligneur);
      if (partie.reponses[index] !== undefined) corrigerQuestion(blocDe(index), questions[index], partie.reponses[index]);
    });
    majCompteur();
    if (estTerminee(partie, questions)) afficherScore(section, partie);

    const relancer = (nouvelle) => {
      enregistrerPartie(nouvelle);
      demarrer(nouvelle);
      conteneur.scrollTop = 0;
    };

    section.addEventListener('click', (evenement) => {
      if (evenement.target.closest('[data-recommencer]')) {
        relancer(nouvellePartie(questions, null, { melanger }));
        return;
      }
      if (evenement.target.closest('[data-refaire-ratees]')) {
        relancer(nouvellePartie(questions, questionsRatees(partie, questions), { melanger }));
        return;
      }
      const bouton = evenement.target.closest('button[data-choix]');
      if (!bouton || bouton.disabled) return;

      const index = Number(bouton.closest('.question').dataset.index);
      partie.reponses[index] = Number(bouton.dataset.choix);
      enregistrerPartie(partie);
      corrigerQuestion(blocDe(index), questions[index], partie.reponses[index]).focus({ preventScroll: true });
      majCompteur();

      if (estTerminee(partie, questions)) {
        if (!partie.selection) enregistrerScore(compterBonnes(partie, questions), questions.length);
        centrerDansLaZone(afficherScore(section, partie));
      }
    });
  }

  demarrer(partieInitiale);
  return zoneBas;
}
