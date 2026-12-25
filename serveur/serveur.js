import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { DOMAINES_CODE, LANGAGES } from '../js/domaines.js';
import { typeSupport } from '../js/supports.js';
import { ErreurHttp, ErreurSynchro } from './commun/erreurs.js';
import { ContenuIntrouvable, creerSommaires, lireExercice } from './contenu-code.js';
import { etatOutils, EXECUTEURS, rafraichirOutils } from './executeurs.js';
import { cheminDansDossier, cheminPublic, envoyerFlux, nonModifie, politiquePage, TYPES_MIME } from './fichiers.js';
import { creerGardes, hotePermis } from './gardes.js';
import { couperResultat, TropDeDemandes } from './processus.js';
import { ID_QUIZ } from './quiz-du-jour.js';

const TAILLE_MAX_CORPS = 512 * 1024;
const FICHIER_OBSIDIAN = 'synchro-obsidian.json';
const STATUTS_SYNCHRO = { deja_en_cours: 409, desactivee: 403 };
const ACTIONS_SYNCHRO = [
  { methode: 'POST', nom: 'synchroniser', statut: 202, action: (synchro) => synchro.demarrer() },
  { methode: 'POST', nom: 'reprendre', statut: 202, action: (synchro) => synchro.reprendre() },
  { methode: 'POST', nom: 'arreter', action: (synchro) => synchro.arreter() },
  { methode: 'GET', nom: 'etat', action: (synchro) => synchro.etat() },
];
const ENTETES_SECURITE = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "frame-ancestors 'self'",
};
const CSP_SUPPORT_HTML = "sandbox allow-scripts allow-popups; frame-ancestors 'self'";
const MESSAGE_ERREUR_INTERNE = 'Erreur interne du serveur';

function envoyerJson(reponse, statut, donnees, entetes = {}) {
  reponse.writeHead(statut, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...entetes });
  reponse.end(JSON.stringify(donnees));
}

async function lireCorpsJson(requete) {
  const morceaux = [];
  let taille = 0;
  for await (const morceau of requete) {
    taille += morceau.length;
    if (taille > TAILLE_MAX_CORPS) throw new ErreurHttp(413, 'Requête trop volumineuse');
    morceaux.push(morceau);
  }
  try {
    return JSON.parse(Buffer.concat(morceaux).toString('utf8') || '{}');
  } catch {
    throw new ErreurHttp(400, 'JSON invalide');
  }
}

function domaineAutorise(domaine, langage) {
  return typeof domaine === 'string' && Object.hasOwn(DOMAINES_CODE, domaine) && DOMAINES_CODE[domaine].langage === langage;
}

async function lireCode(requete) {
  const corps = await lireCorpsJson(requete);
  if (typeof corps.code !== 'string') throw new ErreurHttp(400, 'Le champ « code » est obligatoire');
  if (corps.entree !== undefined && typeof corps.entree !== 'string') throw new ErreurHttp(400, 'Le champ « entree » doit être un texte');
  return corps;
}

async function servirPage(requete, reponse, fichier, gardes) {
  let html;
  try {
    html = await fs.readFile(fichier, 'utf8');
  } catch {
    return false;
  }
  reponse.writeHead(200, {
    'Content-Type': TYPES_MIME['.html'],
    'Cache-Control': 'no-cache',
    'Content-Security-Policy': politiquePage(html),
    'Set-Cookie': gardes.cookie(requete),
  });
  reponse.end(html);
  return true;
}

async function servirSommaire({ requete, reponse, parametres }, sommaires) {
  const { texte, etag } = await sommaires.lireTexte(parametres[0]);
  const entetes = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache', ETag: etag };
  const inchange = nonModifie(requete, etag);
  reponse.writeHead(inchange ? 304 : 200, entetes);
  reponse.end(inchange ? undefined : texte);
}

async function servirFichier({ requete, reponse, url }, { racine, fichiersPrives, gardes }) {
  const fichier = cheminPublic(racine, url.pathname, fichiersPrives);
  if (!fichier) throw new ErreurHttp(404, 'Fichier introuvable');
  const envoye = path.basename(fichier) === 'index.html' && path.dirname(fichier) === path.resolve(racine)
    ? await servirPage(requete, reponse, fichier, gardes)
    : await envoyerFlux(requete, reponse, fichier);
  if (!envoye) throw new ErreurHttp(404, 'Fichier introuvable');
}

