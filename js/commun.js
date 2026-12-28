export const TAILLE_MAX_TEXTE = 20_000;

const FORMAT_ID = /^[a-z0-9][a-z0-9-]*$/;
const MENTION_COUPEE = '… (sortie coupée)';

export function estObjet(valeur) {
  return typeof valeur === 'object' && valeur !== null && !Array.isArray(valeur);
}

export function texteRempli(valeur) {
  return typeof valeur === 'string' && valeur.trim() !== '';
}

export function idValide(id) {
  return typeof id === 'string' && FORMAT_ID.test(id);
}

export function melanger(liste, hasard = Math.random) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i -= 1) {
    const j = Math.floor(hasard() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

export function couperTexte(texte, limite = TAILLE_MAX_TEXTE) {
  return typeof texte === 'string' && texte.length > limite ? `${texte.slice(0, limite)}\n${MENTION_COUPEE}` : texte;
}
