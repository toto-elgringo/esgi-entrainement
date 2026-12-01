import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { idVideoValide } from '../js/videos.js';

const DOSSIER_CONTENU = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'contenu');
const USAGE = [
  'Usage :',
  '  node scripts/videos.js chercher "<requête>" [nombre]   cherche sur YouTube (10 résultats par défaut)',
  '  node scripts/videos.js details <id>                   titre, chaîne, durée, chapitres et description',
  '  node scripts/videos.js transcription <id>               ce qui est dit dans la vidéo, minute par minute',
  '  node scripts/videos.js playlist <id de playlist>       vidéos d’une playlist (série)',
  '  node scripts/videos.js route hermes|local               fait passer les transcriptions par un autre ordinateur (ssh)',
  '  node scripts/videos.js attendre                       attend la fin d’un blocage de YouTube (9 min au plus par appel)',
  '  node scripts/videos.js miniatures [domaine[/chapitre]] télécharge les miniatures manquantes',
].join('\n');
const LONGUEUR_DESCRIPTION = 4000;
const DOSSIER_CACHE = path.join(os.tmpdir(), 'esgi-entrainement-videos');
const INTERVALLE_MS = 20_000;
const PAUSE_BLOCAGE_MS = 20 * 60_000;
const ATTENTE_MAX_MS = 9 * 60_000;
const PAUSE_MAX_MS = 2 * 60 * 60_000;

function lancerYtDlp(args) {
  return new Promise((resoudre, rejeter) => {
    execFile('yt-dlp', ['--no-warnings', ...args], { maxBuffer: 64 * 1024 * 1024, timeout: 120_000, windowsHide: true }, (erreur, sortie, sortieErreur) => {
      if (erreur) rejeter(new Error(erreur.code === 'ENOENT' ? 'yt-dlp introuvable : installe-le (winget install yt-dlp)' : (sortieErreur || erreur.message).trim()));
      else resoudre(sortie);
    });
  });
}

function citer(texte) {
  return `'${String(texte).replaceAll("'", "'\\''")}'`;
}

function lancerSsh(hote, commande) {
  return new Promise((resoudre, rejeter) => {
    execFile('ssh', ['-o', 'ConnectTimeout=15', '-o', 'BatchMode=yes', hote, commande], { maxBuffer: 64 * 1024 * 1024, timeout: 120_000, windowsHide: true }, (erreur, sortie, sortieErreur) => {
      if (erreur) rejeter(new Error((sortieErreur || erreur.message).trim()));
      else resoudre(sortie);
    });
  });
}

export function outilsDistants(hote, lancer = lancerSsh) {
  return {
    ytDlp: (args) => lancer(hote, ['~/.local/bin/yt-dlp', '--no-warnings', ...args.map(citer)].join(' ')),
    async lireJson(adresse) {
      const sortie = await lancer(hote, `curl -sS --max-time 30 -w '\\n%{http_code}' ${citer(adresse)}`);
      const fin = sortie.lastIndexOf('\n');
      const code = sortie.slice(fin + 1).trim();
      if (code !== '200') throw new Error(`transcription indisponible (${code})`);
      return JSON.parse(sortie.slice(0, fin));
    },
  };
}

const NOM_HOTE = /^[A-Za-z0-9._-]{1,64}$/;

async function lireRoute(dossier) {
  const route = JSON.parse(await fs.readFile(path.join(dossier, 'route.json'), 'utf8').catch(() => '{}'));
  return NOM_HOTE.test(route.ssh ?? '') ? route : {};
}

async function changerRoute(dossier, valeur) {
  await fs.mkdir(dossier, { recursive: true });
  if (valeur === 'local') {
    await fs.writeFile(path.join(dossier, 'route.json'), '{}');
    return 'Transcriptions demandées depuis ce PC.';
  }
  if (!NOM_HOTE.test(valeur ?? '')) throw new Error('route : donne « local » ou un nom d’hôte SSH (ex. hermes)');
  await fs.writeFile(path.join(dossier, 'route.json'), JSON.stringify({ ssh: valeur }));
  return `Transcriptions demandées depuis ${valeur} (ssh, ~/.local/bin/yt-dlp).`;
}

