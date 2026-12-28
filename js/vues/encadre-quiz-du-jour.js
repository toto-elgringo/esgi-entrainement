import { echapper } from '../outils.js';
import { chargerListeQuiz, etatQuiz, libelleCreneau, nombreAFaire, texteAFaire, texteEtat } from '../quiz-du-jour.js';

function blocDernier(dernier, progression) {
  const etat = etatQuiz(dernier, progression);
  const lien = `#/quiz-du-jour/${echapper(dernier.id)}`;
  const action = etat.etat === 'fait'
    ? `<a class="bouton" href="${lien}">${echapper(texteEtat(etat, dernier.nombreQuestions))} · Revoir</a>`
    : `<a class="bouton principal" href="${lien}">${etat.etat === 'en-cours' ? `Reprendre le quiz (${etat.repondues}/${dernier.nombreQuestions})` : 'Faire le quiz'}</a>`;
  return `
    <span class="encadre-quiz-dernier">Dernier : <strong>${echapper(libelleCreneau(dernier))}</strong> · ${echapper(dernier.groupe)}</span>
    <div class="encadre-quiz-actions">${action}</div>`;
}

export async function remplirEncadreQuizDuJour(ctx, zone) {
  const { active, quiz } = await chargerListeQuiz();
  if (ctx.obsolete() || !zone?.isConnected || !active) return;
  const aFaire = nombreAFaire(quiz, ctx.progression);
  const dernier = quiz[0];
  zone.innerHTML = `
    <div class="encadre-quiz-texte">
      <div class="encadre-quiz-titre"><strong>🧠 Quiz du jour</strong><span class="badge-quiz${aFaire === 0 ? ' vide' : ''}">${texteAFaire(aFaire)}</span></div>
      ${dernier ? blocDernier(dernier, ctx.progression) : '<span class="encadre-quiz-dernier">Aucun quiz pour l’instant : le prochain arrive à 8 h ou à 20 h.</span>'}
    </div>
    <a class="lien-discret" href="#/quiz-du-jour">Voir tous les quiz du jour →</a>`;
  zone.hidden = false;
}

export function dessinerLienQuizDuJour(lien, { active, quiz }, progression, hash) {
  lien.hidden = !active;
  if (!active) return;
  const aFaire = nombreAFaire(quiz, progression);
  const badge = lien.querySelector('[data-badge]');
  badge.textContent = String(aFaire);
  badge.hidden = aFaire === 0;
  const actif = hash === '#/quiz-du-jour' || hash.startsWith('#/quiz-du-jour/');
  lien.classList.toggle('actif', actif);
  if (actif) lien.setAttribute('aria-current', 'page');
  else lien.removeAttribute('aria-current');
}
