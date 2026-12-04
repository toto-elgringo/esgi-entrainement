import { activerAnimations } from '../animations/index.js';
import { chargerCours } from '../catalogue.js';
import { activerExemples } from '../code/exemples.js';
import { avecChrono, avecFormules, estDomaineCode, langageDe, LANGAGES, langueDe } from '../domaines.js';
import { preparerFigures } from '../figures.js';
import { etiquetteSource } from '../menu.js';
import { colorerCode, echapper, rendreMarkdown } from '../outils.js';
import { activerVideos, sectionVideos } from '../videos.js';
import { panneauChrono } from './chrono.js';
import { bandeauSupports } from './supports.js';

function marquerLangue(article, langue) {
  if (!langue) return;
  for (const citation of article.querySelectorAll('blockquote')) {
    if (![...citation.classList].some((classe) => classe.startsWith('encart-'))) citation.lang = langue;
  }
}

export async function afficherCours(ctx, chapitre) {
  const markdown = await chargerCours(chapitre);
  if (ctx.obsolete()) return;

  const premier = chapitre.exercices[0];
  const estCode = estDomaineCode(chapitre.domaine);
  ctx.conteneur.innerHTML = `
    <p class="fil">${echapper(chapitre.titre)} · Cours ${etiquetteSource(chapitre)}</p>
    ${avecChrono(ctx.matiere) ? panneauChrono(chapitre, ctx.chrono(chapitre.cle), Date.now()) : ''}
    ${bandeauSupports(chapitre, ctx.matiere)}
    <article class="markdown">${rendreMarkdown(markdown, { formules: avecFormules(chapitre.domaine) })}</article>
    ${sectionVideos(chapitre)}
    <div class="pied-cours">
      ${chapitre.fiche ? `<a class="bouton" href="#/fiche/${chapitre.cle}">Fiche de révision</a>` : ''}
      ${chapitre.nombreQuestions > 0 ? `<a class="bouton" href="#/quiz/${chapitre.cle}">Faire le quiz</a>` : ''}
      ${premier ? `<a class="bouton principal" href="#/exercice/${chapitre.cle}/${premier.id}">Commencer les exercices →</a>` : ''}
    </div>`;
  const article = ctx.conteneur.querySelector('article');
  marquerLangue(article, langueDe(chapitre.domaine));
  preparerFigures(article, chapitre);
  activerVideos(ctx.conteneur);
  activerAnimations(article, chapitre.domaine);
  if (estCode) activerExemples(article, langageDe(chapitre.domaine));
  colorerCode(ctx.conteneur, estCode ? LANGAGES[langageDe(chapitre.domaine)].surligneur : undefined);
}
