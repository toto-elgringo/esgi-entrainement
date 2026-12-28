import { requeteProgression } from './api.js';
import { chargerCatalogue } from './catalogue.js';
import { creerControleurChrono } from './controleur-chrono.js';
import { installerCopieFormules } from './copie-formules.js';
import { avecChrono, avecFormules, avecSections, estExerciceDeCode } from './domaines.js';
import { creerMenuLateral, creerTheme } from './entete.js';
import { compterFiches, estMatiereFiches, MATIERE_FICHES, sectionDeFiche, sectionsFiches } from './fiches.js';
import { dessinerMenu, dessinerProgressionGlobale, garderFocus } from './menu.js';
import { notifier } from './notification.js';
import { blocErreur, chargerFormules, echapper } from './outils.js';
import { creerPanneauFiches } from './panneau-fiches.js';
import { chapitresDeMatiere, trierParSection } from './parcours.js';
import { chargerListeQuiz, oublierListeQuiz } from './quiz-du-jour.js';
import { adresseMatiere, lireRoute, NOM_SITE, titrePage, vueConcernee } from './routeur.js';
import { MESSAGE_STOCKAGE_PLEIN, stockage } from './stockage.js';
import { creerSynchroProgression } from './synchro-progression.js';
import { ERREUR_ENREGISTREMENT, textesProgression } from './textes.js';
import { afficherAccueil } from './vues/accueil.js';
import { dessinerLienQuizDuJour } from './vues/encadre-quiz-du-jour.js';
import { cleSectionMenu, dessinerMenuFiches } from './vues/menu-fiches.js';

const menu = document.getElementById('menu');
const lienQuizDuJour = document.getElementById('lien-quiz-du-jour');
const contenu = document.getElementById('contenu');
const progressionGlobale = document.getElementById('progression-globale');
const choixMatiere = document.getElementById('choix-matiere');
const ecranEtroit = window.matchMedia('(max-width: 800px)');
const LARGEUR_ETROITE = 860;

const etat = {
  matieres: [],
  chapitres: [],
  sectionsFiches: [],
  problemes: { enPanne: [], illisibles: [] },
  charge: false,
  ouverts: new Set(),
  navigation: 0,
  nettoyage: null,
};

const routeActuelle = () => lireRoute(location.hash);
const trouverChapitre = (cle) => etat.chapitres.find((chapitre) => chapitre.cle === cle) ?? null;
const trouverMatiere = (id) => etat.matieres.find((matiere) => matiere.id === id) ?? null;
const matiereCourante = () => trouverMatiere(stockage.matiere())?.id ?? null;
const textes = () => textesProgression(synchro.estActive());

function chapitresVisibles() {
  const matiere = matiereCourante();
  const chapitres = chapitresDeMatiere(etat.chapitres, matiere);
  return avecSections(matiere) ? trierParSection(chapitres) : chapitres;
}

function sujetDeLaRoute() {
  if (!avecChrono(matiereCourante())) return null;
  const { chapitreCle } = routeActuelle();
  return chapitresVisibles().find((chapitre) => chapitre.cle === chapitreCle) ?? null;
}

function remplirChoixMatiere() {
  const courante = matiereCourante();
  const options = etat.matieres
    .map((matiere) => `<option value="${matiere.id}" ${matiere.id === courante ? 'selected' : ''}>${echapper(matiere.titre)}</option>`)
    .join('');
  choixMatiere.innerHTML = `<option value="" ${courante ? '' : 'selected'}>Choisis ta matière</option>${options}`;
  document.body.dataset.domaine = trouverMatiere(courante)?.domaine ?? '';
}

async function rafraichirLienQuizDuJour() {
  const liste = await chargerListeQuiz();
  dessinerLienQuizDuJour(lienQuizDuJour, liste, stockage.progression(), location.hash);
}

function rafraichirMenu() {
  const matiere = matiereCourante();
  const visibles = estMatiereFiches(matiere) ? [] : chapitresVisibles();
  garderFocus(menu, () => {
    if (estMatiereFiches(matiere)) dessinerMenuFiches(menu, etat.sectionsFiches, etat.ouverts, location.hash);
    else dessinerMenu(menu, visibles, stockage.progression(), etat.ouverts, location.hash, matiere, { sections: avecSections(matiere) });
  });
  dessinerProgressionGlobale(progressionGlobale, visibles, stockage.progression());
  chrono.dessiner();
  rafraichirLienQuizDuJour();
}

