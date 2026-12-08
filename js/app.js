import { chargerCatalogue } from './catalogue.js';
import { afficherExerciceCode } from './code/exercice.js';
import { installerCopieFormules } from './copie-formules.js';
import { abandonner, demarrer, etatChrono, formaterDuree, mettreEnPause, tempsEcoule, terminer } from './chrono.js';
import { avecChrono, avecFormules, avecSections, estExerciceDeCode } from './domaines.js';
import { afficherExerciceMaths } from './maths/exercice.js';
import { compterFiches, estMatiereFiches, MATIERE_FICHES, sectionDeFiche, sectionsFiches } from './fiches.js';
import { dessinerMenu, dessinerProgressionGlobale } from './menu.js';
import { creerPanneauFiches } from './panneau-fiches.js';
import { notifier } from './notification.js';
import { chargerFormules, echapper } from './outils.js';
import { chapitresDeMatiere, cleExercice, compterProgression, trierParSection } from './parcours.js';
import { chargerListeQuiz, oublierListeQuiz } from './quiz-du-jour.js';
import { MESSAGE_STOCKAGE_PLEIN, stockage } from './stockage.js';
import { creerSynchroProgression } from './synchro-progression.js';
import { afficherAccueil } from './vues/accueil.js';
import { contenuPanneauChrono, mettreAJourTemps, widgetChrono } from './vues/chrono.js';
import { afficherCours } from './vues/cours.js';
import { afficherAccueilFiches, afficherFiche, cleSectionMenu, dessinerMenuFiches } from './vues/fiches.js';
import { afficherQuiz } from './vues/quiz.js';
import { afficherListeQuizDuJour, afficherQuizDuJour, dessinerLienQuizDuJour } from './vues/quiz-du-jour.js';
import { afficherSupports } from './vues/supports.js';

const menu = document.getElementById('menu');
const lienQuizDuJour = document.getElementById('lien-quiz-du-jour');
const contenu = document.getElementById('contenu');
const progressionGlobale = document.getElementById('progression-globale');
const choixMatiere = document.getElementById('choix-matiere');
const zoneChrono = document.getElementById('chrono');
const NOM_SITE = 'ESGI Entraînement';

const etat = {
  matieres: [],
  chapitres: [],
  sectionsFiches: [],
  ouverts: new Set(),
  navigation: 0,
  nettoyage: null,
};

function matiereCourante() {
  const id = stockage.matiere();
  return etat.matieres.some((matiere) => matiere.id === id) ? id : null;
}

function chapitresVisibles() {
  const matiere = matiereCourante();
  const chapitres = chapitresDeMatiere(etat.chapitres, matiere);
  return avecSections(matiere) ? trierParSection(chapitres) : chapitres;
}

