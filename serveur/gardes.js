import { ErreurHttp } from './commun/erreurs.js';

const SITES_ETRANGERS = ['cross-site', 'same-site'];

function hotesLocaux(requete) {
  const port = requete.socket.localPort;
  return [`localhost:${port}`, `127.0.0.1:${port}`];
}

export function hotePermis(requete, adresses) {
  return [...hotesLocaux(requete), ...adresses].includes(requete.headers.host);
}

function originesPermises(requete, { adresses, chemin }) {
  const protocoles = chemin ? ['https'] : ['http', 'https'];
  return [
    ...hotesLocaux(requete).flatMap((hote) => [`http://${hote}`, `https://${hote}`]),
    ...adresses.flatMap((hote) => protocoles.map((protocole) => `${protocole}://${hote}`)),
  ];
}

function origineAcceptee(requete, reglages) {
  if (SITES_ETRANGERS.includes(requete.headers['sec-fetch-site'])) return false;
  const origine = requete.headers.origin;
  return origine === undefined || originesPermises(requete, reglages).includes(origine);
}

function nomCookie(requete) {
  return `esgi_jeton_${requete.socket.localPort}`;
}

function lireCookie(requete, nom) {
  for (const morceau of (requete.headers.cookie ?? '').split(';')) {
    const [cle, ...valeur] = morceau.trim().split('=');
    if (cle === nom) return valeur.join('=');
  }
  return null;
}

export function creerGardes(jeton, { adresses = [], chemin = null } = {}) {
  function lecture(requete) {
    if (!origineAcceptee(requete, { adresses, chemin })) throw new ErreurHttp(403, 'Requête refusée');
  }

  function ecriture(requete) {
    lecture(requete);
    if (!(requete.headers['content-type'] ?? '').toLowerCase().startsWith('application/json')) {
      throw new ErreurHttp(415, 'Le corps de la requête doit être du JSON');
    }
    if (lireCookie(requete, nomCookie(requete)) !== jeton) throw new ErreurHttp(403, 'Session expirée : recharge la page.');
  }

  const cookie = (requete) => `${nomCookie(requete)}=${jeton}; HttpOnly; SameSite=Strict; Path=${chemin ?? '/'}${chemin ? '; Secure' : ''}`;

  return { lecture, ecriture, aucune: () => {}, cookie };
}
