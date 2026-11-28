import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ecrireJson, lireJson } from './commun/json.js';

export const ID_QUIZ = /^\d{4}-\d{2}-\d{2}-(matin|soir)(-\d+)?$/;

const FORMAT = 'esgi-quiz-du-jour';
const VERSION = 1;
const MOMENTS = ['matin', 'soir'];
const BALISE_INTERDITE = /<(?:(?:script|style)[\s>/]|(?:iframe|meta|form|link|object|embed|base)[\s/])/i;
const CLE_CHAPITRE = /^[a-z0-9-]+\/[a-z0-9-]+$/;
const DOSSIER_CONTENU = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'contenu');
const FORMAT_PARIS = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
});

export function creneauDe(date) {
  const parties = Object.fromEntries(FORMAT_PARIS.formatToParts(date).map((partie) => [partie.type, partie.value]));
  return {
    jour: `${parties.year}-${parties.month}-${parties.day}`,
    moment: Number(parties.hour) < 14 ? 'matin' : 'soir',
  };
}

function texteNonVide(valeur) {
  return typeof valeur === 'string' && valeur.trim() !== '';
}

function normaliser(texte) {
  return texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/[$\\{}*`_]/g, '')
    .replace(/\p{P}/gu, '')
    .replace(/\s+/gu, '');
}

function erreursQuestion(question, numero, { chapitreExiste, ancien }) {
  const prefixe = `question ${numero}`;
  if (question === null || typeof question !== 'object' || Array.isArray(question)) return [`${prefixe} : format invalide`];
  const erreurs = [];
  if (!texteNonVide(question.question)) erreurs.push(`${prefixe} : texte de la question manquant`);
  const choixValides = Array.isArray(question.choix)
    && question.choix.length === 4
    && question.choix.every(texteNonVide);
  if (!choixValides) {
    erreurs.push(`${prefixe} : il faut exactement 4 choix non vides`);
  } else if (new Set(question.choix.map((choix) => choix.trim())).size !== 4) {
    erreurs.push(`${prefixe} : les 4 choix doivent être différents`);
  }
  const reponseValide = Number.isInteger(question.reponse) && question.reponse >= 0 && question.reponse <= 3;
  if (!reponseValide) erreurs.push(`${prefixe} : reponse doit être un entier de 0 à 3`);
  if (!texteNonVide(question.explication)) erreurs.push(`${prefixe} : explication manquante`);
  const chapitreAbsentAutorise = ancien && question.chapitre === null;
  if (!chapitreAbsentAutorise && (typeof question.chapitre !== 'string' || !chapitreExiste(question.chapitre))) {
    erreurs.push(`${prefixe} : chapitre inconnu (${JSON.stringify(question.chapitre)})`);
  }
  if (question.bonus !== undefined && typeof question.bonus !== 'boolean') erreurs.push(`${prefixe} : bonus doit être vrai ou faux`);
  if (!ancien) {
    const textes = [question.question, question.explication, ...(Array.isArray(question.choix) ? question.choix : [])];
    if (textes.some((texte) => typeof texte === 'string' && BALISE_INTERDITE.test(texte))) erreurs.push(`${prefixe} : balise HTML interdite`);
  }
  if (!ancien && choixValides && reponseValide && texteNonVide(question.explication)) {
    const bon = normaliser(question.choix[question.reponse]);
    if (bon !== '' && !normaliser(question.explication).includes(bon)) {
      erreurs.push(`${prefixe} : l’explication doit citer le bon choix « ${question.choix[question.reponse]} »`);
    }
  }
  return erreurs;
}

export function verifierQuiz(quiz, { chapitreExiste, ancien = false } = {}) {
  if (quiz === null || typeof quiz !== 'object' || Array.isArray(quiz)) return ['le quiz doit être un objet JSON'];
  const erreurs = [];
  if (!texteNonVide(quiz.groupe)) erreurs.push('groupe manquant');
  const chapitresValides = Array.isArray(quiz.chapitres)
    && quiz.chapitres.length > 0
    && quiz.chapitres.every((chapitre) => chapitre !== null && typeof chapitre === 'object' && texteNonVide(chapitre.cle) && texteNonVide(chapitre.titre));
  if (!chapitresValides) erreurs.push('chapitres manquants : une liste non vide d’éléments { cle, titre } est attendue');
  if (!Array.isArray(quiz.questions) || quiz.questions.length < 1 || quiz.questions.length > 10) {
    erreurs.push('questions : il en faut de 1 à 10');
  } else {
    quiz.questions.forEach((question, index) => {
      erreurs.push(...erreursQuestion(question, index + 1, { chapitreExiste, ancien }));
    });
  }
  return erreurs;
}

export function chapitreExisteDans(dossierContenu) {
  return (cle) => {
    if (typeof cle !== 'string' || !CLE_CHAPITRE.test(cle)) return false;
    try {
      return fs.statSync(path.join(dossierContenu, ...cle.split('/'))).isDirectory();
    } catch {
      return false;
    }
  };
}

function dateValide(valeur) {
  return typeof valeur === 'string' && !Number.isNaN(new Date(valeur).getTime());
}

function erreurVerification(erreurs) {
  const erreur = new Error(erreurs.join('; '));
  erreur.erreurs = erreurs;
  return erreur;
}

function resume(id, quiz) {
  return {
    id,
    creeLe: typeof quiz.creeLe === 'string' ? quiz.creeLe : '',
    moment: quiz.moment,
    groupe: quiz.groupe,
    chapitres: quiz.chapitres,
    nombreQuestions: quiz.questions.length,
    importe: quiz.importe === true,
  };
}

function quizLisible(valeur) {
  if (valeur === null || typeof valeur !== 'object' || Array.isArray(valeur)) return false;
  if (verifierQuiz(valeur, { chapitreExiste: () => true, ancien: true }).length > 0) return false;
  return dateValide(valeur.creeLe) && MOMENTS.includes(valeur.moment);
}

export function creerDepotQuiz(dossier, { chapitreExiste = chapitreExisteDans(DOSSIER_CONTENU) } = {}) {
  async function lireQuiz(id) {
    if (typeof id !== 'string' || !ID_QUIZ.test(id)) return null;
    try {
      const quiz = await lireJson(path.join(dossier, `${id}.json`), null);
      return quizLisible(quiz) ? quiz : null;
    } catch {
      return null;
    }
  }

  async function lister() {
    let noms;
    try {
      noms = await fsp.readdir(dossier);
    } catch (erreur) {
      if (erreur.code === 'ENOENT') return [];
      throw erreur;
    }
    const ids = noms.filter((nom) => nom.endsWith('.json') && ID_QUIZ.test(nom.slice(0, -5))).map((nom) => nom.slice(0, -5));
    const resumes = [];
    for (const id of ids) {
      const quiz = await lireQuiz(id);
      if (quiz) resumes.push(resume(id, quiz));
    }
    return resumes.sort((a, b) => (a.creeLe < b.creeLe ? 1 : a.creeLe > b.creeLe ? -1 : 0));
  }

  async function reserver(base) {
    await fsp.mkdir(dossier, { recursive: true });
    for (let numero = 1; ; numero += 1) {
      const id = numero === 1 ? base : `${base}-${numero}`;
      try {
        const poignee = await fsp.open(path.join(dossier, `${id}.json`), 'wx');
        await poignee.close();
        return id;
      } catch (erreur) {
        if (erreur.code !== 'EEXIST') throw erreur;
      }
    }
  }

  async function stocker(base, construire) {
    const id = await reserver(base);
    const chemin = path.join(dossier, `${id}.json`);
    const complet = construire(id);
    try {
      await ecrireJson(chemin, complet);
    } catch (erreur) {
      await fsp.rm(chemin, { force: true });
      throw erreur;
    }
    return complet;
  }

  function contenuAgent(quiz) {
    const { format, version, id, creeLe, moment, importe, ...reste } = quiz;
    return reste;
  }

  async function ajouter(quiz, { maintenant = new Date() } = {}) {
    const erreurs = verifierQuiz(quiz, { chapitreExiste });
    if (erreurs.length > 0) throw erreurVerification(erreurs);
    const { jour, moment } = creneauDe(maintenant);
    return stocker(`${jour}-${moment}`, (id) => ({
      format: FORMAT,
      version: VERSION,
      id,
      creeLe: maintenant.toISOString(),
      moment,
      ...contenuAgent(quiz),
      importe: false,
    }));
  }

  async function importer(quiz) {
    const erreurs = verifierQuiz(quiz, { chapitreExiste, ancien: true });
    if (quiz !== null && typeof quiz === 'object') {
      if (!dateValide(quiz.creeLe)) erreurs.push('creeLe doit être une date ISO valide');
      if (!MOMENTS.includes(quiz.moment)) erreurs.push('moment doit valoir matin ou soir');
    }
    if (erreurs.length > 0) throw erreurVerification(erreurs);
    const { jour } = creneauDe(new Date(quiz.creeLe));
    return stocker(`${jour}-${quiz.moment}`, (id) => ({
      format: FORMAT,
      version: VERSION,
      id,
      creeLe: new Date(quiz.creeLe).toISOString(),
      moment: quiz.moment,
      ...contenuAgent(quiz),
      importe: true,
    }));
  }

  return { lister, lire: lireQuiz, ajouter, importer };
}