const PAGE_SUPPORT_ABSENT = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Support introuvable</title>
<style>body{font-family:system-ui,sans-serif;margin:0;display:grid;place-items:center;min-height:100vh;background:#14171f;color:#e6e9f0}
div{max-width:520px;padding:24px;line-height:1.5}code{background:#262b38;padding:2px 6px;border-radius:4px}</style></head>
<body><div><h2>Support introuvable sur cet ordinateur</h2>
<p>Les supports originaux ne sont pas dans le dépôt : le site les lit dans ton dossier de cours.</p>
<p>Indique ce dossier en lançant <code>DOSSIER_SUPPORTS="chemin/du/dossier" npm start</code>.</p></div></body></html>`;

async function servirSupport({ requete, reponse, parametres }, dossierSupports) {
  const fichier = dossierSupports ? cheminDansDossier(dossierSupports, parametres[0]) : null;
  if (fichier && typeSupport(fichier)) {
    const entetes = path.extname(fichier).toLowerCase() === '.html' ? { 'Content-Security-Policy': CSP_SUPPORT_HTML } : {};
    if (await envoyerFlux(requete, reponse, fichier, entetes)) return;
  }
  reponse.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  reponse.end(PAGE_SUPPORT_ABSENT);
}

function signalDeRequete(reponse) {
  const controleur = new AbortController();
  reponse.on('close', () => {
    if (!reponse.writableFinished) controleur.abort();
  });
  return controleur.signal;
}

async function actionSynchro(requete, cle, synchro, action) {
  if (!synchro) throw new ErreurHttp(503, `La synchro ${cle} n’est pas disponible`);
  if (requete.method === 'POST') await lireCorpsJson(requete);
  try {
    return await action(synchro);
  } catch (erreur) {
    if (erreur instanceof ErreurSynchro) throw new ErreurHttp(STATUTS_SYNCHRO[erreur.code] ?? 400, erreur.message);
    throw erreur;
  }
}

function routesLangages(dossierContenu, gardes) {
  return Object.keys(LANGAGES).flatMap((langage) => {
    const executeur = EXECUTEURS[langage];
    return [
      {
        methode: 'POST',
        chemin: `/api/${langage}/executer`,
        garde: gardes.ecriture,
        action: async ({ requete, reponse }) => {
          const signal = signalDeRequete(reponse);
          const { code, entree } = await lireCode(requete);
          return couperResultat(await executeur.executerProgramme(code, entree ?? '', { signal }));
        },
      },
      {
        methode: 'POST',
        chemin: `/api/${langage}/verifier`,
        garde: gardes.ecriture,
        action: async ({ requete, reponse }) => {
          const signal = signalDeRequete(reponse);
          const { domaine = langage, chapitreId, exerciceId, code } = await lireCode(requete);
          if (!domaineAutorise(domaine, langage)) throw new ErreurHttp(400, 'Domaine inconnu');
          const exercice = await lireExercice(path.join(dossierContenu, domaine), langage, chapitreId, exerciceId);
          return couperResultat(await executeur.verifierExercice(exercice, code, { signal }));
        },
      },
    ];
  });
}

function routesSynchros(synchros, gardes) {
  return Object.entries(synchros).flatMap(([cle, synchro]) =>
    ACTIONS_SYNCHRO.map(({ methode, nom, statut, action }) => ({
      methode,
      statut,
      chemin: `/api/${cle}/${nom}`,
      garde: methode === 'POST' ? gardes.ecriture : gardes.lecture,
      action: ({ requete }) => actionSynchro(requete, synchro?.nom ?? cle, synchro, action),
    })),
  );
}

function routesProgression(progression, gardes) {
  const lecture = {
    methode: 'GET',
    chemin: '/api/progression',
    garde: gardes.lecture,
    action: async ({ url }) => {
      if (!progression) return { active: false };
      const etat = await progression.lire();
      const connu = url.searchParams.get('depuis');
      return connu !== null && connu === etat.modifieLe ? { active: true, inchange: true } : { active: true, ...etat };
    },
  };
  if (!progression) return [lecture];
  return [
    lecture,
    {
      methode: 'POST',
      chemin: '/api/progression',
      garde: gardes.ecriture,
      action: async ({ requete }) => progression.appliquer((await lireCorpsJson(requete)).changements),
    },
  ];
}

function routesQuizDuJour(quizDuJour, gardes) {
  return [
    {
      methode: 'GET',
      chemin: '/api/quiz-du-jour',
      garde: gardes.lecture,
      action: async () => (quizDuJour ? { active: true, quiz: await quizDuJour.lister() } : { active: false }),
    },
    {
      methode: 'GET',
      motif: /^\/api\/quiz-du-jour\/([^/]+)$/,
      garde: gardes.lecture,
      action: async ({ parametres }) => {
        const id = parametres[0];
        const quiz = quizDuJour && ID_QUIZ.test(id) ? await quizDuJour.lire(id) : null;
        if (!quiz) throw new ErreurHttp(404, 'Quiz introuvable');
        return quiz;
      },
    },
  ];
}

function creerRoutes(options) {
  const { dossierContenu, dossierSupports, synchros, sommaires, gardes, progression, quizDuJour } = options;
  return [
    { methode: 'GET', chemin: '/api/etat', garde: gardes.lecture, action: () => etatOutils() },
    { methode: 'POST', chemin: '/api/etat/rafraichir', garde: gardes.ecriture, action: () => rafraichirOutils() },
    { methode: 'GET', motif: /^\/api\/sommaire\/([^/]+)$/, garde: gardes.lecture, brut: true, action: (contexte) => servirSommaire(contexte, sommaires) },
    ...routesLangages(dossierContenu, gardes),
    ...routesSynchros(synchros, gardes),
    ...routesProgression(progression, gardes),
    ...routesQuizDuJour(quizDuJour, gardes),
    { methode: 'GET', motif: /^\/supports\/(.+)$/, garde: gardes.aucune, brut: true, action: (contexte) => servirSupport(contexte, dossierSupports) },
    { methode: 'GET', motif: /^\/(?!api\/)/, garde: gardes.aucune, brut: true, action: (contexte) => servirFichier(contexte, options) },
  ];
}

function trouverRoute(routes, methode, chemin) {
  const autres = new Set();
  for (const route of routes) {
    const correspondance = route.chemin === chemin ? [chemin] : route.motif?.exec(chemin);
    if (!correspondance) continue;
    if (route.methode === methode) return { route, parametres: correspondance.slice(1) };
    autres.add(route.methode);
  }
  if (autres.size === 0) throw new ErreurHttp(404, chemin.startsWith('/api/') ? 'Route inconnue' : 'Fichier introuvable');
  const permises = [...autres].flatMap((permise) => (permise === 'GET' ? ['GET', 'HEAD'] : [permise])).join(', ');
  throw new ErreurHttp(405, `Méthode refusée : ${permises} seulement`, { Allow: permises });
}

function statutErreur(erreur) {
  if (erreur instanceof ErreurHttp) return erreur.statut;
  if (erreur instanceof ContenuIntrouvable) return 404;
  if (erreur instanceof TropDeDemandes) return 503;
  return 500;
}

function lireUrl(requete) {
  try {
    return new URL(requete.url, 'http://localhost');
  } catch {
    throw new ErreurHttp(400, 'Adresse invalide');
  }
}

export function creerServeur({ racine, dossierContenu, dossierSupports, synchros = {}, adresses = [], chemin = null, progression = null, quizDuJour = null, sommaires = creerSommaires(dossierContenu) }) {
  const gardes = creerGardes(randomUUID(), { adresses, chemin });
  const fichiersPrives = new Set(
    [...Object.values(synchros).flatMap((synchro) => synchro?.fichiersPrives ?? []), FICHIER_OBSIDIAN].map((nom) => nom.toLowerCase()),
  );
  const routes = creerRoutes({ racine, dossierContenu, dossierSupports, synchros, sommaires, gardes, fichiersPrives, progression, quizDuJour });

  const serveur = http.createServer(async (requete, reponse) => {
    for (const [nom, valeur] of Object.entries(ENTETES_SECURITE)) reponse.setHeader(nom, valeur);
    try {
      if (!hotePermis(requete, adresses)) throw new ErreurHttp(403, 'Requête refusée');
      const url = lireUrl(requete);
      const { route, parametres } = trouverRoute(routes, requete.method === 'HEAD' ? 'GET' : requete.method, url.pathname);
      route.garde(requete);
      const contexte = { requete, reponse, url, parametres };
      if (route.brut) await route.action(contexte);
      else envoyerJson(reponse, route.statut ?? 200, await route.action(contexte));
    } catch (erreur) {
      const statut = statutErreur(erreur);
      if (statut === 500) console.error(erreur);
      if (reponse.headersSent) {
        reponse.destroy();
        return;
      }
      envoyerJson(reponse, statut, { erreur: statut === 500 ? MESSAGE_ERREUR_INTERNE : erreur.message }, erreur.entetes);
    }
  });
  serveur.on('close', () => sommaires.fermer());
  return serveur;
}
