import { chargerFeuille } from '../chargeur.js';
import { html, identifiantUnique } from './outils.js';

const FEUILLE_COMMUNE = 'css/animations.css';

export const FAMILLES = {
  maths: {
    noms: ['venn', 'quantificateurs', 'somme-gauss', 'exp-ln', 'tangente', 'integrale', 'vecteurs'],
    charger: () => import('./maths.js').then((module) => module.animationsMaths),
    feuilles: ['css/animations-maths.css'],
  },
  combinatoire: {
    noms: ['croissance', 'recuit', 'voyageur', 'roulette', 'tournoi', 'croisement', 'plne', 'classes'],
    charger: () => import('./combinatoire.js').then((module) => module.animationsCombinatoire),
    feuilles: ['css/animations-combinatoire.css'],
  },
  code: {
    noms: ['memoire-pointeurs', 'liste-chainee', 'ownership', 'durees-de-vie', 'iterateurs', 'decoupage', 'references', 'classes-objets'],
    charger: () => import('./code.js').then((module) => module.animationsCode),
    feuilles: ['css/animations-lecteur.css', 'css/animations-code.css'],
  },
  tris: {
    noms: ['recherche', 'tri', 'partition'],
    charger: () => import('./tris.js').then((module) => module.animationsTris),
    feuilles: ['css/animations-lecteur.css', 'css/animations-tris.css'],
  },
  anglais: {
    noms: ['frise-des-temps', 'cartes-vocabulaire', 'chrono-toeic'],
    charger: () => import('./anglais.js').then((module) => module.animationsAnglais),
    feuilles: ['css/animations-anglais.css'],
  },
  sig: {
    noms: ['couches', 'shapefile', 'coordonnees'],
    charger: () => import('./sig.js').then((module) => module.animationsSig),
    feuilles: ['css/animations-anglais.css'],
  },
};

const familles = new Map();

export function chargerFamille(nom) {
  if (!familles.has(nom)) {
    const { charger, feuilles } = FAMILLES[nom];
    const styles = [FEUILLE_COMMUNE, ...feuilles].map((href) => chargerFeuille(href).catch(() => null));
    const promesse = Promise.all([charger(), ...styles])
      .then(([animations]) => animations)
      .catch((erreur) => {
        familles.delete(nom);
        throw erreur;
      });
    familles.set(nom, promesse);
  }
  return familles.get(nom);
}

export function famillesUtiles(noms) {
  return Object.keys(FAMILLES).filter((famille) => FAMILLES[famille].noms.some((nom) => noms.includes(nom)));
}

export const nomsDesAnimations = () => Object.values(FAMILLES).flatMap(({ noms }) => noms);

export async function toutesLesAnimations() {
  return Object.assign({}, ...(await Promise.all(Object.keys(FAMILLES).map(chargerFamille))));
}

async function trouverAnimations(noms) {
  const listes = await Promise.all(famillesUtiles(noms).map(chargerFamille));
  return Object.assign({}, ...listes);
}

function lireValeur(texte) {
  if (texte === 'vrai' || texte === 'oui') return true;
  if (texte === 'faux' || texte === 'non') return false;
  if (texte !== '' && Number.isFinite(Number(texte))) return Number(texte);
  return texte;
}

export function lireBloc(texte = '') {
  const lignes = String(texte).replace(/\r\n/g, '\n').split('\n').map((ligne) => ligne.trim()).filter(Boolean);
  const nom = lignes.shift() ?? '';
  const options = {};
  for (const ligne of lignes) {
    const separateur = ligne.indexOf(':');
    if (separateur === -1) continue;
    options[ligne.slice(0, separateur).trim()] = lireValeur(ligne.slice(separateur + 1).trim());
  }
  return { nom, options };
}

function construireCadre(animation, nom, options) {
  const cadre = html('figure', { classe: 'anim', 'data-anim': nom });
  if (!animation) {
    cadre.classList.add('anim-inconnue');
    html('p', { classe: 'anim-info', texte: `Animation inconnue : « ${nom} ».` }, cadre);
    return { cadre, lancer: () => {} };
  }
  const entete = html('figcaption', { classe: 'anim-entete' }, cadre);
  html('span', { classe: 'anim-badge', texte: animation.badge ?? 'Animation' }, entete);
  html('span', { classe: 'anim-titre', id: identifiantUnique('anim-titre'), texte: options.titre ?? animation.titre }, entete);
  const corps = html('div', { classe: 'anim-corps' }, cadre);
  const consigne = options.consigne ?? animation.consigne;
  if (consigne) html('p', { classe: 'anim-consigne', texte: consigne }, cadre);
  let lancee = false;
  const lancer = () => {
    if (lancee) return;
    lancee = true;
    try {
      animation.creer(corps, options);
    } catch (erreur) {
      corps.textContent = '';
      html('p', { classe: 'anim-info', texte: `L'animation n'a pas pu démarrer : ${erreur.message}` }, corps);
    }
  };
  return { cadre, lancer };
}

export async function activerAnimations(conteneur) {
  if (!conteneur) return;
  const blocs = [...conteneur.querySelectorAll('pre > code.language-anim')];
  if (!blocs.length) return;
  const lus = blocs.map((code) => ({ code, ...lireBloc(code.textContent) }));
  let animations = {};
  try {
    animations = await trouverAnimations(lus.map(({ nom }) => nom));
  } catch {
    animations = {};
  }
  const observateur = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((entrees) => {
      for (const entree of entrees) {
        if (!entree.isIntersecting) continue;
        observateur.unobserve(entree.target);
        entree.target.lancerAnimation?.();
      }
    }, { rootMargin: '200px' })
    : null;
  for (const { code, nom, options } of lus) {
    if (!code.isConnected) continue;
    const { cadre, lancer } = construireCadre(animations[nom], nom, options);
    code.parentElement.replaceWith(cadre);
    if (observateur) {
      cadre.lancerAnimation = lancer;
      observateur.observe(cadre);
    } else {
      lancer();
    }
  }
}

export function animationsDuCours(markdown = '') {
  return [...String(markdown).replace(/\r\n/g, '\n').matchAll(/^```anim[ \t]*\n([\s\S]*?)^```[ \t]*$/gm)].map(([, bloc]) => lireBloc(bloc).nom);
}
