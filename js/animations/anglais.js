import { melanger } from '../commun.js';
import { attendre, boucle, bouton, choix, commandes, creerSvg, curseur, echelle, html, identifiantUnique, info, marquerActif, nombre, svg } from './outils.js';

export const EPOQUES = [
  { cle: 'passe', nom: 'Passé' },
  { cle: 'lien', nom: 'Passé → maintenant' },
  { cle: 'present', nom: 'Présent' },
  { cle: 'futur', nom: 'Futur' },
];

export const TEMPS = [
  {
    cle: 'past-simple',
    nom: 'Past simple',
    epoque: 'passe',
    forme: 'I worked, I went',
    quand: 'action finie, souvent datée ; les étapes d’un récit, dans l’ordre',
    exemple: 'She [phoned] ten minutes ago.',
    indices: ['ago', 'yesterday', 'last week', 'in 2020'],
    dessin: [
      { type: 'repere', t: -0.5, texte: 'ten minutes ago' },
      { type: 'point', t: -0.5, texte: 'finished' },
    ],
  },
  {
    cle: 'past-continuous',
    nom: 'Past continuous',
    epoque: 'passe',
    forme: 'was / were + -ing',
    quand: 'action en cours à un moment du passé, souvent coupée par un événement',
    exemple: 'I [was driving] when you called.',
    indices: ['when', 'while', 'at 8 pm yesterday'],
    dessin: [
      { type: 'duree', de: -0.85, a: -0.2, texte: 'I was driving', vague: true },
      { type: 'point', t: -0.45, texte: 'you called', bas: true },
    ],
  },
  {
    cle: 'past-perfect',
    nom: 'Past perfect',
    epoque: 'passe',
    forme: 'had + participe passé',
    quand: 'action plus ancienne qu’une autre action passée',
    exemple: 'When we arrived, the train [had] already [left].',
    indices: ['already', 'by the time', 'before'],
    dessin: [
      { type: 'point', t: -0.3, texte: '2. we arrived', bas: true },
      { type: 'point', t: -0.75, texte: '1. the train left', bas: true },
      { type: 'lien', de: -0.3, a: -0.75, texte: 'even earlier' },
    ],
  },
  {
    cle: 'past-perfect-continuous',
    nom: 'Past perfect continuous',
    epoque: 'passe',
    forme: 'had been + -ing',
    quand: 'action qui durait avant un moment du passé',
    exemple: 'They [had been waiting] for an hour when the bus came.',
    indices: ['for + durée', 'when', 'by the time'],
    dessin: [
      { type: 'duree', de: -0.88, a: -0.35, texte: 'waiting for an hour', vague: true },
      { type: 'repere', t: -0.35, texte: 'the bus came' },
    ],
  },
  {
    cle: 'present-perfect',
    nom: 'Present perfect',
    epoque: 'lien',
    forme: 'have / has + participe passé',
    quand: 'événement récent sans date, expérience, ou état qui dure jusqu’à maintenant',
    exemple: 'I[’ve] just [sent] it.',
    aussi: 'How long [have] you [known] her?',
    indices: ['just', 'already', 'yet', 'ever', 'never', 'so far', 'for / since'],
    dessin: [
      { type: 'point', t: -0.45, texte: 'no date', bas: true },
      { type: 'lien', de: -0.45, a: 0, texte: 'still matters now' },
    ],
  },
  {
    cle: 'present-perfect-continuous',
    nom: 'Present perfect continuous',
    epoque: 'lien',
    forme: 'have / has been + -ing',
    quand: 'action commencée dans le passé et toujours en cours',
    exemple: 'We[’ve been working] here since 2021.',
    indices: ['for + durée', 'since + point de départ', 'how long'],
    dessin: [
      { type: 'repere', t: -0.7, texte: 'since 2021' },
      { type: 'duree', de: -0.7, a: 0, texte: 'still going on', vague: true },
    ],
  },
  {
    cle: 'present-simple',
    nom: 'Present simple',
    epoque: 'present',
    forme: 'I work, she works',
    quand: 'habitude, vérité, horaire ; et le futur après when, as soon as, once, until',
    exemple: 'The shop [opens] at 9 every day.',
    aussi: 'Text me as soon as you [land].',
    indices: ['every day', 'usually', 'always', 'as soon as + futur'],
    dessin: [{ type: 'repetition', de: -0.85, a: 0.85, texte: 'every day', etiquette: -0.55 }],
  },
  {
    cle: 'present-continuous',
    nom: 'Present continuous',
    epoque: 'present',
    forme: 'am / is / are + -ing',
    quand: 'action en cours maintenant ; aussi un rendez-vous déjà organisé',
    exemple: 'What [are] you [working] on?',
    aussi: 'I[’m meeting] the client at 3.',
    indices: ['now', 'right now', 'at the moment', 'Listen!'],
    dessin: [{ type: 'duree', de: -0.2, a: 0.2, texte: 'in progress', vague: true }],
  },
  {
    cle: 'will',
    nom: 'will',
    epoque: 'futur',
    forme: 'will + verbe',
    quand: 'décision prise sur le moment, prédiction, promesse',
    exemple: 'I[’ll call] you back.',
    indices: ['OK, I’ll…', 'I think', 'probably', 'I promise'],
    dessin: [
      { type: 'lien', de: 0, a: 0.5, texte: 'decided right now' },
      { type: 'point', t: 0.5, texte: 'call back', bas: true },
    ],
  },
  {
    cle: 'going-to',
    nom: 'be going to',
    epoque: 'futur',
    forme: 'am / is / are going to + verbe',
    quand: 'intention, projet déjà décidé ; prédiction avec un signe visible',
    exemple: 'We[’re going to open] a new store.',
    indices: ['plan', 'intention', 'Look at those clouds!'],
    dessin: [
      { type: 'point', t: -0.35, texte: 'already decided', bas: true },
      { type: 'lien', de: -0.35, a: 0.55, texte: 'the plan' },
      { type: 'point', t: 0.55, texte: 'new store', bas: true },
    ],
  },
  {
    cle: 'future-continuous',
    nom: 'Future continuous',
    epoque: 'futur',
    forme: 'will be + -ing',
    quand: 'action en cours à un moment précis du futur',
    exemple: 'This time tomorrow, I[’ll be sitting] on the plane.',
    indices: ['this time tomorrow', 'this time next week'],
    dessin: [
      { type: 'duree', de: 0.3, a: 0.82, texte: 'sitting on the plane', vague: true },
      { type: 'repere', t: 0.55, texte: 'this time tomorrow' },
    ],
  },
  {
    cle: 'future-perfect',
    nom: 'Future perfect',
    epoque: 'futur',
    forme: 'will have + participe passé',
    quand: 'action terminée avant un moment du futur',
    exemple: 'By June, we [will have finished] the project.',
    indices: ['by 2030', 'by then', 'by the end of'],
    dessin: [
      { type: 'repere', t: 0.75, texte: 'by June' },
      { type: 'point', t: 0.35, texte: 'finished', bas: true },
      { type: 'lien', de: 0.35, a: 0.75, texte: 'done before' },
    ],
  },
];

