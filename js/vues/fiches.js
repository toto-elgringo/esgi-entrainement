import { presentationMatiere } from '../domaines.js';
import { navigationVoisins } from '../exercice-commun.js';
import { compterFiches, fichesVoisines } from '../fiches.js';
import { echapper } from '../outils.js';
import { lireFiche, rendreFiche } from '../rendu-fiche.js';
import { lienFiche } from './menu-fiches.js';

function carteFiche(chapitre, numero) {
  return `
    <article class="carte-chapitre carte-fiche">
      <div><span class="numero">${String(numero).padStart(2, '0')}</span></div>
      <h3><a href="${lienFiche(chapitre)}">${echapper(chapitre.titre)}</a></h3>
      ${chapitre.description ? `<p>${echapper(chapitre.description)}</p>` : ''}
      <div class="carte-liens">
        <a href="${lienFiche(chapitre)}">Fiche</a>
        <a href="#/cours/${chapitre.cle}">Cours complet</a>
      </div>
    </article>`;
}

export function afficherAccueilFiches(ctx, sections) {
  const blocs = sections.map((section) => `
    <section class="section-sujets" style="--couleur-matiere: ${presentationMatiere(section.matiere).couleur}">
      <h3 class="titre-section">${echapper(section.titre)}</h3>
      <div class="grille-chapitres">${section.chapitres.map((chapitre, index) => carteFiche(chapitre, index + 1)).join('')}</div>
    </section>`).join('');
  ctx.conteneur.innerHTML = `
    <section class="accueil">
      <h1>Fiches de révision</h1>
      <p class="accueil-intro">L’essentiel de chaque cours, sans les explications : formules, définitions et règles à connaître. ${compterFiches(sections)} fiches, rangées par matière.</p>
      <p class="accueil-intro">Pendant un exercice, le bouton <strong>Fiches</strong> en haut à droite (ou <kbd>Ctrl</kbd> + <kbd>Maj</kbd> + <kbd>B</kbd>) ouvre une fiche à côté.</p>
      ${blocs || '<p class="message-vide">Aucune fiche pour l’instant.</p>'}
    </section>`;
}

export async function afficherFiche(ctx, chapitre, sections, matierePreferee) {
  const markdown = await lireFiche(chapitre);
  if (ctx.obsolete()) return;
  const { section, precedente, suivante } = fichesVoisines(sections, chapitre.cle, matierePreferee);
  ctx.conteneur.innerHTML = `
    <p class="fil">${section ? `${echapper(section.titre)} · ` : ''}Fiche de révision</p>
    <article class="markdown fiche"></article>
    <div class="pied-cours">
      <a class="bouton" href="#/cours/${chapitre.cle}">Lire le cours complet</a>
      ${chapitre.exercices.length > 0 ? `<a class="bouton" href="#/exercice/${chapitre.cle}/${chapitre.exercices[0].id}">Faire les exercices</a>` : ''}
    </div>
    ${navigationVoisins(precedente, suivante, { nom: 'Fiches voisines', adresse: lienFiche })}`;
  rendreFiche(ctx.conteneur.querySelector('article'), chapitre, markdown);
}
