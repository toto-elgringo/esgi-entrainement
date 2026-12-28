const HOTES_LOCAUX = ['localhost', '127.0.0.1'];

export function messageServeurArrete(hote = globalThis.location?.hostname ?? 'localhost') {
  return HOTES_LOCAUX.includes(hote)
    ? 'Le serveur local ne répond pas : relance « npm start » dans le dossier du projet.'
    : 'Le site ne répond pas : vérifie ta connexion, puis réessaie.';
}

export const SERVEUR_ARRETE = messageServeurArrete();

export class ErreurApi extends Error {
  constructor(message, statut = null) {
    super(message);
    this.statut = statut;
  }
}

export async function demander(chemin, options) {
  try {
    return await fetch(chemin, options);
  } catch {
    throw new ErreurApi(SERVEUR_ARRETE);
  }
}

export async function appelerApi(chemin, { methode = 'GET', corps } = {}) {
  const envoi = methode === 'POST';
  const reponse = await demander(chemin, {
    method: methode,
    cache: 'no-store',
    headers: envoi ? { 'Content-Type': 'application/json' } : undefined,
    body: envoi ? JSON.stringify(corps ?? {}) : undefined,
  });
  const donnees = await reponse.json().catch(() => ({}));
  if (!reponse.ok) throw new ErreurApi(donnees.erreur ?? `Erreur ${reponse.status}`, reponse.status);
  return donnees;
}

export async function requeteProgression(methode, corps, { keepalive = false, depuis } = {}) {
  const reponse = await fetch(depuis ? `api/progression?depuis=${encodeURIComponent(depuis)}` : 'api/progression', {
    method: methode,
    cache: 'no-store',
    keepalive,
    headers: corps === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: corps === undefined ? undefined : JSON.stringify(corps),
  });
  const donnees = await reponse.json().catch(() => null);
  return { statut: reponse.status, donnees };
}