function lireRoute() {
  const [vue = '', domaine, chapitre, exerciceId] = location.hash.replace(/^#\/?/, '').split('/');
  if (vue === 'quiz-du-jour') return { vue, quizId: domaine || null, chapitreCle: null };
  return { vue, chapitreCle: domaine && chapitre ? `${domaine}/${chapitre}` : null, exerciceId };
}

function remplirChoixMatiere() {
  const courante = matiereCourante();
  const options = etat.matieres
    .map((matiere) => `<option value="${matiere.id}" ${matiere.id === courante ? 'selected' : ''}>${echapper(matiere.titre)}</option>`)
    .join('');
  choixMatiere.innerHTML = `<option value="" ${courante ? '' : 'selected'}>Choisis ta matière</option>${options}`;
  const domaine = etat.matieres.find((matiere) => matiere.id === courante)?.domaine;
  document.body.dataset.domaine = domaine ?? '';
}

function rafraichirMenu() {
  if (estMatiereFiches(matiereCourante())) {
    dessinerMenuFiches(menu, etat.sectionsFiches, etat.ouverts, location.hash);
    dessinerProgressionGlobale(progressionGlobale, [], stockage.progression());
    dessinerChrono();
    rafraichirLienQuizDuJour();
    return;
  }
  dessinerMenu(menu, chapitresVisibles(), stockage.progression(), etat.ouverts, location.hash, matiereCourante(), { sections: avecSections(matiereCourante()) });
  dessinerProgressionGlobale(progressionGlobale, chapitresVisibles(), stockage.progression());
  dessinerChrono();
  rafraichirLienQuizDuJour();
}

function trouverChapitre(cle) {
  return etat.chapitres.find((chapitre) => chapitre.cle === cle) ?? null;
}

function sujetDeLaRoute() {
  if (!avecChrono(matiereCourante())) return null;
  const { chapitreCle } = lireRoute();
  return chapitresVisibles().find((chapitre) => chapitre.cle === chapitreCle) ?? null;
}

function sujetLance() {
  return etat.chapitres.find((chapitre) => chapitre.matieres.some(avecChrono) && etatChrono(stockage.chrono(chapitre.cle)) !== 'arrete') ?? null;
}

function dessinerChrono() {
  const surLaPage = sujetDeLaRoute();
  const sujet = surLaPage ?? sujetLance();
  zoneChrono.hidden = !sujet;
  zoneChrono.innerHTML = sujet ? widgetChrono(sujet, stockage.chrono(sujet.cle), Date.now(), { surLaPage: Boolean(surLaPage) }) : '';
}

function dessinerPanneauxChrono() {
  for (const panneau of document.querySelectorAll('[data-panneau-chrono]')) {
    const chapitre = trouverChapitre(panneau.dataset.panneauChrono);
    if (chapitre) panneau.innerHTML = contenuPanneauChrono(chapitre, stockage.chrono(chapitre.cle), Date.now());
  }
}

function agirChrono(action, chapitre) {
  const actuel = stockage.chrono(chapitre.cle);
  const maintenant = Date.now();
  const enregistrer = (chrono) => stockage.enregistrerChrono(chapitre.cle, chrono);
  if (action === 'demarrer' || action === 'reprendre') enregistrer(demarrer(actuel, maintenant));
  else if (action === 'pause') enregistrer(mettreEnPause(actuel, maintenant));
  else if (action === 'terminer') {
    const duree = tempsEcoule(actuel, maintenant);
    const compte = compterProgression([chapitre], stockage.progression());
    if (!confirm(`Terminer « ${chapitre.titre} » ?
Temps : ${formaterDuree(duree)}
Exercices réussis : ${compte.reussis} / ${compte.total}`)) return;
    enregistrer(terminer(actuel, maintenant, compte));
    notifier(`Sujet terminé en ${formaterDuree(duree)} : ${compte.reussis} / ${compte.total} exercices réussis.`, { type: 'succes' });
  } else if (action === 'abandonner') {
    if (!confirm('Abandonner cet essai ? Le temps en cours ne sera pas gardé.')) return;
    enregistrer(abandonner(actuel));
  } else if (action === 'effacer-reponses') {
    if (!confirm(`Effacer tes réponses aux exercices de « ${chapitre.titre} » pour le refaire depuis le début ?
Ton historique de temps est gardé.`)) return;
    for (const exercice of chapitre.exercices) stockage.reinitialiserExercice(cleExercice(chapitre.cle, exercice.id));
    afficherRoute();
    return;
  }
  dessinerChrono();
  dessinerPanneauxChrono();
}

document.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('[data-action-chrono]');
  if (!bouton) return;
  const chapitre = trouverChapitre(bouton.dataset.sujet);
  if (chapitre) agirChrono(bouton.dataset.actionChrono, chapitre);
});

setInterval(() => mettreAJourTemps(document, (cle) => stockage.chrono(cle), trouverChapitre, Date.now()), 1000);

async function rafraichirLienQuizDuJour() {
  const liste = await chargerListeQuiz();
  dessinerLienQuizDuJour(lienQuizDuJour, liste, stockage.progression(), location.hash);
}

function choisirMatiere(id) {
  stockage.choisirMatiere(id || null);
  if (location.hash && location.hash !== '#/') location.hash = '#/';
  else afficherRoute();
}

