import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { idVideoValide } from '../js/videos.js';

const DOSSIER_CONTENU = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'contenu');
const USAGE = [
  'Usage :',
  '  node scripts/videos.js chercher "<requête>" [nombre]   cherche sur YouTube (10 résultats par défaut)',
  '  node scripts/videos.js details <id>                   titre, chaîne, durée, chapitres et description',
  '  node scripts/videos.js miniatures [domaine[/chapitre]] télécharge les miniatures manquantes',
].join('\n');
const LONGUEUR_DESCRIPTION = 4000;

function lancerYtDlp(args) {
  return new Promise((resoudre, rejeter) => {
    execFile('yt-dlp', ['--no-warnings', ...args], { maxBuffer: 64 * 1024 * 1024, timeout: 120_000, windowsHide: true }, (erreur, sortie, sortieErreur) => {
      if (erreur) rejeter(new Error(erreur.code === 'ENOENT' ? 'yt-dlp introuvable : installe-le (winget install yt-dlp)' : (sortieErreur || erreur.message).trim()));
      else resoudre(sortie);
    });
  });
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

export async function executer(args, { ytDlp = lancerYtDlp, dossierContenu = DOSSIER_CONTENU, telecharger = telechargerImage } = {}) {
  const [commande, valeur, nombre] = args;
  try {
    if (commande === 'chercher' && valeur) {
      const n = Math.min(Math.max(Number.parseInt(nombre ?? '10', 10) || 10, 1), 30);
      return { code: 0, sortie: formaterResultats(lignesJson(await ytDlp([`ytsearch${n}:${valeur}`, '--flat-playlist', '--dump-json']))) };
    }
    if (commande === 'details' && idVideoValide(valeur)) {
      const [video] = lignesJson(await ytDlp(['--dump-json', '--skip-download', `https://www.youtube.com/watch?v=${valeur}`]));
      return { code: 0, sortie: formaterDetails(video) };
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
