import os from 'node:os';
import path from 'node:path';

export const PORT_PAR_DEFAUT = 3001;
const SYNCHROS = ['active', 'desactivee'];
const CHEMIN_SITE = /^\/(?:[a-z0-9_-]+\/)+$/i;

export function lireAdresses(texte) {
  return (texte ?? '')
    .split(',')
    .map((adresse) => adresse.trim().toLowerCase())
    .filter(Boolean);
}

export function dossierSupportsParDefaut(maison = os.homedir()) {
  return path.join(maison, 'Obsidian', 'Second Cerveau', 'Cours - ESGI');
}

export function dossierQuizParDefaut(maison = os.homedir()) {
  return path.join(maison, '.local', 'share', 'esgi-entrainement', 'quiz-du-jour');
}

function lirePort(texte) {
  if (!texte) return PORT_PAR_DEFAUT;
  const port = Number(texte);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(`PORT invalide : « ${texte} » (un nombre entre 1 et 65535)`);
  return port;
}

function lireSynchroDesactivee(valeur) {
  if (valeur && !SYNCHROS.includes(valeur)) throw new Error(`ESGI_SYNCHRO inconnu : « ${valeur} » (valeurs possibles : ${SYNCHROS.join(', ')})`);
  return valeur === 'desactivee';
}

function lireChemin(valeur) {
  if (!valeur) return null;
  if (!CHEMIN_SITE.test(valeur)) throw new Error(`ESGI_CHEMIN invalide : « ${valeur} » (exemple : /esgi-entrainement/)`);
  return valeur;
}

function lireClaude(commande, racine) {
  if (!commande) return { commande: 'claude', args: [] };
  if (/\.m?js$/i.test(commande)) return { commande: process.execPath, args: [path.resolve(racine, commande)] };
  return { commande, args: [] };
}

export function lireReglages(env, { racine = process.cwd(), maison = os.homedir() } = {}) {
  return {
    port: lirePort(env.PORT),
    dossierSupports: env.DOSSIER_SUPPORTS || dossierSupportsParDefaut(maison),
    claude: lireClaude(env.ESGI_CLAUDE, racine),
    adresses: lireAdresses(env.ESGI_ADRESSES),
    chemin: lireChemin(env.ESGI_CHEMIN),
    synchroDesactivee: lireSynchroDesactivee(env.ESGI_SYNCHRO),
    progression: env.ESGI_PROGRESSION || null,
    quizDuJour: env.ESGI_QUIZ_DU_JOUR || null,
  };
}

export function messagePortOccupe(port) {
  const autre = port < 65535 ? port + 1 : port - 1;
  return `Le port ${port} est déjà utilisé. Lance avec un autre port : PORT=${autre} npm start (PowerShell : $env:PORT=${autre}; npm start)`;
}