function creerContexte(numeroNavigation) {
  return {
    conteneur: contenu,
    matieres: etat.matieres,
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
    saisies: (cle) => stockage.saisies(cle),
    enregistrerSaisies: (cle, saisies) => stockage.enregistrerSaisies(cle, saisies),
    code: (cle) => stockage.code(cle),
    enregistrerCode: (cle, code) => stockage.enregistrerCode(cle, code),
    affichage: (cle) => stockage.affichage(cle),
    enregistrerAffichage: (cle, changements) => stockage.enregistrerAffichage(cle, changements),
    chrono: (cle) => stockage.chrono(cle),
    partieQuiz: (chapitreCle) => stockage.partieQuiz(chapitreCle),
    enregistrerPartieQuiz: (chapitreCle, partie) => stockage.enregistrerPartieQuiz(chapitreCle, partie),
    enregistrerEssai: (cle, reussi) => {
      const avant = Boolean(stockage.progression().exercices[cle]?.reussi);
      stockage.enregistrerEssai(cle, reussi);
      if (Boolean(stockage.progression().exercices[cle]?.reussi) !== avant) rafraichirMenu();
    },
    enregistrerQuiz: (chapitreCle, score, total) => {
      const avant = JSON.stringify(stockage.progression().quiz[chapitreCle] ?? null);
      stockage.enregistrerQuiz(chapitreCle, score, total);
      if (JSON.stringify(stockage.progression().quiz[chapitreCle]) !== avant) rafraichirMenu();
    },
    enregistrerQuizDuJour: (id, score, total) => {
      stockage.enregistrerQuizDuJour(id, score, total);
      rafraichirMenu();
    },
    noteQuiz: (id) => stockage.noteQuiz(id),
    enregistrerNoteQuiz: (id, texte) => stockage.enregistrerNoteQuiz(id, texte),
    tailleStockage: () => stockage.tailleUtilisee(),
    effacerResultats: () => stockage.effacerResultats(),
    choisirMatiere,
    reinitialiserExercice: (cle) => {
      stockage.reinitialiserExercice(cle);
      afficherRoute();
    },
    reinitialiser: () => {
      stockage.reinitialiser();
      afficherRoute();
    },
    exporter: () => stockage.exporter(),
    importer: (texte) => {
      stockage.importer(texte);
      location.reload();
    },
  };
}

function domaineDeLaRoute(route) {
  const chapitre = etat.chapitres.find((candidat) => candidat.cle === route.chapitreCle);
  if (chapitre) return chapitre.domaine;
  return etat.matieres.find((matiere) => matiere.id === matiereCourante())?.domaine ?? null;
}

function titrePage(route) {
  if (route.vue === 'quiz-du-jour') return `Quiz du jour · ${NOM_SITE}`;
  const chapitre = etat.chapitres.find((candidat) => candidat.cle === route.chapitreCle);
  if (!route.vue || !chapitre) {
    const matiere = etat.matieres.find((candidate) => candidate.id === matiereCourante());
    return matiere ? `${matiere.titre} · ${NOM_SITE}` : NOM_SITE;
  }
  const pages = { cours: 'Cours', quiz: 'Quiz', supports: 'Supports originaux', fiche: 'Fiche de révision' };
  const page = route.vue === 'exercice'
    ? chapitre.exercices.find((exercice) => exercice.id === route.exerciceId)?.titre ?? 'Exercice'
    : pages[route.vue] ?? 'Cours';
  return `${page} – ${chapitre.titre} · ${NOM_SITE}`;
}

function afficherVue(ctx, route) {
  if (route.vue === 'quiz-du-jour') return route.quizId ? afficherQuizDuJour(ctx, route.quizId) : afficherListeQuizDuJour(ctx);
  const chapitre = etat.chapitres.find((candidat) => candidat.cle === route.chapitreCle);
  if (!route.vue || !route.chapitreCle) return estMatiereFiches(ctx.matiere) ? afficherAccueilFiches(ctx, etat.sectionsFiches) : afficherAccueil(ctx);
  if (!chapitre) throw new Error('Chapitre introuvable');
  if (route.vue === 'fiche') {
    if (!chapitre.fiche) throw new Error('Ce cours n’a pas encore de fiche de révision');
    return afficherFiche(ctx, chapitre, etat.sectionsFiches);
  }
  if (route.vue === 'cours') return afficherCours(ctx, chapitre);
  if (route.vue === 'quiz') return afficherQuiz(ctx, chapitre);
  if (route.vue === 'supports') return afficherSupports(ctx, chapitre, route.exerciceId);
  if (route.vue === 'exercice') {
    const exercice = chapitre.exercices.find((candidat) => candidat.id === route.exerciceId);
    if (!exercice) throw new Error('Exercice introuvable');
    return estExerciceDeCode(chapitre, exercice)
      ? afficherExerciceCode(ctx, chapitre, exercice)
      : afficherExerciceMaths(ctx, chapitre, exercice);
  }
  return afficherAccueil(ctx);
}

