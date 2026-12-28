import { ErreurSynchro } from './erreurs.js';

export const DELAI_REQUETE = 60_000;
const REDIRECTIONS_MAX = 15;
const DOMAINES_ECOLE = ['myges.fr', 'kordis.fr', 'schooding.fr'];
const NAVIGATEUR = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) esgi-entrainement';

export function delaiDepasse(erreur) {
  return erreur?.name === 'TimeoutError';
}

export function erreurDelai(nomSite) {
  return new ErreurSynchro('delai_depasse', `${nomSite} ne répond pas (délai dépassé).`);
}

function estLocal(hote) {
  return hote === '127.0.0.1' || hote === 'localhost' || hote === '[::1]';
}

export function adresseSecurisee(adresse, methode = 'GET') {
  const url = new URL(adresse);
  if (url.protocol === 'http:' && DOMAINES_ECOLE.some((domaine) => url.hostname === domaine || url.hostname.endsWith(`.${domaine}`))) {
    url.protocol = 'https:';
    if (url.port === '80') url.port = '';
  }
  if (methode !== 'GET' && url.protocol !== 'https:' && !estLocal(url.hostname)) {
    throw new ErreurSynchro('reponse_inattendue', `Envoi refusé vers ${url.hostname} : la connexion n’est pas protégée (https).`);
  }
  return url.href;
}

export function creerSession({ nomSite = 'MyGES', delai: delaiParDefaut = DELAI_REQUETE } = {}) {
  const cookies = new Map();

  function cookiesDe(adresse) {
    const hote = new URL(adresse).hostname;
    return [...(cookies.get(hote) ?? new Map()).entries()].map(([nom, valeur]) => `${nom}=${valeur}`).join('; ');
  }

  function garderCookies(adresse, reponse) {
    const hote = new URL(adresse).hostname;
    if (!cookies.has(hote)) cookies.set(hote, new Map());
    for (const ligne of reponse.headers.getSetCookie()) {
      const paire = ligne.split(';')[0];
      const egal = paire.indexOf('=');
      if (egal > 0) cookies.get(hote).set(paire.slice(0, egal).trim(), paire.slice(egal + 1).trim());
    }
  }

  async function obtenir(adresse, { method = 'GET', headers = {}, body, signal, arreterSur, delai = delaiParDefaut } = {}) {
    const limite = AbortSignal.timeout(delai);
    const signalRequete = signal ? AbortSignal.any([signal, limite]) : limite;
    let actuelle = adresseSecurisee(adresse, method);
    let requete = { method, headers, body };
    for (let etape = 0; etape < REDIRECTIONS_MAX; etape += 1) {
      let reponse;
      try {
        reponse = await fetch(actuelle, {
          method: requete.method,
          body: requete.body,
          redirect: 'manual',
          signal: signalRequete,
          headers: { ...requete.headers, Cookie: cookiesDe(actuelle), 'User-Agent': NAVIGATEUR },
        });
      } catch (erreur) {
        if (signal?.aborted) throw erreur;
        if (delaiDepasse(erreur)) throw erreurDelai(nomSite);
        throw new ErreurSynchro('injoignable', `${nomSite} ne répond pas.`);
      }
      garderCookies(actuelle, reponse);
      const destination = reponse.headers.get('location');
      if (reponse.status < 300 || reponse.status >= 400 || !destination) return { reponse, adresse: actuelle };
      await reponse.body?.cancel();
      actuelle = adresseSecurisee(new URL(destination, actuelle).href);
      if (arreterSur?.(actuelle)) return { reponse, adresse: actuelle, arrete: true };
      requete = { method: 'GET', headers: {} };
    }
    throw new ErreurSynchro('reponse_inattendue', `${nomSite} redirige sans fin.`);
  }

  return { obtenir, nomSite };
}