async function lireJsonWeb(adresse) {
  const reponse = await fetch(adresse);
  if (!reponse.ok) throw new Error(`transcription indisponible (${reponse.status})`);
  return reponse.json();
}

async function telechargerImage(adresse) {
  const reponse = await fetch(adresse);
  if (!reponse.ok) throw new Error(`miniature indisponible (${reponse.status})`);
  return Buffer.from(await reponse.arrayBuffer());
}

function lignesJson(sortie) {
  return sortie.split('\n').filter((ligne) => ligne.trim()).map((ligne) => JSON.parse(ligne));
}

function vues(nombre) {
  return typeof nombre === 'number' ? `${nombre.toLocaleString('fr-FR')} vues` : 'vues ?';
}

function dateDe(brute) {
  return /^\d{8}$/.test(brute ?? '') ? `${brute.slice(6)}/${brute.slice(4, 6)}/${brute.slice(0, 4)}` : 'date ?';
}

export function formaterResultats(resultats) {
  if (resultats.length === 0) return 'Aucun résultat.';
  return resultats
    .map((video) => `${video.id} | ${video.duration_string ?? '?'} | ${video.channel ?? '?'} | ${vues(video.view_count)}\n    ${video.title}`)
    .join('\n');
}

export function formaterDetails(video) {
  const chapitres = (video.chapters ?? []).map((chapitre) => `  - ${chapitre.title}`);
  const description = (video.description ?? '').trim();
  return [
    `id : ${video.id}`,
    `titre : ${video.title}`,
    `chaîne : ${video.channel ?? video.uploader ?? '?'}`,
    `durée : ${video.duration_string ?? '?'}`,
    `publiée le : ${dateDe(video.upload_date)} · ${vues(video.view_count)} · ${video.like_count ?? '?'} j'aime`,
    `langue : ${video.language ?? '?'}`,
    ...(chapitres.length ? ['chapitres :', ...chapitres] : []),
    'description :',
    description.length > LONGUEUR_DESCRIPTION ? `${description.slice(0, LONGUEUR_DESCRIPTION)}…` : description || '(vide)',
  ].join('\n');
}

function pisteJson3(pistes) {
  return Array.isArray(pistes) ? pistes.find((piste) => piste.ext === 'json3') : undefined;
}

export function choisirSousTitres(video) {
  const manuels = video.subtitles ?? {};
  const auto = video.automatic_captions ?? {};
  const langue = video.language ?? 'fr';
  const essais = [
    [manuels, 'fr', 'fr (écrits à la main)'],
    [auto, 'fr-orig', 'fr (automatiques)'],
    [manuels, langue, `${langue} (écrits à la main)`],
    [auto, `${langue}-orig`, `${langue} (automatiques)`],
    [manuels, 'en', 'en (écrits à la main)'],
    [auto, 'en-orig', 'en (automatiques)'],
    [auto, 'fr', 'fr (traduits automatiquement)'],
  ];
  for (const [source, cle, nom] of essais) {
    const piste = pisteJson3(source[cle]);
    if (piste) return { adresse: piste.url, nom };
  }
  return null;
}

export function texteTranscription(json3, pas = 30) {
  const blocs = new Map();
  for (const evenement of json3?.events ?? []) {
    const texte = (evenement.segs ?? []).map((seg) => seg.utf8 ?? '').join('').replace(/\s+/g, ' ').trim();
    if (!texte) continue;
    const debut = Math.floor((evenement.tStartMs ?? 0) / 1000 / pas) * pas;
    blocs.set(debut, `${blocs.get(debut) ?? ''} ${texte}`.trim());
  }
  return [...blocs].map(([debut, texte]) => `[${minutes(debut)}] ${texte}`).join('\n');
}