export const QUESTIONS_TEMPS = [
  {
    phrase: 'I ___ Mr Lee yesterday at the trade fair.',
    choix: ['met', 'have met', 'had met'],
    reponse: 'met',
    temps: 'past-simple',
    indice: 'yesterday',
    pourquoi: 'une date passée et terminée : prétérit.',
  },
  {
    phrase: 'We ___ for this company since 2021.',
    choix: ['have been working', 'are working', 'work'],
    reponse: 'have been working',
    temps: 'present-perfect-continuous',
    indice: 'since 2021',
    pourquoi: 'le « depuis » d’une action qui dure encore : present perfect, jamais le présent.',
  },
  {
    phrase: 'I will call you as soon as I ___ at the hotel.',
    choix: ['arrive', 'will arrive', 'arrived'],
    reponse: 'arrive',
    temps: 'present-simple',
    indice: 'as soon as',
    pourquoi: 'pas de will après as soon as : on met le présent simple.',
  },
  {
    phrase: 'When we reached the platform, the train ___.',
    choix: ['had already left', 'has already left', 'already leaves'],
    reponse: 'had already left',
    temps: 'past-perfect',
    indice: 'When we reached the platform',
    pourquoi: 'le départ du train est plus ancien qu’une autre action passée : past perfect.',
  },
  {
    phrase: 'This time next week, I ___ on a beach in Spain.',
    choix: ['will be lying', 'will have lain', 'lie'],
    reponse: 'will be lying',
    temps: 'future-continuous',
    indice: 'This time next week',
    pourquoi: 'une action en cours à un moment précis du futur : future continuous.',
  },
  {
    phrase: 'By the end of the year, we ___ the new software.',
    choix: ['will have installed', 'will install', 'have installed'],
    reponse: 'will have installed',
    temps: 'future-perfect',
    indice: 'By the end of the year',
    pourquoi: 'une action terminée avant un moment du futur : future perfect.',
  },
  {
    phrase: 'How long ___ Ms Garcia?',
    choix: ['have you known', 'do you know', 'have you been knowing'],
    reponse: 'have you known',
    temps: 'present-perfect',
    indice: 'How long',
    pourquoi: 'une situation qui dure jusqu’à maintenant, et know est un verbe d’état : pas de -ing.',
  },
  {
    phrase: 'Here it is: I ___ the report.',
    choix: ['have just finished', 'just finish', 'had just finished'],
    reponse: 'have just finished',
    temps: 'present-perfect',
    indice: 'Here it is',
    pourquoi: 'un événement récent, sans date, lié à maintenant : present perfect avec just.',
  },
  {
    phrase: 'I ___ a shower when the phone rang.',
    choix: ['was taking', 'have taken', 'take'],
    reponse: 'was taking',
    temps: 'past-continuous',
    indice: 'when the phone rang',
    pourquoi: 'une action en cours dans le passé, coupée par un événement : past continuous.',
  },
  {
    phrase: 'She ___ for two hours when the manager finally arrived.',
    choix: ['had been waiting', 'has been waiting', 'is waiting'],
    reponse: 'had been waiting',
    temps: 'past-perfect-continuous',
    indice: 'for two hours',
    pourquoi: 'une action qui durait avant un moment du passé : past perfect continuous.',
  },
  {
    phrase: 'The phone is ringing. — OK, I ___ it.',
    choix: ['will get', 'got', 'have got'],
    reponse: 'will get',
    temps: 'will',
    indice: 'The phone is ringing.',
    pourquoi: 'une décision prise sur le moment : will.',
  },
  {
    phrase: 'The lease is signed: we ___ a new store in May.',
    choix: ['are going to open', 'opened', 'have opened'],
    reponse: 'are going to open',
    temps: 'going-to',
    indice: 'The lease is signed',
    pourquoi: 'un projet déjà décidé : be going to.',
  },
  {
    phrase: 'Listen! Someone ___ in the meeting room.',
    choix: ['is shouting', 'shouts', 'has shouted'],
    reponse: 'is shouting',
    temps: 'present-continuous',
    indice: 'Listen!',
    pourquoi: 'une action en cours en ce moment : present continuous.',
  },
];

