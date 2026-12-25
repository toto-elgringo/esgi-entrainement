import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';

const FICHIERS_RACINE = new Set(['index.html', 'style.css', 'favicon.svg', 'favicon.ico']);
const DOSSIERS_PUBLICS = new Set(['css', 'js', 'contenu', 'vendor']);

export const TYPES_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.rs': 'text/plain; charset=utf-8',
  '.py': 'text/plain; charset=utf-8',
  '.c': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
};

function typeMime(fichier) {
  return TYPES_MIME[path.extname(fichier).toLowerCase()] ?? 'application/octet-stream';
}

function decouperChemin(chemin) {
  let relatif;
  try {
    relatif = decodeURIComponent(chemin).replace(/^\/+/, '');
  } catch {
    return null;
  }
  if (/[~:\\\0]/.test(relatif)) return null;
  const morceaux = relatif.split('/');
  if (morceaux.some((morceau) => morceau === '' || morceau.startsWith('.'))) return null;
  return morceaux;
}

export function cheminDansDossier(racine, chemin) {
  const morceaux = decouperChemin(chemin);
  if (!morceaux) return null;
  const base = path.resolve(racine);
  const fichier = path.resolve(base, ...morceaux);
  return fichier.startsWith(base + path.sep) ? fichier : null;
}

export function cheminPublic(racine, chemin, fichiersPrives) {
  const morceaux = decouperChemin(chemin === '/' ? 'index.html' : chemin);
  if (!morceaux) return null;
  const autorise = morceaux.length === 1 ? FICHIERS_RACINE.has(morceaux[0]) : DOSSIERS_PUBLICS.has(morceaux[0]);
  if (!autorise || fichiersPrives.has(morceaux.at(-1).toLowerCase())) return null;
  return cheminDansDossier(racine, morceaux.join('/'));
}

export function lirePlage(entete, taille) {
  if (typeof entete !== 'string') return undefined;
  const trouve = /^bytes=(\d*)-(\d*)$/.exec(entete.trim());
  if (!trouve || (trouve[1] === '' && trouve[2] === '')) return undefined;
  let debut;
  let fin;
  if (trouve[1] === '') {
    const longueur = Number(trouve[2]);
    if (longueur === 0) return null;
    debut = Math.max(0, taille - longueur);
    fin = taille - 1;
  } else {
    debut = Number(trouve[1]);
    fin = trouve[2] === '' ? taille - 1 : Math.min(Number(trouve[2]), taille - 1);
  }
  if (debut >= taille || debut > fin) return null;
  return { debut, fin };
}

export function nonModifie(requete, etag, modifieLe = null) {
  const connus = requete.headers['if-none-match'];
  if (connus !== undefined) {
    const sansPrefixe = (valeur) => valeur.trim().replace(/^W\//, '');
    return connus.trim() === '*' || connus.split(',').some((valeur) => sansPrefixe(valeur) === sansPrefixe(etag));
  }
  const depuis = modifieLe ? Date.parse(requete.headers['if-modified-since'] ?? '') : NaN;
  return Number.isFinite(depuis) && Math.floor(modifieLe.getTime() / 1000) * 1000 <= depuis;
}

function plageUtilisable(requete, entetes) {
  const condition = requete.headers['if-range'];
  return condition === undefined || condition === entetes['Last-Modified'];
}

export async function envoyerFlux(requete, reponse, fichier, entetes = {}) {
  let poignee;
  try {
    poignee = await fs.open(fichier, 'r');
  } catch {
    return false;
  }
  let flux = null;
  try {
    const infos = await poignee.stat();
    if (!infos.isFile()) return false;
    const taille = infos.size;
    const etag = `W/"${taille.toString(36)}-${Math.floor(infos.mtimeMs).toString(36)}"`;
    const base = {
      'Content-Type': typeMime(fichier),
      'Cache-Control': 'no-cache',
      'Accept-Ranges': 'bytes',
      ETag: etag,
      'Last-Modified': infos.mtime.toUTCString(),
      ...entetes,
    };
    if (nonModifie(requete, etag, infos.mtime)) {
      reponse.writeHead(304, base);
      reponse.end();
      return true;
    }
    const plage = plageUtilisable(requete, base) ? lirePlage(requete.headers.range, taille) : undefined;
    if (plage === null) {
      reponse.writeHead(416, { ...base, 'Content-Range': `bytes */${taille}` });
      reponse.end();
      return true;
    }
    if (plage) {
      reponse.writeHead(206, { ...base, 'Content-Range': `bytes ${plage.debut}-${plage.fin}/${taille}`, 'Content-Length': plage.fin - plage.debut + 1 });
      flux = poignee.createReadStream({ start: plage.debut, end: plage.fin });
    } else {
      reponse.writeHead(200, { ...base, 'Content-Length': taille });
      flux = poignee.createReadStream();
    }
    await pipeline(flux, reponse).catch(() => {});
    return true;
  } finally {
    if (!flux) await poignee.close();
  }
}

function empreinte(texte) {
  return `'sha256-${createHash('sha256').update(texte, 'utf8').digest('base64')}'`;
}

export function scriptsEnLigne(html) {
  return Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))
    .filter(([, attributs]) => !/\bsrc\s*=/i.test(attributs))
    .map(([, , contenu]) => contenu.replace(/\r\n?/g, '\n'));
}

export function politiquePage(html) {
  const empreintes = scriptsEnLigne(html).map(empreinte);
  return [
    "default-src 'self'",
    ["script-src 'self'", ...empreintes].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "frame-src 'self' https:",
    "connect-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join('; ');
}
