import { estObjet } from './commun.js';
import { changementValide, clesModifiees, PARTIES, PARTIES_GARDEES_A_ZERO } from './fusion-progression.js';

const CLE = 'esgi-entrainement';
const CLE_MATIERE_ONGLET = 'esgi-entrainement-matiere';
const FORMAT = 'esgi-entrainement';
const VERSION = 1;
const DELAI_ECRITURE = 300;

export const MESSAGE_STOCKAGE_PLEIN = 'Sauvegarde impossible : le stockage du navigateur est plein. Exporte ta progression puis efface les anciens résultats.';

const MESSAGE_IMPORT_RATE = 'Import impossible : le stockage du navigateur est plein. Ta progression actuelle est gardée. Efface les anciens résultats de compilation, puis réessaie.';

function fichesVides() {
  return { ouvert: false, matiere: null, cle: null, largeur: null };
}

function nettoyerFiches(fiches, base = fichesVides()) {
  const propre = { ...base };
  if (typeof fiches !== 'object' || fiches === null) return propre;
  if (typeof fiches.ouvert === 'boolean') propre.ouvert = fiches.ouvert;
  if (typeof fiches.matiere === 'string') propre.matiere = fiches.matiere;
  if (typeof fiches.cle === 'string') propre.cle = fiches.cle;
  if (Number.isFinite(fiches.largeur)) propre.largeur = fiches.largeur;
  return propre;
}

function etatVide() {
  return { exercices: {}, quiz: {}, saisies: {}, codes: {}, partiesQuiz: {}, affichages: {}, quizDuJour: {}, notesQuiz: {}, chronos: {}, matiere: null, menuRange: false, theme: 'sombre', fiches: fichesVides() };
}

function nettoyer(progression) {
  const propre = etatVide();
  for (const cle of PARTIES) {
    if (!estObjet(progression[cle])) continue;
    propre[cle] = Object.fromEntries(Object.entries(progression[cle])
      .filter(([identifiant, valeur]) => valeur !== null && changementValide({ partie: cle, cle: identifiant, valeur, faitLe: 1 })));
  }
  if (typeof progression.matiere === 'string') propre.matiere = progression.matiere;
  if (typeof progression.menuRange === 'boolean') propre.menuRange = progression.menuRange;
  if (progression.theme === 'clair' || progression.theme === 'sombre') propre.theme = progression.theme;
  propre.fiches = nettoyerFiches(progression.fiches);
  return propre;
}

function lireEtat(memoire) {
  try {
    const brut = memoire?.getItem(CLE);
    return brut ? { ...etatVide(), ...JSON.parse(brut) } : etatVide();
  } catch {
    return etatVide();
  }
}

function lireMatiereOnglet(session) {
  try {
    const brut = session?.getItem(CLE_MATIERE_ONGLET);
    if (brut === null || brut === undefined) return undefined;
    const matiere = JSON.parse(brut);
    return typeof matiere === 'string' ? matiere : null;
  } catch {
    return undefined;
  }
}

function sessionDuNavigateur() {
  try {
    return globalThis.sessionStorage;
  } catch {
    return undefined;
  }
}