function enregistrerEtRafraichir(lire, enregistrer) {
  const avant = JSON.stringify(lire() ?? null);
  enregistrer();
  if (JSON.stringify(lire() ?? null) !== avant) rafraichirMenu();
}

function creerContexte(numeroNavigation) {
  return {
    conteneur: contenu,
    matieres: etat.matieres,
    problemes: etat.problemes,
    get textes() {
      return textes();
    },
    get matiere() {
      return matiereCourante();
    },
    get chapitres() {
      return chapitresVisibles();
    },
    get tousLesChapitres() {
      return etat.chapitres;
    },
    get sectionsFiches() {
      return etat.sectionsFiches;
    },
    get nombreFiches() {
      return compterFiches(etat.sectionsFiches);
    },
    get progression() {
      return stockage.progression();
    },
    obsolete: () => numeroNavigation !== etat.navigation,
    definirTitre: (titre) => {
      if (numeroNavigation === etat.navigation) document.title = `${titre} · ${NOM_SITE}`;
    },
    saisies: stockage.saisies,
    enregistrerSaisies: stockage.enregistrerSaisies,
    code: stockage.code,
    enregistrerCode: stockage.enregistrerCode,
    affichage: stockage.affichage,
    enregistrerAffichage: stockage.enregistrerAffichage,
    chrono: stockage.chrono,
    partieQuiz: stockage.partieQuiz,
    enregistrerPartieQuiz: stockage.enregistrerPartieQuiz,
    noteQuiz: stockage.noteQuiz,
    enregistrerNoteQuiz: stockage.enregistrerNoteQuiz,
    tailleStockage: stockage.tailleUtilisee,
    effacerResultats: stockage.effacerResultats,
    exporter: stockage.exporter,
    enregistrerEssai: (cle, reussi) => enregistrerEtRafraichir(
      () => stockage.progression().exercices[cle]?.reussi,
      () => stockage.enregistrerEssai(cle, reussi),
    ),
    enregistrerQuiz: (chapitreCle, score, total) => enregistrerEtRafraichir(
      () => stockage.progression().quiz[chapitreCle],
      () => stockage.enregistrerQuiz(chapitreCle, score, total),
    ),
    enregistrerQuizDuJour: (id, score, total) => {
      stockage.enregistrerQuizDuJour(id, score, total);
      rafraichirMenu();
    },
    reinitialiserExercice: (cle) => {
      stockage.reinitialiserExercice(cle);
      afficherRoute();
    },
    reinitialiser: () => {
      stockage.reinitialiser();
      afficherRoute();
    },
    importer: (texte) => {
      stockage.importer(texte);
      location.reload();
    },
  };
}

function introuvable(quoi) {
  return new Error(etat.problemes.enPanne.length > 0 ? `${quoi} introuvable : une partie du site n’a pas pu être chargée.` : `${quoi} introuvable`);
}

async function afficherExercice(ctx, chapitre, exerciceId) {
  const exercice = chapitre.exercices.find((candidat) => candidat.id === exerciceId);
  if (!exercice) throw introuvable('Exercice');
  if (estExerciceDeCode(chapitre, exercice)) return (await import('./code/exercice.js')).afficherExerciceCode(ctx, chapitre, exercice);
  return (await import('./reponses/exercice.js')).afficherExerciceReponses(ctx, chapitre, exercice);
}

async function afficherQuizJour(ctx, quizId) {
  const vues = await import('./vues/quiz-du-jour.js');
  return quizId ? vues.afficherQuizDuJour(ctx, quizId) : vues.afficherListeQuizDuJour(ctx);
}

async function afficherPageFiche(ctx, chapitre) {
  if (!chapitre.fiche) throw new Error('Ce cours n’a pas encore de fiche de révision');
  return (await import('./vues/fiches.js')).afficherFiche(ctx, chapitre, etat.sectionsFiches);
}

const VUES_CHAPITRE = {
  fiche: afficherPageFiche,
  cours: async (ctx, chapitre) => (await import('./vues/cours.js')).afficherCours(ctx, chapitre),
  quiz: async (ctx, chapitre) => (await import('./vues/quiz.js')).afficherQuiz(ctx, chapitre),
  supports: async (ctx, chapitre, indice) => (await import('./vues/supports.js')).afficherSupports(ctx, chapitre, indice),
  exercice: afficherExercice,
};

