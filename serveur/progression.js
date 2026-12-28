import fs from 'node:fs/promises';
import path from 'node:path';
import { estObjet } from '../js/commun.js';
import { appliquerChangement, changementValide, progressionVide } from '../js/fusion-progression.js';
import { ErreurHttp } from './commun/erreurs.js';
import { ecrireJson, lireJson } from './commun/json.js';

export const SAUVEGARDES_GARDEES = 14;
const MAX_CHANGEMENTS = 2000;
const NOM_SAUVEGARDE = /^progression-\d{4}-\d{2}-\d{2}\.json$/;

function bornerDates(dates, limite) {
  if (!estObjet(dates)) return {};
  return Object.fromEntries(Object.entries(dates).map(([id, date]) => [id, Math.min(date, limite)]));
}

function etatDepuis(contenu, limite) {
  const progression = progressionVide();
  for (const partie of Object.keys(progression)) {
    if (estObjet(contenu?.progression?.[partie])) progression[partie] = contenu.progression[partie];
  }
  return {
    existe: Boolean(contenu),
    progression,
    dates: bornerDates(contenu?.dates, limite),
    supprimes: bornerDates(contenu?.supprimes, limite),
    modifieLe: contenu?.modifieLe ?? null,
    reprise: contenu?.reprise ?? null,
  };
}

function enregistrement({ progression, dates, supprimes, modifieLe, reprise }) {
  return { format: 'esgi-entrainement', version: 1, modifieLe, ...(reprise ? { reprise } : {}), progression, dates, supprimes };
}

async function lireValide(chemin) {
  let contenu;
  try {
    contenu = await lireJson(chemin, null);
  } catch (erreur) {
    if (erreur instanceof SyntaxError) return { abime: true };
    throw erreur;
  }
  if (contenu === null) return { contenu: null };
  return estObjet(contenu) && estObjet(contenu.progression) ? { contenu } : { abime: true };
}

async function signatureDe(chemin) {
  try {
    const { mtimeMs, size, ino } = await fs.stat(chemin);
    return `${mtimeMs}-${size}-${ino}`;
  } catch (erreur) {
    if (erreur.code === 'ENOENT') return null;
    throw erreur;
  }
}

export function creerProgression(chemin, { maintenant = Date.now, journal = console.error } = {}) {
  const dossierSauvegardes = path.join(path.dirname(chemin), 'sauvegardes');
  let file = Promise.resolve();
  let memoire = null;
  let jourSauvegarde = null;

  function enFile(tache) {
    const resultat = file.then(tache);
    file = resultat.catch(() => {});
    return resultat;
  }

  async function garder(etat) {
    memoire = { signature: await signatureDe(chemin), etat };
    return etat;
  }

  function prochaineDate(precedente) {
    const apres = Date.parse(precedente ?? '') + 1;
    return new Date(Math.max(maintenant(), Number.isFinite(apres) ? apres : 0)).toISOString();
  }

  async function listerSauvegardes() {
    const noms = await fs.readdir(dossierSauvegardes).catch(() => []);
    return noms.filter((nom) => NOM_SAUVEGARDE.test(nom)).sort().reverse();
  }

  async function sauvegarderUneFoisParJour() {
    const jour = new Date(maintenant()).toLocaleDateString('sv-SE');
    if (jourSauvegarde === jour) return;
    try {
      const copie = path.join(dossierSauvegardes, `progression-${jour}.json`);
      await fs.mkdir(dossierSauvegardes, { recursive: true });
      if ((await signatureDe(copie)) === null) {
        await fs.copyFile(chemin, `${copie}.tmp`);
        await fs.rename(`${copie}.tmp`, copie);
      }
      const anciennes = (await listerSauvegardes()).slice(SAUVEGARDES_GARDEES);
      await Promise.all(anciennes.map((nom) => fs.rm(path.join(dossierSauvegardes, nom), { force: true })));
      jourSauvegarde = jour;
    } catch (erreur) {
      journal(`Copie de secours de la progression impossible : ${erreur.message}`);
    }
  }

  async function reparer() {
    const misDeCote = `${chemin}.abime-${new Date(maintenant()).toISOString().replace(/[:.]/g, '-')}`;
    await fs.rename(chemin, misDeCote);
    for (const nom of await listerSauvegardes()) {
      const { contenu } = await lireValide(path.join(dossierSauvegardes, nom)).catch(() => ({}));
      if (!contenu) continue;
      const modifieLe = prochaineDate(contenu.modifieLe);
      const repris = { ...contenu, modifieLe, reprise: { depuis: contenu.modifieLe ?? null, le: modifieLe } };
      await ecrireJson(chemin, repris, { compact: true });
      journal(`Progression illisible, mise de côté dans ${misDeCote} : copie ${nom} reprise.`);
      return repris;
    }
    journal(`Progression illisible, mise de côté dans ${misDeCote} : aucune copie de secours lisible.`);
    return null;
  }

  async function charger() {
    if (memoire && memoire.signature === (await signatureDe(chemin))) return memoire.etat;
    memoire = null;
    const { contenu, abime } = await lireValide(chemin);
    return garder(etatDepuis(abime ? await reparer() : contenu, maintenant()));
  }

  async function appliquerMaintenant(changements) {
    const etat = await charger();
    const precedent = etat.modifieLe;
    const modifieLe = prochaineDate(precedent);
    const limite = maintenant();
    if (etat.existe) await sauvegarderUneFoisParJour();
    memoire = null;
    const retenus = changements.map((changement) => {
      const { valeur } = appliquerChangement(etat, { ...changement, faitLe: Math.min(changement.faitLe, limite) });
      return { partie: changement.partie, cle: changement.cle, valeur };
    });
    const nouveau = { ...etat, existe: true, modifieLe, reprise: etat.existe ? etat.reprise : { depuis: null, le: modifieLe } };
    await fs.mkdir(path.dirname(chemin), { recursive: true });
    await ecrireJson(chemin, enregistrement(nouveau), { compact: true });
    await garder(nouveau);
    return { retenus, modifieLe, precedent };
  }

  async function appliquer(changements) {
    if (!Array.isArray(changements) || changements.length < 1 || changements.length > MAX_CHANGEMENTS) {
      throw new ErreurHttp(400, `Il faut entre 1 et ${MAX_CHANGEMENTS} changements`);
    }
    if (!changements.every(changementValide)) throw new ErreurHttp(400, 'Changement de progression invalide');
    return enFile(() => appliquerMaintenant(changements));
  }

  return { lire: () => enFile(charger), appliquer };
}