export function decouperExemple(texte) {
  return String(texte)
    .split(/(\[[^\]]*\])/)
    .filter(Boolean)
    .map((morceau) => (morceau.startsWith('[') && morceau.endsWith(']')
      ? { texte: morceau.slice(1, -1), verbe: true }
      : { texte: morceau, verbe: false }));
}

export function decouperPhrase(phrase, indice = '') {
  const morceaux = [];
  let indiceTrouve = false;
  String(phrase).split('___').forEach((partie, rang) => {
    if (rang > 0) morceaux.push({ type: 'trou', texte: '' });
    const position = indice && !indiceTrouve ? partie.indexOf(indice) : -1;
    if (position === -1) {
      if (partie) morceaux.push({ type: 'texte', texte: partie });
      return;
    }
    indiceTrouve = true;
    if (position > 0) morceaux.push({ type: 'texte', texte: partie.slice(0, position) });
    morceaux.push({ type: 'indice', texte: indice });
    const fin = partie.slice(position + indice.length);
    if (fin) morceaux.push({ type: 'texte', texte: fin });
  });
  return morceaux;
}

export function cheminVague(debut, fin, y, amplitude = 5, periode = 18) {
  const points = [];
  for (let x = debut; x < fin; x += 3) points.push(`${x.toFixed(1)},${(y + amplitude * Math.sin(((x - debut) / periode) * 2 * Math.PI)).toFixed(1)}`);
  points.push(`${fin.toFixed(1)},${(y + amplitude * Math.sin(((fin - debut) / periode) * 2 * Math.PI)).toFixed(1)}`);
  return `M${points.join(' L')}`;
}

export function messageScore(bonnes, total) {
  const taux = total ? bonnes / total : 0;
  if (taux === 1) return 'Parfait, aucune erreur !';
  if (taux >= 0.75) return 'Très bien, encore un petit effort.';
  if (taux >= 0.5) return 'Pas mal : relis les mots-repères et recommence.';
  return 'À retravailler : explore la frise puis rejoue.';
}

const FRISE = { largeur: 640, hauteur: 200, axe: 120 };
const versXFrise = echelle([-1, 1], [40, 600]);

function ecrireExemple(parent, texte) {
  for (const { texte: morceau, verbe } of decouperExemple(texte)) {
    html(verbe ? 'strong' : 'span', { classe: verbe ? 'frise-verbe' : '', texte: morceau }, parent);
  }
}