async function afficherRoute() {
  const numeroNavigation = ++etat.navigation;
  if (etat.nettoyage) {
    const nettoyage = etat.nettoyage;
    etat.nettoyage = null;
    nettoyage();
  }

  fermerMenuMobile();
  panneauFiches.fermerSurTelephone();
  appliquerMenuRange();
  const route = lireRoute();
  const chapitre = etat.chapitres.find((candidat) => candidat.cle === route.chapitreCle);
  if (chapitre && route.vue === 'fiche') {
    if (!estMatiereFiches(matiereCourante())) stockage.choisirMatiere(MATIERE_FICHES.id);
    const section = sectionDeFiche(etat.sectionsFiches, chapitre.cle);
    if (section) etat.ouverts.add(cleSectionMenu(section.matiere));
  } else if (chapitre) {
    if (!chapitre.matieres.includes(matiereCourante())) stockage.choisirMatiere(chapitre.matieres[0]);
    etat.ouverts.add(chapitre.cle);
  }
  if (!route.vue || (route.vue === 'quiz-du-jour' && !route.quizId)) oublierListeQuiz();
  remplirChoixMatiere();
  rafraichirMenu();
  panneauFiches.rafraichir();
  document.title = titrePage(route);
  contenu.setAttribute('aria-busy', 'true');

  try {
    if (avecFormules(domaineDeLaRoute(route))) await chargerFormules();
    if (numeroNavigation !== etat.navigation) return;
    const nettoyage = await afficherVue(creerContexte(numeroNavigation), route);
    if (numeroNavigation !== etat.navigation) {
      if (typeof nettoyage === 'function') nettoyage();
      return;
    }
    if (typeof nettoyage === 'function') etat.nettoyage = nettoyage;
  } catch (erreur) {
    if (numeroNavigation !== etat.navigation) return;
    contenu.innerHTML = `<div class="alerte">${echapper(erreur.message)}</div><p><a href="#/">Retour à l'accueil</a></p>`;
  }
  contenu.removeAttribute('aria-busy');
  contenu.scrollTop = 0;
}

choixMatiere.addEventListener('change', () => choisirMatiere(choixMatiere.value));

