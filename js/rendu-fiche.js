import { chargerFiche } from './catalogue.js';
import { avecFormules, optionsRendu } from './domaines.js';
import { chargerFormules, colorerCode, rendreMarkdown } from './outils.js';

export function rendreFiche(element, chapitre, markdown) {
  const { formules, surligneur } = optionsRendu(chapitre.domaine);
  element.innerHTML = rendreMarkdown(markdown, { formules });
  colorerCode(element, surligneur);
}

export async function lireFiche(chapitre) {
  const [markdown] = await Promise.all([chargerFiche(chapitre), avecFormules(chapitre.domaine) ? chargerFormules() : null]);
  return markdown;
}