function dessinerFrise(dessin, temps, identifiant) {
  dessin.replaceChildren();
  const { axe } = FRISE;
  const defs = svg('defs', {}, dessin);
  for (const [suffixe, classe] of [['axe', 'frise-pointe-axe'], ['lien', 'frise-pointe']]) {
    const marqueur = svg('marker', { id: `${identifiant}-${suffixe}`, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    svg('path', { d: 'M0,0 L10,5 L0,10 z', classe }, marqueur);
  }
  svg('line', { x1: 16, x2: 628, y1: axe, y2: axe, classe: 'frise-axe', 'marker-end': `url(#${identifiant}-axe)` }, dessin);
  const maintenant = versXFrise(0);
  svg('line', { x1: maintenant, x2: maintenant, y1: 34, y2: 150, classe: 'frise-maintenant-ligne' }, dessin);
  svg('text', { x: maintenant, y: 26, 'text-anchor': 'middle', classe: 'frise-maintenant-texte', texte: 'NOW' }, dessin);
  svg('text', { x: versXFrise(-0.5), y: 194, 'text-anchor': 'middle', classe: 'frise-epoque', texte: 'PASSÉ' }, dessin);
  svg('text', { x: versXFrise(0.5), y: 194, 'text-anchor': 'middle', classe: 'frise-epoque', texte: 'FUTUR' }, dessin);
  svg('circle', { cx: maintenant, cy: axe, r: 9, classe: 'frise-pouls' }, dessin);
  svg('circle', { cx: maintenant, cy: axe, r: 3.5, classe: 'frise-maintenant' }, dessin);
  if (!temps) return;

  const etiquette = (x, y, texte, delai) => svg('text', { x, y, 'text-anchor': 'middle', classe: 'frise-etiquette frise-pop', style: delai, texte }, dessin);
  let rang = 0;
  const prochainDelai = () => {
    const delai = `animation-delay: ${(0.1 + rang * 0.35).toFixed(2)}s`;
    rang += 1;
    return delai;
  };
  for (const element of temps.dessin) {
    if (element.type === 'point') {
      const delai = prochainDelai();
      const x = versXFrise(element.t);
      svg('circle', { cx: x, cy: axe, r: 7, classe: 'frise-point frise-pop', style: delai }, dessin);
      etiquette(x, element.bas ? axe + 28 : axe - 16, element.texte, delai);
    } else if (element.type === 'duree') {
      const delai = prochainDelai();
      const debut = versXFrise(element.de);
      const fin = versXFrise(element.a);
      const d = element.vague ? cheminVague(debut, fin, axe) : `M${debut},${axe} L${fin},${axe}`;
      svg('path', { d, pathLength: 1, classe: 'frise-duree frise-trace', style: delai }, dessin);
      etiquette(versXFrise(element.etiquette ?? (element.de + element.a) / 2), axe - 16, element.texte, delai);
    } else if (element.type === 'repetition') {
      const debut = versXFrise(element.de);
      const fin = versXFrise(element.a);
      const nombrePoints = Math.max(2, Math.round((fin - debut) / 44));
      for (let i = 0; i <= nombrePoints; i += 1) {
        const delai = `animation-delay: ${(0.05 + i * 0.07).toFixed(2)}s`;
        svg('circle', { cx: debut + ((fin - debut) * i) / nombrePoints, cy: axe, r: 4.5, classe: 'frise-point frise-pop', style: delai }, dessin);
      }
      etiquette(versXFrise(element.etiquette ?? 0), axe - 16, element.texte, prochainDelai());
    } else if (element.type === 'lien') {
      const delai = prochainDelai();
      const debut = versXFrise(element.de);
      const fin = versXFrise(element.a);
      const milieu = (debut + fin) / 2;
      svg('path', { d: `M${debut},${axe - 10} Q${milieu},${axe - 80} ${fin},${axe - 10}`, pathLength: 1, classe: 'frise-lien frise-trace', style: delai, 'marker-end': `url(#${identifiant}-lien)` }, dessin);
      etiquette(milieu, axe - 53, element.texte, delai);
    } else if (element.type === 'repere') {
      const delai = prochainDelai();
      const x = versXFrise(element.t);
      svg('line', { x1: x, x2: x, y1: 92, y2: 150, classe: 'frise-repere frise-pop', style: delai }, dessin);
      svg('text', { x, y: 166, 'text-anchor': 'middle', classe: 'frise-repere-texte frise-pop', style: delai, texte: element.texte }, dessin);
    }
  }
}

function remplirFiche(fiche, temps) {
  fiche.replaceChildren();
  const titre = html('p', { classe: 'frise-fiche-titre' }, fiche);
  html('strong', { texte: temps.nom }, titre);
  html('code', { texte: temps.forme }, titre);
  html('p', { classe: 'frise-fiche-quand', texte: `Quand : ${temps.quand}.` }, fiche);
  const exemple = html('p', { classe: 'frise-fiche-exemple' }, fiche);
  ecrireExemple(exemple, temps.exemple);
  if (temps.aussi) {
    const aussi = html('p', { classe: 'frise-fiche-exemple' }, fiche);
    ecrireExemple(aussi, temps.aussi);
  }
  const indices = html('div', { classe: 'frise-indices' }, fiche);
  html('span', { classe: 'frise-indices-titre', texte: 'Mots-repères' }, indices);
  for (const indice of temps.indices) html('span', { classe: 'frise-indice', texte: indice }, indices);
}

function creerFriseDesTemps(zone, options) {
  const identifiant = identifiantUnique('frise');
  const parPartie = Math.min(Math.max(Number(options.questions) || 8, 3), QUESTIONS_TEMPS.length);
  let selection = TEMPS.find(({ cle }) => cle === options.temps) ?? TEMPS.find(({ cle }) => cle === 'present-perfect');

  const barre = commandes(zone);
  choix(barre, {
    options: [{ valeur: 'explorer', texte: 'Explorer la frise' }, { valeur: 'jeu', texte: 'Jeu : quel temps ?' }],
    valeur: 'explorer',
    auChangement: (mode) => (mode === 'jeu' ? lancerJeu() : explorer()),
  });

  const selecteur = html('div', { classe: 'frise-selecteur' }, zone);
  const boutonsTemps = new Map();
  for (const epoque of EPOQUES) {
    const groupe = html('div', { classe: 'frise-groupe' }, selecteur);
    html('span', { classe: 'frise-groupe-nom', texte: epoque.nom }, groupe);
    const puces = html('div', { classe: 'anim-choix' }, groupe);
    for (const temps of TEMPS.filter((element) => element.epoque === epoque.cle)) {
      const element = html('button', { type: 'button', classe: 'anim-puce', texte: temps.nom }, puces);
      element.addEventListener('click', () => choisirTemps(temps));
      boutonsTemps.set(temps.cle, element);
    }
  }

  const jeu = html('div', { classe: 'frise-jeu', hidden: true }, zone);
  const dessin = creerSvg(zone, FRISE.largeur, FRISE.hauteur, 'frise-svg');
  const fiche = html('div', { classe: 'frise-fiche' }, zone);

  function choisirTemps(temps) {
    selection = temps;
    for (const [cle, element] of boutonsTemps) marquerActif(element, cle === temps.cle);
    dessinerFrise(dessin, temps, identifiant);
    remplirFiche(fiche, temps);
  }

  function explorer() {
    selecteur.hidden = false;
    jeu.hidden = true;
    choisirTemps(selection);
  }

  function lancerJeu() {
    selecteur.hidden = true;
    jeu.hidden = false;
    const questions = melanger(QUESTIONS_TEMPS).slice(0, parPartie);
    let rang = 0;
    let bonnes = 0;

    function poser() {
      jeu.replaceChildren();
      const question = questions[rang];
      html('p', { classe: 'frise-jeu-score', texte: `Phrase ${rang + 1} / ${questions.length} · ${bonnes} bonne${bonnes > 1 ? 's' : ''} réponse${bonnes > 1 ? 's' : ''}` }, jeu);
      const phrase = html('p', { classe: 'frise-jeu-phrase' }, jeu);
      const morceaux = decouperPhrase(question.phrase, question.indice).map((morceau) => {
        const element = html('span', { classe: morceau.type === 'trou' ? 'frise-trou' : '', texte: morceau.type === 'trou' ? '…' : morceau.texte }, phrase);
        return { ...morceau, element };
      });
      const trou = morceaux.find(({ type }) => type === 'trou').element;
      const reponses = html('div', { classe: 'anim-commandes frise-reponses' }, jeu);
      const retour = html('p', { classe: 'anim-info' }, jeu);
      dessinerFrise(dessin, null, identifiant);
      fiche.replaceChildren();
      const boutons = melanger(question.choix).map((proposition) => bouton(reponses, proposition, () => repondre(proposition)));

      function repondre(proposition) {
        const juste = proposition === question.reponse;
        if (juste) bonnes += 1;
        for (const element of boutons) {
          element.disabled = true;
          element.classList.toggle('frise-bonne', element.textContent === question.reponse);
          element.classList.toggle('frise-fausse', !juste && element.textContent === proposition);
        }
        trou.textContent = question.reponse;
        trou.classList.add(juste ? 'bon' : 'mauvais');
        for (const { type, element } of morceaux) if (type === 'indice') element.classList.add('frise-indice-trouve');
        const temps = TEMPS.find(({ cle }) => cle === question.temps);
        retour.innerHTML = `${juste ? '<strong>Bien vu !</strong>' : `<strong>Raté :</strong> c’était « ${question.reponse} ».`} Indice « ${question.indice} » : ${question.pourquoi}`;
        dessinerFrise(dessin, temps, identifiant);
        remplirFiche(fiche, temps);
        const suite = rang + 1 < questions.length;
        bouton(reponses, suite ? 'Phrase suivante →' : 'Voir le score', () => {
          rang += 1;
          if (suite) poser();
          else terminer();
        }, { principal: true });
      }
    }

    function terminer() {
      jeu.replaceChildren();
      const bilan = html('div', { classe: 'frise-bilan anim-apparait' }, jeu);
      html('strong', { classe: 'frise-bilan-score', texte: `${bonnes} / ${questions.length}` }, bilan);
      html('span', { texte: messageScore(bonnes, questions.length) }, bilan);
      bouton(commandes(jeu), 'Rejouer', lancerJeu, { principal: true });
      dessinerFrise(dessin, null, identifiant);
      fiche.replaceChildren();
    }

    poser();
  }

  explorer();
}

export const MOTS_PAR_DEFAUT = 'invoice = facture ; deadline = date limite ; delay = retard ; to attend = assister à ; library = bibliothèque';

export function lireMots(texte = '') {
  return String(texte)
    .split(';')
    .map((paire) => paire.split('='))
    .filter((morceaux) => morceaux.length >= 2)
    .map(([anglais, ...reste]) => ({ anglais: anglais.trim(), francais: reste.join('=').trim() }))
    .filter(({ anglais, francais }) => anglais && francais);
}

export function nouveauPaquet(cartes, tirage = Math.random) {
  return { file: melanger(cartes, tirage), sues: [], ratees: [] };
}

export function repondreCarte(paquet, savait) {
  const [carte, ...reste] = paquet.file;
  if (carte === undefined) return paquet;
  if (savait) return { ...paquet, file: reste, sues: [...paquet.sues, carte] };
  return {
    ...paquet,
    file: [...reste, carte],
    ratees: paquet.ratees.includes(carte) ? paquet.ratees : [...paquet.ratees, carte],
  };
}

export function bilanPaquet(paquet) {
  return {
    premierCoup: paquet.sues.filter((carte) => !paquet.ratees.includes(carte)).length,
    ratees: paquet.ratees.length,
    restantes: paquet.file.length,
    termine: paquet.file.length === 0,
  };
}

function creerCartesVocabulaire(zone, options) {
  const lus = lireMots(options.mots);
  const mots = lus.length ? lus : lireMots(MOTS_PAR_DEFAUT);
  let sens = options.sens === 'fr' ? 'fr' : 'en';
  let paquet = nouveauPaquet(mots.map((_, rang) => rang));
  let tailleSerie = mots.length;
  let retournee = false;

  const barre = commandes(zone);
  choix(barre, {
    options: [{ valeur: 'en', texte: 'Anglais → français' }, { valeur: 'fr', texte: 'Français → anglais' }],
    valeur: sens,
    auChangement: (valeur) => {
      sens = valeur;
      demarrer(mots.map((_, rang) => rang));
    },
  });
  bouton(barre, 'Tout mélanger', () => demarrer(mots.map((_, rang) => rang)));

  const progres = html('div', { classe: 'vocab-progres', 'aria-hidden': 'true' }, zone);
  const pastilles = mots.map(() => html('span', { classe: 'vocab-pastille' }, progres));
  const scene = html('div', { classe: 'vocab-scene' }, zone);
  const carte = html('button', { type: 'button', classe: 'vocab-carte' }, scene);
  const interieur = html('span', { classe: 'vocab-interieur' }, carte);
  const recto = html('span', { classe: 'vocab-face vocab-recto' }, interieur);
  const langueRecto = html('span', { classe: 'vocab-langue' }, recto);
  const motRecto = html('span', { classe: 'vocab-mot' }, recto);
  html('span', { classe: 'vocab-aide', texte: 'Clique pour retourner' }, recto);
  const verso = html('span', { classe: 'vocab-face vocab-verso' }, interieur);
  const langueVerso = html('span', { classe: 'vocab-langue' }, verso);
  const motVerso = html('span', { classe: 'vocab-mot' }, verso);
  const fin = html('div', { classe: 'vocab-fin', hidden: true }, scene);

  const reponses = html('div', { classe: 'anim-commandes vocab-reponses' }, zone);
  const boutonRevoir = bouton(reponses, '↺ À revoir', () => repondre(false));
  const boutonSavais = bouton(reponses, '✓ Je savais', () => repondre(true), { principal: true });
  const etat = info(zone);

  carte.addEventListener('click', () => {
    if (paquet.file.length) retourner(!retournee);
  });

  function retourner(valeur) {
    retournee = valeur;
    carte.classList.toggle('retournee', valeur);
    boutonRevoir.disabled = !valeur;
    boutonSavais.disabled = !valeur;
  }

  function afficherCarte() {
    const mot = mots[paquet.file[0]];
    const [face, dos] = sens === 'en' ? [mot.anglais, mot.francais] : [mot.francais, mot.anglais];
    langueRecto.textContent = sens === 'en' ? 'EN' : 'FR';
    langueVerso.textContent = sens === 'en' ? 'FR' : 'EN';
    motRecto.textContent = face;
    motVerso.textContent = dos;
    carte.setAttribute('aria-label', `${face} : clique pour voir la traduction`);
  }

  function colorerPastilles() {
    pastilles.forEach((pastille, rang) => {
      pastille.className = 'vocab-pastille';
      if (paquet.sues.includes(rang)) pastille.classList.add(paquet.ratees.includes(rang) ? 'revue' : 'sue');
      else if (paquet.ratees.includes(rang)) pastille.classList.add('ratee');
      if (paquet.file[0] === rang) pastille.classList.add('courante');
    });
  }

  function mettreAJour() {
    colorerPastilles();
    const bilan = bilanPaquet(paquet);
    if (bilan.termine) {
      terminer(bilan);
      return;
    }
    carte.hidden = false;
    fin.hidden = true;
    reponses.hidden = false;
    afficherCarte();
    etat.innerHTML = `Encore <strong>${bilan.restantes}</strong> carte${bilan.restantes > 1 ? 's' : ''} · su${bilan.premierCoup > 1 ? 's' : ''} du premier coup : <strong>${bilan.premierCoup}</strong> · à revoir : <strong>${bilan.ratees}</strong>`;
  }

  function terminer(bilan) {
    carte.hidden = true;
    reponses.hidden = true;
    fin.hidden = false;
    fin.replaceChildren();
    fin.classList.remove('anim-apparait');
    void fin.offsetWidth;
    fin.classList.add('anim-apparait');
    html('strong', { classe: 'vocab-fin-score', texte: `${bilan.premierCoup} / ${tailleSerie}` }, fin);
    html('span', { texte: bilan.ratees ? 'mots sus du premier coup. Ceux-là méritent une autre série :' : 'mots sus du premier coup. Sans faute !' }, fin);
    if (bilan.ratees) {
      const liste = html('ul', { classe: 'vocab-liste' }, fin);
      for (const rang of paquet.ratees) {
        const element = html('li', {}, liste);
        html('strong', { texte: mots[rang].anglais }, element);
        html('span', { texte: ` = ${mots[rang].francais}` }, element);
      }
    }
    const actions = commandes(fin);
    const ratees = [...paquet.ratees];
    if (ratees.length) bouton(actions, `Revoir les ${ratees.length} mot${ratees.length > 1 ? 's' : ''} ratés`, () => demarrer(ratees), { principal: true });
    bouton(actions, 'Recommencer tout', () => demarrer(mots.map((_, rang) => rang)));
    etat.textContent = '';
  }

  function demarrer(cartes) {
    paquet = nouveauPaquet(cartes);
    tailleSerie = cartes.length;
    carte.classList.add('sans-transition');
    retourner(false);
    void carte.offsetWidth;
    carte.classList.remove('sans-transition');
    mettreAJour();
  }

  function repondre(savait) {
    if (!retournee || !paquet.file.length) return;
    paquet = repondreCarte(paquet, savait);
    boutonRevoir.disabled = true;
    boutonSavais.disabled = true;
    carte.classList.add(savait ? 'part-droite' : 'part-gauche');
    attendre(carte, 260).then(() => {
      carte.classList.add('sans-transition');
      carte.classList.remove('part-droite', 'part-gauche');
      retourner(false);
      mettreAJour();
      void carte.offsetWidth;
      carte.classList.remove('sans-transition');
    }).catch(() => {});
  }

  demarrer(mots.map((_, rang) => rang));
}

export const DUREE_LECTURE = 75 * 60;
export const DUREE_ECOUTE = 45 * 60;

export const PARTIES_LECTURE = [
  { numero: 5, nom: 'Phrases', questions: 30, conseil: 15 * 60, couleur: 'var(--ansi-bleu)' },
  { numero: 6, nom: 'Textes', questions: 16, conseil: 8 * 60, couleur: 'var(--ansi-magenta)' },
  { numero: 7, nom: 'Documents', questions: 54, conseil: 50 * 60, couleur: 'var(--ansi-cyan)' },
];

export function planLecture(rythmes) {
  let debut = 0;
  const parties = PARTIES_LECTURE.map((partie, rang) => {
    const rythme = rythmes[rang];
    const duree = partie.questions * rythme;
    const traitees = Math.max(0, Math.min(partie.questions, Math.floor((DUREE_LECTURE - debut) / rythme)));
    const resultat = { ...partie, rythme, debut, duree, fin: debut + duree, traitees };
    debut += duree;
    return resultat;
  });
  const avantPartie7 = parties[0].duree + parties[1].duree;
  return {
    parties,
    total: debut,
    depasse: debut > DUREE_LECTURE,
    nonTraitees: parties.reduce((somme, partie) => somme + partie.questions - partie.traitees, 0),
    avantPartie7,
    alerte: avantPartie7 > 25 * 60,
    restePartie7: DUREE_LECTURE - avantPartie7,
  };
}

export function positionLecture(plan, seconde) {
  const limite = Math.min(plan.total, DUREE_LECTURE);
  if (seconde >= limite) return { fini: true, partie: null, question: null };
  const partie = plan.parties.find(({ debut, fin }) => seconde >= debut && seconde < fin);
  return { fini: false, partie: partie.numero, question: Math.floor((seconde - partie.debut) / partie.rythme) + 1, total: partie.questions };
}

export function formatHorloge(secondes) {
  const arrondi = Math.max(0, Math.round(secondes));
  return `${String(Math.floor(arrondi / 60)).padStart(2, '0')}:${String(arrondi % 60).padStart(2, '0')}`;
}

function minutes(secondes) {
  return `${nombre(secondes / 60, 1)} min`;
}

function creerChronoToeic(zone, options) {
  const rythmes = [options.partie5 ?? 30, options.partie6 ?? 30, options.partie7 ?? 50];
  const vitesse = 60;
  let instant = 0;
  let plan = planLecture(rythmes);

  const reglages = html('div', { classe: 'anim-commandes chrono-reglages' }, zone);
  const libelles = ['Partie 5 : s / phrase', 'Partie 6 : s / question', 'Partie 7 : s / question'];
  const bornesRythme = [[15, 60], [15, 60], [30, 90]];
  libelles.forEach((libelle, rang) => {
    curseur(reglages, {
      libelle,
      min: bornesRythme[rang][0],
      max: bornesRythme[rang][1],
      pas: 5,
      valeur: rythmes[rang],
      format: (valeur) => `${valeur} s`,
      auChangement: (valeur) => {
        rythmes[rang] = valeur;
        plan = planLecture(rythmes);
        instant = Math.min(instant, Math.min(plan.total, DUREE_LECTURE));
        dessiner();
      },
    });
  });

  const barre = commandes(zone);
  const boutonLancer = bouton(barre, '▶ Lancer le chrono', () => {
    if (chrono.enMarche) {
      chrono.arreter();
    } else {
      if (positionLecture(plan, instant).fini) instant = 0;
      chrono.demarrer();
    }
    boutonLancer.textContent = chrono.enMarche ? '⏸ Pause' : '▶ Reprendre';
  }, { principal: true });
  bouton(barre, '↺ Remettre à zéro', () => {
    chrono.arreter();
    instant = 0;
    boutonLancer.textContent = '▶ Lancer le chrono';
    dessiner();
  });
  html('span', { classe: 'chrono-vitesse', texte: '1 seconde = 1 minute du test' }, barre);

  const tableau = html('div', { classe: 'chrono-tableau' }, zone);
  const horloge = html('span', { classe: 'chrono-horloge' }, tableau);
  const position = html('span', { classe: 'chrono-position' }, tableau);
  const dessin = creerSvg(zone, 640, 190, 'chrono-svg');
  const conclusion = info(zone);

  const chrono = boucle(dessin, (ecart) => {
    instant += ecart * vitesse;
    const fini = positionLecture(plan, instant).fini;
    if (fini) instant = Math.min(plan.total, DUREE_LECTURE);
    dessiner();
    if (fini) {
      boutonLancer.textContent = '▶ Relancer';
      return false;
    }
    return true;
  });

  function dessiner() {
    dessin.replaceChildren();
    const gauche = 20;
    const droite = 620;
    const versTest = echelle([0, DUREE_ECOUTE + DUREE_LECTURE], [gauche, droite]);
    svg('rect', { x: versTest(0), y: 8, width: versTest(DUREE_ECOUTE) - gauche, height: 20, rx: 4, classe: 'chrono-ecoute' }, dessin);
    svg('rect', { x: versTest(DUREE_ECOUTE), y: 8, width: droite - versTest(DUREE_ECOUTE), height: 20, rx: 4, classe: 'chrono-lecture' }, dessin);
    svg('text', { x: versTest(DUREE_ECOUTE / 2), y: 22, 'text-anchor': 'middle', classe: 'chrono-texte-barre', texte: 'Listening · 45 min · rythme imposé' }, dessin);
    svg('text', { x: versTest(DUREE_ECOUTE + DUREE_LECTURE / 2), y: 22, 'text-anchor': 'middle', classe: 'chrono-texte-barre', texte: 'Reading · 75 min · c’est toi qui gères' }, dessin);

    const echelleFin = Math.max(DUREE_LECTURE, plan.total);
    const versX = echelle([0, echelleFin], [gauche, droite]);
    svg('path', { d: `M${versTest(DUREE_ECOUTE)},28 L${gauche},62 M${droite},28 L${versX(DUREE_LECTURE)},62`, classe: 'chrono-zoom' }, dessin);

    const hautBarre = 64;
    const hauteurBarre = 38;
    for (const partie of plan.parties) {
      const finDansTemps = Math.min(partie.fin, DUREE_LECTURE);
      if (finDansTemps > partie.debut) {
        svg('rect', { x: versX(partie.debut), y: hautBarre, width: versX(finDansTemps) - versX(partie.debut), height: hauteurBarre, classe: 'chrono-partie', style: `fill: ${partie.couleur}` }, dessin);
      }
      if (partie.fin > DUREE_LECTURE) {
        const debutHors = Math.max(partie.debut, DUREE_LECTURE);
        svg('rect', { x: versX(debutHors), y: hautBarre, width: versX(partie.fin) - versX(debutHors), height: hauteurBarre, classe: 'chrono-partie chrono-hors-temps', style: `fill: ${partie.couleur}` }, dessin);
      }
      const largeur = versX(partie.fin) - versX(partie.debut);
      if (largeur > 46) {
        svg('text', { x: versX(partie.debut) + largeur / 2, y: hautBarre + 16, 'text-anchor': 'middle', classe: 'chrono-texte-partie', texte: `Partie ${partie.numero}` }, dessin);
        svg('text', { x: versX(partie.debut) + largeur / 2, y: hautBarre + 31, 'text-anchor': 'middle', classe: 'chrono-texte-partie chrono-texte-fin', texte: minutes(partie.duree) }, dessin);
      }
    }

    let debutConseil = 0;
    svg('text', { x: gauche, y: 122, classe: 'anim-graduation', texte: 'conseillé' }, dessin);
    for (const partie of PARTIES_LECTURE) {
      svg('rect', { x: versX(debutConseil) + 1, y: 127, width: versX(debutConseil + partie.conseil) - versX(debutConseil) - 2, height: 10, rx: 3, classe: 'chrono-conseil', style: `stroke: ${partie.couleur}` }, dessin);
      debutConseil += partie.conseil;
    }

    const limite = versX(DUREE_LECTURE);
    svg('line', { x1: limite, x2: limite, y1: hautBarre - 6, y2: 146, classe: 'chrono-limite' }, dessin);
    svg('text', { x: limite - 4, y: hautBarre - 8, 'text-anchor': 'end', classe: 'chrono-limite-texte', texte: 'fin des 75 min' }, dessin);
    const quartAlerte = versX(25 * 60);
    svg('line', { x1: quartAlerte, x2: quartAlerte, y1: hautBarre + hauteurBarre, y2: 146, classe: 'anim-repere' }, dessin);
    svg('text', { x: quartAlerte, y: 158, 'text-anchor': 'middle', classe: 'chrono-texte-alerte', texte: '25 min : début de la partie 7 au plus tard' }, dessin);
    for (let minute = 0; minute * 60 <= echelleFin; minute += 15) {
      svg('text', { x: versX(minute * 60), y: 180, 'text-anchor': 'middle', classe: 'anim-graduation', texte: `${minute}′` }, dessin);
    }

    const tete = versX(instant);
    svg('line', { x1: tete, x2: tete, y1: hautBarre - 4, y2: hautBarre + hauteurBarre + 4, classe: 'chrono-tete' }, dessin);
    svg('path', { d: `M${tete - 6},${hautBarre - 10} L${tete + 6},${hautBarre - 10} L${tete},${hautBarre - 2} z`, classe: 'chrono-tete-pointe' }, dessin);

    horloge.textContent = formatHorloge(DUREE_LECTURE - instant);
    const ici = positionLecture(plan, instant);
    position.textContent = ici.fini
      ? (plan.depasse ? 'Temps écoulé !' : 'Terminé !')
      : `Partie ${ici.partie} · question ${ici.question} / ${ici.total}`;
    horloge.classList.toggle('alerte', DUREE_LECTURE - instant < 5 * 60);
    ecrireConclusion(ici.fini);
  }

  function ecrireConclusion(fini) {
    const morceaux = [`Parties 5 et 6 : <strong>${minutes(plan.avantPartie7)}</strong>, il reste <strong>${minutes(plan.restePartie7)}</strong> pour les 54 questions de la partie 7.`];
    if (plan.alerte) morceaux.push('<span class="anim-alerte">Plus de 25 minutes avant la partie 7 : tu vas manquer de temps.</span>');
    if (plan.depasse) {
      const devinees = plan.nonTraitees;
      morceaux.push(`${fini ? 'Fin du test :' : 'À ce rythme,'} <strong>${devinees}</strong> question${devinees > 1 ? 's' : ''} sans réponse. Coche-les quand même au hasard : une mauvaise réponse ne fait pas perdre de points, et avec 4 choix tu gagnes environ <strong>${Math.round(devinees / 4)}</strong> bonne${Math.round(devinees / 4) > 1 ? 's' : ''} réponse${Math.round(devinees / 4) > 1 ? 's' : ''}.`);
    } else {
      morceaux.push(`Tout est fini avec <strong>${minutes(DUREE_LECTURE - plan.total)}</strong> d’avance pour vérifier.`);
    }
    conclusion.innerHTML = morceaux.join(' ');
  }

  dessiner();
}

export const animationsAnglais = {
  'frise-des-temps': {
    titre: 'La frise des temps',
    consigne: 'Clique un temps pour voir où il se place par rapport à maintenant, puis passe au jeu : quel temps va dans la phrase ?',
    creer: creerFriseDesTemps,
  },
  'cartes-vocabulaire': {
    titre: 'Cartes de vocabulaire',
    badge: 'Jeu',
    consigne: 'Retourne la carte, puis dis honnêtement si tu savais. Les mots ratés reviennent à la fin du paquet.',
    creer: creerCartesVocabulaire,
  },
  'chrono-toeic': {
    titre: 'Le chrono du Reading',
    consigne: 'Règle ton rythme dans chaque partie, puis lance le chrono : as-tu le temps de finir la partie 7 ?',
    creer: creerChronoToeic,
  },
};
