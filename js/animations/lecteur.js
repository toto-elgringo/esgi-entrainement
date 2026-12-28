import { echapper } from '../outils.js';
import { attendre, bouton, commandes, html, info, vider } from './outils.js';

export function enrichir(texte) {
  return echapper(texte).replace(/`([^`]+)`|\*\*([^*]+)\*\*/g, (_, code, gras) => (code !== undefined ? `<code>${code}</code>` : `<strong>${gras}</strong>`));
}

const MOTS_CLES = {
  c: new Set(['int', 'void', 'return', 'if', 'else', 'while', 'for', 'typedef', 'struct', 'sizeof', 'char', 'NULL', 'const', 'unsigned']),
  rust: new Set(['fn', 'let', 'mut', 'if', 'else', 'for', 'in', 'while', 'loop', 'match', 'return', 'struct', 'enum', 'impl', 'pub', 'use', 'move', 'ref', 'self', 'Self', 'where', 'as', 'true', 'false']),
  python: new Set(['def', 'return', 'if', 'else', 'elif', 'for', 'in', 'while', 'class', 'import', 'from', 'None', 'True', 'False', 'is', 'not', 'and', 'or', 'lambda', 'del', 'pass']),
};

function jeton(classe, texte) {
  return classe ? `<span class="anim-jeton-${classe}">${echapper(texte)}</span>` : echapper(texte);
}

export function colorerLigne(ligne, langage) {
  const motsCles = MOTS_CLES[langage] ?? new Set();
  let resultat = '';
  let i = 0;
  while (i < ligne.length) {
    const reste = ligne.slice(i);
    let morceau = null;
    let classe = '';
    if ((langage !== 'python' && reste.startsWith('//')) || (langage === 'python' && reste.startsWith('#'))) {
      morceau = reste;
      classe = 'commentaire';
    } else if (langage === 'c' && reste.startsWith('#')) {
      morceau = /^#\w+(\s*<[^>]*>)?/.exec(reste)[0];
      classe = 'mot';
    } else if (reste[0] === '"' || (langage === 'python' && reste[0] === "'")) {
      morceau = new RegExp(`^${reste[0]}(?:[^${reste[0]}\\\\]|\\\\.)*${reste[0]}?`).exec(reste)[0];
      classe = 'chaine';
    } else if (reste[0] === "'") {
      const caractere = /^'(?:[^'\\]|\\.)'/.exec(reste);
      const duree = /^'[A-Za-z_]\w*/.exec(reste);
      morceau = caractere?.[0] ?? duree?.[0] ?? "'";
      classe = caractere ? 'chaine' : duree ? 'type' : '';
    } else if (/^\d/.test(reste)) {
      morceau = /^\d[\d_]*(?:\.\d+)?(?:u8|u16|u32|u64|usize|i32|i64|f64)?/.exec(reste)[0];
      classe = 'nombre';
    } else if (/^[A-Za-z_]/.test(reste)) {
      const mot = /^[A-Za-z_]\w*/.exec(reste)[0];
      const macro = langage === 'rust' && reste[mot.length] === '!';
      morceau = macro ? `${mot}!` : mot;
      const apres = reste.slice(morceau.length).trimStart();
      if (motsCles.has(mot)) classe = 'mot';
      else if (macro || apres.startsWith('(')) classe = 'fonction';
      else if (/^[A-Z]/.test(mot)) classe = 'type';
    } else {
      morceau = /^[^\w"'#/]+|^./.exec(reste)[0];
    }
    resultat += jeton(classe, morceau);
    i += morceau.length;
  }
  return resultat;
}

export function creerLecteur(zone, { disposition = 'cote', dessiner, preparer, delai = 1400 }) {
  const barre = commandes(zone);
  const grille = html('div', { classe: `anim-pas anim-pas-${disposition}` }, zone);
  const blocCode = html('pre', { classe: 'anim-code anim-pas-code' });
  const scene = html('div', { classe: 'anim-pas-scene' });
  if (disposition === 'dessus') grille.append(scene, blocCode);
  else grille.append(blocCode, scene);
  const texte = info(zone);
  texte.classList.add('anim-pas-texte');
  texte.setAttribute('aria-live', 'polite');
  const erreur = html('pre', { classe: 'anim-erreur-compil' }, zone);
  const blocSortie = html('div', { classe: 'anim-console' }, zone);
  html('span', { classe: 'anim-console-titre', texte: 'Sortie' }, blocSortie);
  const sortie = html('pre', {}, blocSortie);
  const pilotes = commandes(zone);
  pilotes.classList.add('anim-pas-pilotes');
  const precedent = bouton(pilotes, '◀ Étape', () => { arreter(); aller(index - 1); });
  const suivant = bouton(pilotes, 'Étape ▶', () => { arreter(); aller(index + 1); }, { principal: true });
  const lecture = bouton(pilotes, '▶ Lecture auto', () => basculer());
  bouton(pilotes, '↺ Recommencer', () => { arreter(); aller(0); });
  const compteur = html('span', { classe: 'anim-pas-compteur' }, pilotes);

  let programme = null;
  let index = 0;
  let lectureEnCours = null;
  let lignesCode = [];
  let attente = delai;

  function charger(nouveau) {
    arreter();
    programme = nouveau;
    vider(blocCode);
    lignesCode = nouveau.code.map((ligne, i) => html('span', {
      classe: 'anim-code-ligne',
      'data-numero': i + 1,
      html: colorerLigne(ligne, nouveau.langage) || ' ',
    }, blocCode));
    blocSortie.hidden = !nouveau.etapes.some((etape) => etape.sortie);
    preparer?.(nouveau);
    aller(0);
  }

  function aller(nouvelIndex) {
    const { etapes } = programme;
    index = Math.max(0, Math.min(etapes.length - 1, nouvelIndex));
    const etape = etapes[index];
    lignesCode.forEach((element, i) => element.classList.toggle('actif', i === etape.ligne - 1));
    texte.innerHTML = enrichir(etape.texte ?? '');
    erreur.hidden = !etape.erreur;
    erreur.textContent = etape.erreur ?? '';
    sortie.textContent = etape.sortie ?? '';
    precedent.disabled = index === 0;
    suivant.disabled = index === etapes.length - 1;
    compteur.textContent = `Étape ${index + 1} / ${etapes.length}`;
    dessiner(etape, programme, index);
  }

  function arreter() {
    lectureEnCours = null;
    lecture.textContent = '▶ Lecture auto';
  }

  async function basculer() {
    if (lectureEnCours) {
      arreter();
      return;
    }
    const jetonLecture = {};
    lectureEnCours = jetonLecture;
    lecture.textContent = '⏸ Pause';
    if (index >= programme.etapes.length - 1) aller(0);
    try {
      while (lectureEnCours === jetonLecture && index < programme.etapes.length - 1) {
        await attendre(zone, attente);
        if (lectureEnCours !== jetonLecture) return;
        aller(index + 1);
      }
    } catch {
      return;
    }
    if (lectureEnCours === jetonLecture) arreter();
  }

  return {
    barre,
    scene,
    charger,
    lire() {
      if (!lectureEnCours) basculer();
    },
    annoncer(message) {
      texte.innerHTML = enrichir(message);
    },
    regler(millisecondes) {
      attente = millisecondes;
    },
  };
}