document.querySelector('.logo').addEventListener('click', (evenement) => {
  evenement.preventDefault();
  choisirMatiere(null);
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

const boutonMenu = document.getElementById('bouton-menu');
const ecranEtroit = window.matchMedia('(max-width: 800px)');

const panneauFiches = creerPanneauFiches({
  panneau: document.getElementById('panneau-fiches'),
  bouton: document.getElementById('bouton-fiches'),
  stockage,
  ecranEtroit,
  sections: () => etat.sectionsFiches,
  chapitreOuvert: () => trouverChapitre(lireRoute().chapitreCle),
  matiereOuverte: () => matiereCourante(),
});

new ResizeObserver(([entree]) => contenu.classList.toggle('contenu-etroit', entree.contentRect.width < 860)).observe(contenu);

function appliquerMenuRange() {
  const range = stockage.menuRange();
  document.body.classList.toggle('menu-range', range);
  boutonMenu.setAttribute('aria-expanded', String(ecranEtroit.matches ? document.body.classList.contains('menu-visible') : !range));
}

function fermerMenuMobile() {
  if (!document.body.classList.contains('menu-visible')) return false;
  document.body.classList.remove('menu-visible');
  appliquerMenuRange();
  return true;
}

function basculerMenu() {
  if (ecranEtroit.matches) document.body.classList.toggle('menu-visible');
  else stockage.rangerMenu(!stockage.menuRange());
  appliquerMenuRange();
}

boutonMenu.addEventListener('click', basculerMenu);
document.querySelector('.disposition').addEventListener('click', (evenement) => {
  if (!ecranEtroit.matches) return;
  if (!evenement.target.closest('#menu-lateral')) fermerMenuMobile();
  if (!evenement.target.closest('#panneau-fiches')) panneauFiches.fermerSurTelephone();
});

document.addEventListener('keydown', (evenement) => {
  if (evenement.key === 'Escape' && ecranEtroit.matches && fermerMenuMobile()) {
    boutonMenu.focus();
    return;
  }
  if (evenement.key === 'Escape' && ecranEtroit.matches && panneauFiches.fermerSurTelephone()) {
    document.getElementById('bouton-fiches').focus();
    return;
  }
  const controle = evenement.ctrlKey || evenement.metaKey;
  if (evenement.defaultPrevented || !controle || evenement.altKey || evenement.key.toLowerCase() !== 'b') return;
  evenement.preventDefault();
  if (evenement.shiftKey) {
    if (etat.sectionsFiches.length > 0) panneauFiches.basculer();
  } else basculerMenu();
});

const boutonTheme = document.getElementById('bouton-theme');

function appliquerTheme() {
  const clair = stockage.theme() === 'clair';
  if (clair) document.documentElement.dataset.theme = 'clair';
  else delete document.documentElement.dataset.theme;
  const libelle = clair ? 'Passer en mode sombre' : 'Passer en mode clair';
  boutonTheme.textContent = clair ? '☾' : '☀';
  boutonTheme.title = libelle;
  boutonTheme.setAttribute('aria-label', libelle);
}

boutonTheme.addEventListener('click', () => {
  stockage.choisirTheme(stockage.theme() === 'clair' ? 'sombre' : 'clair');
  appliquerTheme();
});

appliquerTheme();

document.querySelector('.disposition').addEventListener('transitionend', (evenement) => {
  if (evenement.target === evenement.currentTarget) window.dispatchEvent(new Event('resize'));
});

appliquerMenuRange();

installerCopieFormules();
window.addEventListener('hashchange', afficherRoute);
stockage.surErreurEcriture(() => notifier(MESSAGE_STOCKAGE_PLEIN, { duree: 0 }));

async function requeteProgression(methode, corps, { keepalive = false } = {}) {
  const reponse = await fetch('api/progression', {
    method: methode,
    cache: 'no-store',
    keepalive,
    headers: corps === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: corps === undefined ? undefined : JSON.stringify(corps),
  });
  const donnees = await reponse.json().catch(() => null);
  return { statut: reponse.status, donnees };
}

creerSynchroProgression({
  stockage,
  memoire: localStorage,
  requete: requeteProgression,
  renouvelerJeton: () => fetch('./', { cache: 'no-store' }),
  maintenant: Date.now,
  signalerErreur: () => notifier('Progression non enregistrée sur hermes : elle sera renvoyée au prochain changement.'),
  apresRelecture: () => {
    if (document.activeElement?.matches('[data-note-quiz]')) {
      rafraichirMenu();
      return;
    }
    if (etat.chapitres.length > 0) afficherRoute();
  },
}).demarrer().catch(() => {});
stockage.surChangementExterne(() => {
  remplirChoixMatiere();
  rafraichirMenu();
  panneauFiches.rafraichir();
  dessinerPanneauxChrono();
  appliquerTheme();
});
window.addEventListener('beforeunload', () => etat.nettoyage?.());

try {
  const catalogue = await chargerCatalogue();
  etat.matieres = catalogue.matieres;
  etat.chapitres = catalogue.chapitres;
  etat.sectionsFiches = sectionsFiches(catalogue.matieres, catalogue.chapitres);
  await afficherRoute();
} catch (erreur) {
  contenu.removeAttribute('aria-busy');
  contenu.innerHTML = `<div class="alerte">Impossible de charger le contenu : ${echapper(erreur.message)}</div>`;
}