async function afficherVue(ctx, route) {
  if (route.vue === 'quiz-du-jour') return afficherQuizJour(ctx, route.quizId);
  if (route.chapitreCle) {
    const chapitre = trouverChapitre(route.chapitreCle);
    if (!chapitre) throw introuvable('Chapitre');
    return (VUES_CHAPITRE[route.vue] ?? VUES_CHAPITRE.cours)(ctx, chapitre, route.exerciceId);
  }
  if (route.matiereId && route.matiereId !== ctx.matiere) throw introuvable('Matière');
  if (estMatiereFiches(ctx.matiere)) return (await import('./vues/fiches.js')).afficherAccueilFiches(ctx, etat.sectionsFiches);
  return afficherAccueil(ctx);
}

function suivreMatiere(route) {
  const chapitre = trouverChapitre(route.chapitreCle);
  if (route.vue === 'matiere' || !route.vue) {
    const voulue = trouverMatiere(route.matiereId)?.id ?? null;
    if (voulue !== stockage.matiere()) stockage.choisirMatiere(voulue);
  } else if (chapitre && route.vue === 'fiche') {
    if (!estMatiereFiches(matiereCourante())) stockage.choisirMatiere(MATIERE_FICHES.id);
    const section = sectionDeFiche(etat.sectionsFiches, chapitre.cle);
    if (section) etat.ouverts.add(cleSectionMenu(section.matiere));
  } else if (chapitre) {
    if (!chapitre.matieres.includes(matiereCourante())) stockage.choisirMatiere(chapitre.matieres[0]);
    etat.ouverts.add(chapitre.cle);
  }
  return chapitre;
}

function donnerLeFocus() {
  if (document.activeElement === choixMatiere) return;
  const titre = contenu.querySelector('h1') ?? contenu;
  titre.tabIndex = -1;
  titre.focus({ preventScroll: true });
}

function nettoyerVue() {
  const nettoyage = etat.nettoyage;
  etat.nettoyage = null;
  nettoyage?.();
}

function messageErreur(erreur) {
  return erreur instanceof TypeError && /module/i.test(erreur.message) ? 'Une partie du site n’a pas pu être chargée : recharge la page.' : erreur.message;
}

async function afficherRoute({ enPlace = false, avecFocus = true } = {}) {
  const numeroNavigation = ++etat.navigation;
  const defilement = contenu.scrollTop;
  nettoyerVue();
  menuLateral.fermerSurTelephone();
  panneauFiches.fermerSurTelephone();
  menuLateral.appliquer();
  const route = routeActuelle();
  const chapitre = suivreMatiere(route);
  const matiere = trouverMatiere(matiereCourante());
  if (!route.chapitreCle && !route.quizId) oublierListeQuiz();
  remplirChoixMatiere();
  rafraichirMenu();
  panneauFiches.rafraichir();
  document.title = titrePage(route, { chapitre, matiere });
  contenu.setAttribute('aria-busy', 'true');

  try {
    if (avecFormules(chapitre?.domaine ?? matiere?.domaine)) await chargerFormules();
    if (numeroNavigation !== etat.navigation) return;
    const nettoyage = await afficherVue(creerContexte(numeroNavigation), route);
    if (numeroNavigation !== etat.navigation) {
      if (typeof nettoyage === 'function') nettoyage();
      return;
    }
    if (typeof nettoyage === 'function') etat.nettoyage = nettoyage;
  } catch (erreur) {
    if (numeroNavigation !== etat.navigation) return;
    contenu.innerHTML = blocErreur(messageErreur(erreur), { retour: adresseMatiere(matiereCourante()) });
  }
  contenu.removeAttribute('aria-busy');
  contenu.scrollTop = enPlace ? defilement : 0;
  if (avecFocus && !enPlace) donnerLeFocus();
}

async function chargerContenu({ avecFocus = false } = {}) {
  contenu.setAttribute('aria-busy', 'true');
  try {
    const { matieres, chapitres, enPanne, illisibles } = await chargerCatalogue();
    Object.assign(etat, { matieres, chapitres, problemes: { enPanne, illisibles }, sectionsFiches: sectionsFiches(matieres, chapitres), charge: true });
  } catch (erreur) {
    contenu.removeAttribute('aria-busy');
    contenu.innerHTML = blocErreur(`Impossible de charger le contenu : ${erreur.message}`);
    return;
  }
  if (!location.hash && matiereCourante()) history.replaceState(null, '', adresseMatiere(matiereCourante()));
  await afficherRoute({ avecFocus });
}

function reessayer() {
  const { enPanne, illisibles } = etat.problemes;
  if (!etat.charge || enPanne.length > 0 || illisibles.length > 0) chargerContenu({ avecFocus: true });
  else afficherRoute();
}

