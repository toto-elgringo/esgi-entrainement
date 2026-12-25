import { estDomaineCode } from './domaines.js';
import { echapper } from './outils.js';
import { compterProgression, estReussi, sectionsDeChapitres } from './parcours.js';
import { supportsDeChapitre } from './supports.js';

export function barreProgression(reussis, total) {
  const pourcentage = total === 0 ? 0 : Math.round((reussis / total) * 100);
  const complete = total > 0 && reussis === total ? ' complete' : '';
  return `<div class="barre"><div class="barre-remplie${complete}" style="width: ${pourcentage}%"></div></div>`;
}

export function etiquetteSource(chapitre) {
  if (estDomaineCode(chapitre.domaine)) {
    return chapitre.source === 'cours'
      ? '<span class="etiquette etiquette-source">Cours ESGI</span>'
      : '<span class="etiquette etiquette-fondamentaux">Fondamental</span>';
  }
  return chapitre.source ? `<span class="etiquette etiquette-source">${echapper(chapitre.source)}</span>` : '';
}

function lien(href, texte, { classes = '', detail = '', actif }) {
  const estActif = href === actif || actif?.startsWith(`${href}/`);
  const classeActif = estActif ? ' actif' : '';
  const courant = estActif ? ' aria-current="page"' : '';
  return `<a class="lien-menu ${classes}${classeActif}" href="${href}"${courant}>${texte}${detail ? `<span class="detail">${detail}</span>` : ''}</a>`;
}

function dessinerChapitre(chapitre, numero, progression, ouvert, actif, matiere) {
  const { reussis, total } = compterProgression([chapitre], progression);
  const quiz = progression.quiz[chapitre.cle];
  const supports = supportsDeChapitre(chapitre, matiere);
  const liens = [
    lien(`#/cours/${chapitre.cle}`, 'Cours', { classes: 'special', actif }),
    supports.length > 0 ? lien(`#/supports/${chapitre.cle}`, 'Supports originaux', { classes: 'special', detail: String(supports.length), actif }) : '',
    chapitre.nombreQuestions > 0
      ? lien(`#/quiz/${chapitre.cle}`, 'Quiz', { classes: 'special', detail: quiz ? `${echapper(quiz.score)}/${echapper(quiz.total)}` : '', actif })
      : '',
    ...chapitre.exercices.map((exercice) => {
      const reussi = estReussi(progression, chapitre.cle, exercice.id);
      const pastille = `<span class="pastille" aria-hidden="true">${reussi ? '✓' : ''}</span>`;
      return lien(`#/exercice/${chapitre.cle}/${exercice.id}`, `${pastille}${echapper(exercice.titre)}${reussi ? '<span class="pour-lecteur"> (réussi)</span>' : ''}`, {
        classes: reussi ? 'reussi' : '',
        actif,
      });
    }),
  ].join('');

  return `
    <div class="chapitre-menu${ouvert ? ' ouvert' : ''}">
      <button class="chapitre-titre" data-chapitre="${chapitre.cle}" title="${echapper(chapitre.titre)}" aria-expanded="${ouvert}">
        <span class="numero">${String(numero).padStart(2, '0')}</span>
        <span class="nom">${echapper(chapitre.titre)}</span>
        <span class="compteur${total > 0 && reussis === total ? ' complet' : ''}">${reussis}/${total}</span>
      </button>
      <div class="chapitre-liens">${liens}</div>
    </div>`;
}

export function garderFocus(conteneur, dessiner) {
  const actif = conteneur.contains(document.activeElement) ? document.activeElement : null;
  const attribut = actif?.dataset.chapitre ? 'data-chapitre' : 'href';
  const valeur = actif?.getAttribute(attribut);
  dessiner();
  if (valeur) conteneur.querySelector(`[${attribut}="${CSS.escape(valeur)}"]`)?.focus({ preventScroll: true });
}

export function dessinerMenu(conteneur, chapitres, progression, ouverts, actif, matiere, { sections = false } = {}) {
  if (chapitres.length === 0) {
    conteneur.innerHTML = '<p class="menu-vide">Choisis une matière pour voir ses chapitres.</p>';
    return;
  }
  const dessiner = (chapitre) => dessinerChapitre(chapitre, chapitres.indexOf(chapitre) + 1, progression, ouverts.has(chapitre.cle), actif, matiere);
  conteneur.innerHTML = sections
    ? sectionsDeChapitres(chapitres).map((section) => `<p class="section-menu">${echapper(section.titre)}</p>${section.parties.map((partie) => `${partie.titre ? `<p class="sous-section-menu">${echapper(partie.titre)}</p>` : ''}${partie.chapitres.map(dessiner).join('')}`).join('')}`).join('')
    : chapitres.map(dessiner).join('');
}

export function dessinerProgressionGlobale(conteneur, chapitres, progression) {
  if (chapitres.length === 0) {
    conteneur.innerHTML = '';
    return;
  }
  const { reussis, total } = compterProgression(chapitres, progression);
  conteneur.innerHTML = `${barreProgression(reussis, total)}<span>${reussis} / ${total}<span class="mot-exercices"> exercices</span></span>`;
}