function minutes(secondes) {
  const h = Math.floor(secondes / 3600);
  const m = Math.floor((secondes % 3600) / 60);
  const s = String(secondes % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

function heure(ms) {
  return new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function attendreMs(ms) {
  return new Promise((resoudre) => setTimeout(resoudre, ms));
}

export function creerGarde({ dossier = DOSSIER_CACHE, nomEtat = 'etat.json', maintenant = Date.now, attendre = attendreMs, intervalle = INTERVALLE_MS, pause = PAUSE_BLOCAGE_MS } = {}) {
  const fichierEtat = path.join(dossier, nomEtat);
  const lireEtat = async () => JSON.parse(await fs.readFile(fichierEtat, 'utf8').catch(() => '{}'));
  const ecrireEtat = async (etat) => {
    await fs.mkdir(dossier, { recursive: true });
    await fs.writeFile(fichierEtat, JSON.stringify(etat));
  };
  const blocage = (jusqua) => new Error(`YouTube refuse les transcriptions (429). Ne réessaie pas avant ${heure(jusqua)} : continue avec details et les transcriptions déjà en cache.`);
  return {
    lireCache: (id) => fs.readFile(path.join(dossier, `${id}.txt`), 'utf8').catch(() => null),
    async ecrireCache(id, texte) {
      await fs.mkdir(dossier, { recursive: true });
      await fs.writeFile(path.join(dossier, `${id}.txt`), texte);
    },
    async attendreFinBlocage(maximum = ATTENTE_MAX_MS) {
      const { bloqueJusqua = 0 } = await lireEtat();
      const reste = bloqueJusqua - maintenant();
      if (reste <= 0) return 'Pas de blocage : tu peux demander des transcriptions.';
      await attendre(Math.min(reste, maximum));
      return reste <= maximum ? 'Blocage terminé : tu peux redemander des transcriptions.' : `Encore bloqué jusqu’à ${heure(bloqueJusqua)} : relance « attendre » ou continue avec details.`;
    },
    async demander(action) {
      const etat = await lireEtat();
      const debut = maintenant();
      if ((etat.bloqueJusqua ?? 0) > debut) throw blocage(etat.bloqueJusqua);
      const attente = Math.max(0, (etat.prochaine ?? 0) - debut);
      await ecrireEtat({ ...etat, prochaine: debut + attente + intervalle });
      if (attente) await attendre(attente);
      let resultat;
      try {
        resultat = await action();
      } catch (erreur) {
        if (!/429/.test(erreur.message)) throw erreur;
        const actuel = await lireEtat();
        const refus = (actuel.refus ?? 0) + 1;
        const jusqua = maintenant() + Math.min(pause * 2 ** (refus - 1), PAUSE_MAX_MS);
        await ecrireEtat({ ...actuel, refus, bloqueJusqua: jusqua });
        throw blocage(jusqua);
      }
      const actuel = await lireEtat();
      if (actuel.refus) await ecrireEtat({ ...actuel, refus: 0 });
      return resultat;
    },
  };
}

async function transcription(id, { ytDlp, lireJson, garde }) {
  const enCache = await garde.lireCache(id);
  if (enCache !== null) return enCache;
  const [video] = lignesJson(await ytDlp(['--dump-json', '--skip-download', `https://www.youtube.com/watch?v=${id}`]));
  const choix = choisirSousTitres(video);
  const texte = choix
    ? [`${video.title} · ${video.duration_string ?? '?'} · sous-titres ${choix.nom}`, texteTranscription(await garde.demander(() => lireJson(choix.adresse)))].join('\n')
    : `${video.title}\nAucun sous-titre : se fier à la description et aux chapitres (details).`;
  await garde.ecrireCache(id, texte);
  return texte;
}

async function dossiersChapitres(dossierContenu, filtre) {
  const [domaineVoulu, chapitreVoulu] = (filtre ?? '').split('/');
  const domaines = domaineVoulu ? [domaineVoulu] : await fs.readdir(dossierContenu);
  const dossiers = [];
  for (const domaine of domaines) {
    const entrees = await fs.readdir(path.join(dossierContenu, domaine), { withFileTypes: true }).catch(() => []);
    for (const entree of entrees) {
      if (entree.isDirectory() && (!chapitreVoulu || entree.name.startsWith(chapitreVoulu))) dossiers.push(path.join(dossierContenu, domaine, entree.name));
    }
  }
  return dossiers;
}

async function existe(fichier) {
  return fs.access(fichier).then(() => true, () => false);
}

export async function telechargerMiniatures({ dossierContenu = DOSSIER_CONTENU, filtre, telecharger = telechargerImage } = {}) {
  const lignes = [];
  let erreurs = 0;
  for (const dossier of await dossiersChapitres(dossierContenu, filtre)) {
    const meta = JSON.parse((await fs.readFile(path.join(dossier, 'chapitre.json'), 'utf8').catch(() => 'null')) ?? 'null');
    for (const video of Array.isArray(meta?.videos) ? meta.videos : []) {
      if (!idVideoValide(video?.id)) continue;
      const fichier = path.join(dossier, 'images', 'videos', `${video.id}.jpg`);
      if (await existe(fichier)) continue;
      try {
        const image = await telecharger(`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`);
        await fs.mkdir(path.dirname(fichier), { recursive: true });
        await fs.writeFile(fichier, image);
        lignes.push(`ajoutée : ${path.relative(dossierContenu, fichier).replaceAll('\\', '/')}`);
      } catch (erreur) {
        erreurs += 1;
        lignes.push(`ERREUR : ${video.id} (${path.basename(dossier)}) : ${erreur.message}`);
      }
    }
  }
  if (lignes.length === 0) lignes.push('Toutes les miniatures sont déjà là.');
  return { code: erreurs ? 1 : 0, sortie: lignes.join('\n') };
}

export async function executer(args, { ytDlp = lancerYtDlp, dossierContenu = DOSSIER_CONTENU, telecharger = telechargerImage, lireJson = lireJsonWeb, garde, dossierCache = DOSSIER_CACHE, distants = outilsDistants } = {}) {
  const [commande, valeur, nombre] = args;
  const route = await lireRoute(dossierCache);
  const outilsTranscription = route.ssh ? distants(route.ssh) : { ytDlp, lireJson };
  const gardeRoute = garde ?? creerGarde({ dossier: dossierCache, nomEtat: route.ssh ? `etat-${route.ssh}.json` : 'etat.json' });
  try {
    if (commande === 'chercher' && valeur) {
      const n = Math.min(Math.max(Number.parseInt(nombre ?? '10', 10) || 10, 1), 30);
      return { code: 0, sortie: formaterResultats(lignesJson(await ytDlp([`ytsearch${n}:${valeur}`, '--flat-playlist', '--dump-json']))) };
    }
    if (commande === 'details' && idVideoValide(valeur)) {
      const [video] = lignesJson(await ytDlp(['--dump-json', '--skip-download', `https://www.youtube.com/watch?v=${valeur}`]));
      return { code: 0, sortie: formaterDetails(video) };
    }
    if (commande === 'route') return { code: 0, sortie: await changerRoute(dossierCache, valeur) };
    if (commande === 'attendre') return { code: 0, sortie: await gardeRoute.attendreFinBlocage() };
    if (commande === 'transcription' && idVideoValide(valeur)) {
      return { code: 0, sortie: await transcription(valeur, { ...outilsTranscription, garde: gardeRoute }) };
    }
    if (commande === 'playlist' && /^[A-Za-z0-9_-]{10,64}$/.test(valeur ?? '')) {
      return { code: 0, sortie: formaterResultats(lignesJson(await ytDlp([`https://www.youtube.com/playlist?list=${valeur}`, '--flat-playlist', '--dump-json']))) };
    }
    if (commande === 'miniatures') return await telechargerMiniatures({ dossierContenu, filtre: valeur, telecharger });
    return { code: 1, sortie: USAGE };
  } catch (erreur) {
    return { code: 1, sortie: `ERREUR : ${erreur.message}` };
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { code, sortie } = await executer(process.argv.slice(2));
  process.stdout.write(`${sortie}\n`);
  process.exitCode = code;
}
