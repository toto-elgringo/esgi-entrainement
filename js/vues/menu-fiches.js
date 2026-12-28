import { presentationMatiere } from '../domaines.js';
import { echapper } from '../outils.js';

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