export function creerStockage({ memoire = globalThis.localStorage, session = sessionDuNavigateur(), delai = DELAI_ECRITURE } = {}) {
  let etat = lireEtat(memoire);
  const matiereSession = lireMatiereOnglet(session);
  let matiereOnglet = matiereSession !== undefined ? matiereSession : (typeof etat.matiere === 'string' ? etat.matiere : null);
  let enAttente = [];
  let minuteur = null;
  let enErreur = false;
  const surErreur = new Set();
  const surChangement = new Set();
  const surLocal = new Set();

  function ecrireMaintenant() {
    clearTimeout(minuteur);
    minuteur = null;
    if (enAttente.length === 0) return true;
    const changements = enAttente;
    enAttente = [];
    const base = lireEtat(memoire);
    const demandees = [];
    let immediat = false;
    for (const { changer, touches, immediat: pressee } of changements) {
      if (touches) demandees.push(...(typeof touches === 'function' ? touches(base) : touches));
      if (pressee) immediat = true;
      changer(base);
    }
    etat = base;
    let ecrit = false;
    try {
      memoire?.setItem(CLE, JSON.stringify(base));
      enErreur = false;
      ecrit = true;
    } catch (erreur) {
      if (!enErreur) surErreur.forEach((ecouteur) => ecouteur(erreur));
      enErreur = true;
    }
    if (ecrit && demandees.length > 0) signaler(base, demandees, immediat);
    for (const { resoudre } of changements) resoudre(ecrit);
    return ecrit;
  }

  function signaler(base, demandees, immediat) {
    const vues = new Set();
    const touches = [];
    for (const { partie, cle } of demandees) {
      const identifiant = JSON.stringify([partie, cle]);
      if (vues.has(identifiant)) continue;
      vues.add(identifiant);
      touches.push({ partie, cle, valeur: structuredClone(base[partie]?.[cle] ?? null) });
    }
    surLocal.forEach((ecouteur) => ecouteur(touches, { immediat }));
  }

  function modifier(changer, { immediat = false, touches = null } = {}) {
    changer(etat);
    return new Promise((resoudre) => {
      enAttente.push({ changer, touches, immediat, resoudre });
      if (immediat) ecrireMaintenant();
      else if (!minuteur) minuteur = setTimeout(ecrireMaintenant, delai);
    });
  }

  function remplacerParties(parties) {
    ecrireMaintenant();
    const avant = etat;
    const base = lireEtat(memoire);
    for (const partie of PARTIES) base[partie] = estObjet(parties?.[partie]) ? structuredClone(parties[partie]) : {};
    const change = clesModifiees(avant, base).length > 0;
    etat = base;
    try {
      memoire?.setItem(CLE, JSON.stringify(base));
      enErreur = false;
    } catch (erreur) {
      if (!enErreur) surErreur.forEach((ecouteur) => ecouteur(erreur));
      enErreur = true;
    }
    if (change) surChangement.forEach((ecouteur) => ecouteur());
    return change;
  }

  function recharger() {
    etat = lireEtat(memoire);
    for (const { changer } of enAttente) changer(etat);
    surChangement.forEach((ecouteur) => ecouteur());
  }

  return {
    progression: () => etat,

    enregistrerEssai(cle, reussi) {
      modifier((e) => {
        const actuel = e.exercices[cle] ?? { essais: 0, reussi: false };
        e.exercices[cle] = { essais: actuel.essais + 1, reussi: actuel.reussi || reussi };
      }, { immediat: true, touches: [{ partie: 'exercices', cle }] });
    },

    enregistrerQuiz(chapitreCle, score, total) {
      modifier((e) => {
        const actuel = e.quiz[chapitreCle];
        if (!actuel || score / total > actuel.score / actuel.total) e.quiz[chapitreCle] = { score, total };
      }, { immediat: true, touches: [{ partie: 'quiz', cle: chapitreCle }] });
    },

    partieQuiz: (chapitreCle) => etat.partiesQuiz[chapitreCle] ?? null,

    enregistrerPartieQuiz(chapitreCle, partie) {
      const copie = structuredClone(partie);
      modifier((e) => {
        e.partiesQuiz[chapitreCle] = structuredClone(copie);
      }, { touches: [{ partie: 'partiesQuiz', cle: chapitreCle }] });
    },

    enregistrerQuizDuJour(id, score, total) {
      modifier((e) => {
        const actuel = e.quizDuJour[id];
        if (!actuel || score / total > actuel.score / actuel.total) e.quizDuJour[id] = { score, total };
      }, { immediat: true, touches: [{ partie: 'quizDuJour', cle: id }] });
    },

    noteQuiz: (id) => etat.notesQuiz[id] ?? null,

    enregistrerNoteQuiz(id, texte) {
      return modifier((e) => {
        if (texte.trim() === '') delete e.notesQuiz[id];
        else e.notesQuiz[id] = texte;
      }, { touches: [{ partie: 'notesQuiz', cle: id }] });
    },

    chrono: (cle) => etat.chronos[cle] ?? null,

    enregistrerChrono(cle, chrono) {
      const copie = structuredClone(chrono);
      modifier((e) => {
        e.chronos[cle] = structuredClone(copie);
      }, { immediat: true, touches: [{ partie: 'chronos', cle }] });
    },

    saisies: (cle) => ({ ...(etat.saisies[cle] ?? {}) }),

    enregistrerSaisies(cle, saisies) {
      const copie = { ...saisies };
      modifier((e) => {
        e.saisies[cle] = { ...copie };
      }, { touches: [{ partie: 'saisies', cle }] });
    },

    code: (cle) => etat.codes[cle] ?? null,

    enregistrerCode(cle, code) {
      return modifier((e) => {
        e.codes[cle] = code;
      }, { touches: [{ partie: 'codes', cle }] });
    },

    affichage: (cle) => ({ ...(etat.affichages[cle] ?? {}) }),

    enregistrerAffichage(cle, changements) {
      modifier((e) => {
        e.affichages[cle] = { ...e.affichages[cle], ...changements };
      }, { touches: [{ partie: 'affichages', cle }] });
    },

    matiere: () => matiereOnglet,

    choisirMatiere(matiere) {
      matiereOnglet = matiere;
      try {
        session?.setItem(CLE_MATIERE_ONGLET, JSON.stringify(matiere));
      } catch {}
      modifier((e) => {
        e.matiere = matiere;
      });
    },

    menuRange: () => etat.menuRange,

    rangerMenu(range) {
      modifier((e) => {
        e.menuRange = range;
      });
    },

    fiches: () => nettoyerFiches(etat.fiches),

    reglerFiches(changements) {
      modifier((e) => {
        const actuelles = nettoyerFiches(e.fiches);
        e.fiches = nettoyerFiches(changements, actuelles);
        for (const cle of ['matiere', 'cle', 'largeur']) if (changements[cle] === null) e.fiches[cle] = null;
      });
    },

    theme: () => etat.theme,

    choisirTheme(theme) {
      modifier((e) => {
        e.theme = theme;
      }, { immediat: true });
    },

    tailleUtilisee() {
      ecrireMaintenant();
      try {
        return (memoire?.getItem(CLE) ?? '').length * 2;
      } catch {
        return 0;
      }
    },

    effacerResultats() {
      modifier((e) => {
        for (const affichage of Object.values(e.affichages)) {
          if (estObjet(affichage)) delete affichage.resultat;
        }
      }, {
        immediat: true,
        touches: (e) => Object.entries(e.affichages)
          .filter(([, affichage]) => estObjet(affichage) && 'resultat' in affichage)
          .map(([cle]) => ({ partie: 'affichages', cle })),
      });
    },

    exporter() {
      ecrireMaintenant();
      return JSON.stringify({ format: FORMAT, version: VERSION, exporteLe: new Date().toISOString(), progression: etat }, null, 2);
    },

    importer(texte) {
      let fichier;
      try {
        fichier = JSON.parse(texte);
      } catch {
        throw new Error('Fichier illisible : ce n’est pas une sauvegarde valide.');
      }
      if (!estObjet(fichier) || fichier.format !== FORMAT || !estObjet(fichier.progression)) {
        throw new Error('Ce fichier ne vient pas d’ESGI Entraînement.');
      }
      const propre = nettoyer(fichier.progression);
      ecrireMaintenant();
      modifier((e) => {
        Object.assign(e, structuredClone(propre));
      }, { immediat: true, touches: PARTIES.flatMap((partie) => Object.keys(propre[partie]).map((cle) => ({ partie, cle }))) });
      if (enErreur) {
        etat = lireEtat(memoire);
        throw new Error(MESSAGE_IMPORT_RATE);
      }
    },

    reinitialiserExercice(cle) {
      modifier((e) => {
        for (const partie of ['exercices', 'saisies', 'codes', 'affichages']) delete e[partie][cle];
      }, { immediat: true, touches: ['exercices', 'saisies', 'codes', 'affichages'].map((partie) => ({ partie, cle })) });
    },

    reinitialiser() {
      ecrireMaintenant();
      modifier((e) => {
        Object.assign(e, { ...etatVide(), notesQuiz: e.notesQuiz, matiere: e.matiere, menuRange: e.menuRange, theme: e.theme, fiches: e.fiches });
      }, {
        immediat: true,
        touches: (e) => PARTIES.filter((partie) => !PARTIES_GARDEES_A_ZERO.includes(partie)).flatMap((partie) => Object.keys(e[partie]).map((cle) => ({ partie, cle }))),
      });
    },

    ecrireMaintenant,
    recharger,
    remplacerParties,
    estSauvegarde: () => !enErreur,
    surChangementLocal: (ecouteur) => surLocal.add(ecouteur),
    surErreurEcriture: (ecouteur) => surErreur.add(ecouteur),
    surChangementExterne: (ecouteur) => surChangement.add(ecouteur),
  };
}

export const stockage = creerStockage();

if (typeof addEventListener === 'function' && typeof document !== 'undefined') {
  addEventListener('storage', (evenement) => {
    if (evenement.key === CLE || evenement.key === null) stockage.recharger();
  });
  addEventListener('pagehide', () => stockage.ecrireMaintenant());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stockage.ecrireMaintenant();
  });
}