const chrono = creerControleurChrono({
  zone: document.getElementById('chrono'),
  stockage,
  chapitres: () => etat.chapitres,
  sujetOuvert: sujetDeLaRoute,
  reafficher: () => afficherRoute(),
});

const menuLateral = creerMenuLateral({
  menu: document.getElementById('menu-lateral'),
  bouton: document.getElementById('bouton-menu'),
  contenu,
  stockage,
  ecranEtroit,
});

const panneauFiches = creerPanneauFiches({
  panneau: document.getElementById('panneau-fiches'),
  bouton: document.getElementById('bouton-fiches'),
  stockage,
  ecranEtroit,
  sections: () => etat.sectionsFiches,
  chapitreOuvert: () => trouverChapitre(routeActuelle().chapitreCle),
  matiereOuverte: matiereCourante,
  surOuverture: menuLateral.appliquer,
});

const theme = creerTheme({ bouton: document.getElementById('bouton-theme'), stockage });

const synchro = creerSynchroProgression({
  stockage,
  memoire: localStorage,
  requete: requeteProgression,
  renouvelerJeton: () => fetch('./', { cache: 'no-store' }),
  maintenant: Date.now,
  signalerErreur: () => notifier(ERREUR_ENREGISTREMENT),
  apresRelecture: (touches) => {
    if (!etat.charge) return;
    const noteEnCours = document.activeElement?.matches('[data-note-quiz]');
    if (!noteEnCours && vueConcernee(routeActuelle(), touches)) afficherRoute({ enPlace: true });
    else rafraichirMenu();
  },
});

function majTextesProgression() {
  const actuels = textes();
  for (const element of contenu.querySelectorAll('[data-texte]')) element.textContent = actuels[element.dataset.texte];
}

choixMatiere.addEventListener('change', () => {
  location.hash = adresseMatiere(choixMatiere.value);
});

document.getElementById('lien-contenu').addEventListener('click', (evenement) => {
  evenement.preventDefault();
  donnerLeFocus();
});

contenu.addEventListener('click', (evenement) => {
  if (evenement.target.closest('[data-reessayer]')) reessayer();
});

menu.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('.chapitre-titre');
  if (!bouton) return;
  const cle = bouton.dataset.chapitre;
  if (etat.ouverts.has(cle)) etat.ouverts.delete(cle);
  else etat.ouverts.add(cle);
  const ouvert = bouton.parentElement.classList.toggle('ouvert');
  bouton.setAttribute('aria-expanded', String(ouvert));
});

document.querySelector('.disposition').addEventListener('click', (evenement) => {
  if (!ecranEtroit.matches) return;
  if (!evenement.target.closest('#menu-lateral')) menuLateral.fermerSurTelephone();
  if (!evenement.target.closest('#panneau-fiches')) panneauFiches.fermerSurTelephone();
});

document.querySelector('.disposition').addEventListener('transitionend', (evenement) => {
  if (evenement.target === evenement.currentTarget) window.dispatchEvent(new Event('resize'));
});

document.addEventListener('keydown', (evenement) => {
  if (evenement.key === 'Escape' && ecranEtroit.matches && menuLateral.fermerSurTelephone()) {
    document.getElementById('bouton-menu').focus();
    return;
  }
  if (evenement.key === 'Escape' && ecranEtroit.matches && panneauFiches.fermerSurTelephone()) {
    document.getElementById('bouton-fiches').focus();
    return;
  }
  const controle = evenement.ctrlKey || evenement.metaKey;
  if (evenement.defaultPrevented || !controle || evenement.altKey || evenement.key.toLowerCase() !== 'b') return;
  evenement.preventDefault();
  if (!evenement.shiftKey) menuLateral.basculer();
  else if (etat.sectionsFiches.length > 0) panneauFiches.basculer();
});

new ResizeObserver(([entree]) => contenu.classList.toggle('contenu-etroit', entree.contentRect.width < LARGEUR_ETROITE)).observe(contenu);

window.addEventListener('hashchange', () => {
  if (etat.charge) afficherRoute();
});
window.addEventListener('beforeunload', nettoyerVue);

stockage.surErreurEcriture(() => notifier(MESSAGE_STOCKAGE_PLEIN, { duree: 0 }));
stockage.surChangementExterne(() => {
  remplirChoixMatiere();
  rafraichirMenu();
  panneauFiches.rafraichir();
  chrono.dessinerPanneaux();
  theme.appliquer();
});

theme.appliquer();
menuLateral.appliquer();
installerCopieFormules();
synchro.demarrer().catch(() => {}).then(majTextesProgression);
await chargerContenu();
