import { chargerFiche } from '../catalogue.js';
import { avecFormules, estDomaineCode, langageDe, LANGAGES, presentationMatiere } from '../domaines.js';
import { compterFiches, fichesVoisines } from '../fiches.js';
import { chargerFormules, colorerCode, echapper, rendreMarkdown } from '../outils.js';

export const lienFiche = (chapitre) => `#/fiche/${chapitre.cle}`;

export const cleSectionMenu = (matiere) => `fiches:${matiere}`;

function lienMenuFiche(chapitre, actif) {
  const href = lienFiche(chapitre);
  const estActif = href === actif;
  return `<a class="lien-menu${estActif ? ' actif' : ''}" href="${href}"${estActif ? ' aria-current="page"' : ''}>${echapper(chapitre.titre)}</a>`;
}

export function dessinerMenuFiches(conteneur, sections, ouverts, actif) {
  if (sections.length === 0) {
    conteneur.innerHTML = '<p class="menu-vide">Aucune fiche de révision pour l’instant.</p>';
    return;
  }
  conteneur.innerHTML = sections.map((section) => {
    const cle = cleSectionMenu(section.matiere);
    const ouvert = ouverts.has(cle);
    return `
      <div class="chapitre-menu${ouvert ? ' ouvert' : ''}">
        <button class="chapitre-titre" data-chapitre="${cle}" title="${echapper(section.titre)}" aria-expanded="${ouvert}">
          <span class="numero">${presentationMatiere(section.matiere).icone}</span>
          <span class="nom">${echapper(section.titre)}</span>
          <span class="compteur">${section.chapitres.length}</span>
        </button>
        <div class="chapitre-liens">${section.chapitres.map((chapitre) => lienMenuFiche(chapitre, actif)).join('')}</div>
      </div>`;
  }).join('');
}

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

export function rendreFiche(element, chapitre, markdown) {
  element.innerHTML = rendreMarkdown(markdown, { formules: avecFormules(chapitre.domaine) });
  colorerCode(element, estDomaineCode(chapitre.domaine) ? LANGAGES[langageDe(chapitre.domaine)].surligneur : undefined);
}

export async function lireFiche(chapitre) {
  const [markdown] = await Promise.all([chargerFiche(chapitre), avecFormules(chapitre.domaine) ? chargerFormules() : null]);
  return markdown;
}

function lienVoisine(chapitre, sens) {
  if (!chapitre) return '<span></span>';
  const texte = sens === 'precedente' ? `← ${echapper(chapitre.titre)}` : `${echapper(chapitre.titre)} →`;
  return `<a class="bouton discret" href="${lienFiche(chapitre)}">${texte}</a>`;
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
    <nav class="navigation-exercices" aria-label="Fiches voisines">${lienVoisine(precedente, 'precedente')}${lienVoisine(suivante, 'suivante')}</nav>`;
  rendreFiche(ctx.conteneur.querySelector('article'), chapitre, markdown);
}
