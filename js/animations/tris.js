import { creerLecteur } from './lecteur.js';
import { aleatoire, bouton, choix, commandes, creerSvg, svg } from './outils.js';

const lignes = (texte) => texte.replace(/^\n/, '').replace(/\n$/, '').split('\n');

export const CODES_TRIS = {
  selection: lignes(`
void tri_selection(int *tab, size_t n) {
    for (size_t i = 0; i + 1 < n; i++) {
        size_t pos_min = i;
        for (size_t j = i + 1; j < n; j++) {
            if (tab[j] < tab[pos_min]) {
                pos_min = j;
            }
        }
        if (pos_min != i) {
            echanger(&tab[i], &tab[pos_min]);
        }
    }
}`),
  bulles: lignes(`
void tri_bulles(int *tab, size_t n) {
    for (size_t fin = n; fin > 1; fin--) {
        int echange = 0;
        for (size_t j = 0; j + 1 < fin; j++) {
            if (tab[j] > tab[j + 1]) {
                echanger(&tab[j], &tab[j + 1]);
                echange = 1;
            }
        }
        if (!echange) {
            return;
        }
    }
}`),
  insertion: lignes(`
void tri_insertion(int *tab, size_t n) {
    for (size_t i = 1; i < n; i++) {
        int valeur = tab[i];
        size_t j = i;
        while (j > 0 && tab[j - 1] > valeur) {
            tab[j] = tab[j - 1];
            j--;
        }
        tab[j] = valeur;
    }
}`),
  fusion: lignes(`
void trierPartie(int *t, int *aux, int debut, int fin) {
    if (fin - debut <= 1) return;
    int milieu = debut + (fin - debut) / 2;
    trierPartie(t, aux, debut, milieu);
    trierPartie(t, aux, milieu, fin);
    int i = debut, j = milieu, k = debut;
    while (i < milieu && j < fin) {
        if (t[i] <= t[j]) aux[k++] = t[i++];
        else aux[k++] = t[j++];
    }
    while (i < milieu) aux[k++] = t[i++];
    while (j < fin) aux[k++] = t[j++];
    for (k = debut; k < fin; k++) t[k] = aux[k];
}`),
  rapide: lignes(`
void trierRapidePartie(int *t, int debut, int fin) {
    if (fin - debut <= 1) return;
    int milieu = debut + (fin - debut) / 2;
    int p = partition(t, debut, fin, milieu);
    trierRapidePartie(t, debut, p);
    trierRapidePartie(t, p + 1, fin);
}`),
};

export const CODE_PARTITION = lignes(`
int partition(int *t, int debut, int fin, int indicePivot) {
    int dernier = fin - 1;
    echanger(t, indicePivot, dernier);
    int position = debut;
    for (int i = debut; i < dernier; i++) {
        if (t[i] < t[dernier]) {
            echanger(t, i, position);
            position++;
        }
    }
    echanger(t, position, dernier);
    return position;
}`);

export const CODES_RECHERCHES = {
  lineaire: lignes(`
int chercher(const int *tab, size_t n, int valeur) {
    for (size_t i = 0; i < n; i++) {
        if (tab[i] == valeur) {
            return (int)i;
        }
    }
    return -1;
}`),
  dichotomique: lignes(`
int dichotomie(const int *tab, size_t n, int valeur) {
    size_t debut = 0;
    size_t fin = n;
    while (debut < fin) {
        size_t milieu = debut + (fin - debut) / 2;
        if (tab[milieu] == valeur) {
            return (int)milieu;
        }
        if (valeur < tab[milieu]) {
            fin = milieu;
        } else {
            debut = milieu + 1;
        }
    }
    return -1;
}`),
};

const intervalle = (debut, fin) => Array.from({ length: Math.max(0, fin - debut) }, (_, i) => debut + i);
const accorder = (nombre, mot) => `${nombre} ${mot}${nombre > 1 ? 's' : ''}`;

function creerRecit(depart) {
  const valeurs = [...depart];
  const etapes = [];
  return {
    valeurs,
    etapes,
    noter: (ligne, texte, marques = {}) => etapes.push({ ligne, texte, scene: { ...marques, valeurs: [...valeurs] } }),
    echanger: (a, b) => { [valeurs[a], valeurs[b]] = [valeurs[b], valeurs[a]]; },
  };
}

function simulerSelection(depart) {
  const { valeurs, etapes, noter, echanger } = creerRecit(depart);
  const n = valeurs.length;
  let comparaisons = 0;
  let echanges = 0;
  noter(1, 'Au départ, aucune case n’est triée.');
  for (let i = 0; i + 1 < n; i += 1) {
    const tries = intervalle(0, i);
    let min = i;
    noter(3, `On cherche le plus petit à partir de la case ${i}. Pour l’instant, c’est **${valeurs[i]}**.`, { tries, curseurs: { i, pos_min: min } });
    for (let j = i + 1; j < n; j += 1) {
      comparaisons += 1;
      const plusPetit = valeurs[j] < valeurs[min];
      noter(5, `\`${valeurs[j]} < ${valeurs[min]}\` ? ${plusPetit ? 'Oui' : 'Non'}.`, { tries, compares: [j, min], curseurs: { i, pos_min: min, j } });
      if (!plusPetit) continue;
      min = j;
      noter(6, `Nouveau minimum : **${valeurs[min]}**, en position ${min}.`, { tries, compares: [min], curseurs: { i, pos_min: min, j } });
    }
    if (min === i) {
      noter(9, `**${valeurs[i]}** est déjà à sa place : pas d’échange.`, { tries: intervalle(0, i + 1), curseurs: { i, pos_min: min } });
      continue;
    }
    echanger(i, min);
    echanges += 1;
    noter(10, `On échange les cases ${i} et ${min} : **${valeurs[i]}** est à sa place définitive.`, { tries: intervalle(0, i + 1), ecrits: [i, min], curseurs: { i, pos_min: min } });
  }
  noter(13, `Trié : ${accorder(comparaisons, 'comparaison')} et ${accorder(echanges, 'échange')}.`, { tries: intervalle(0, n) });
  return etapes;
}

function simulerBulles(depart) {
  const { valeurs, etapes, noter, echanger } = creerRecit(depart);
  const n = valeurs.length;
  let comparaisons = 0;
  let echanges = 0;
  noter(1, 'On compare toujours deux voisins.');
  let fin = n;
  for (; fin > 1; fin -= 1) {
    const tries = intervalle(fin, n);
    let echange = false;
    noter(3, `Nouveau passage sur les cases 0 à ${fin - 1}.`, { tries, curseurs: { fin } });
    for (let j = 0; j + 1 < fin; j += 1) {
      comparaisons += 1;
      const desordre = valeurs[j] > valeurs[j + 1];
      noter(5, `\`${valeurs[j]} > ${valeurs[j + 1]}\` ? ${desordre ? 'Oui, ils sont dans le désordre' : 'Non, on avance'}.`, { tries, compares: [j, j + 1], curseurs: { j, fin } });
      if (!desordre) continue;
      echanger(j, j + 1);
      echanges += 1;
      echange = true;
      noter(6, `On les échange : **${valeurs[j + 1]}** remonte d’une case.`, { tries, ecrits: [j, j + 1], curseurs: { j, fin } });
    }
    if (!echange) {
      noter(11, 'Aucun échange pendant ce passage : le tableau est trié, on s’arrête.', { tries: intervalle(0, n) });
      break;
    }
    noter(2, `**${valeurs[fin - 1]}** est arrivé à sa place définitive.`, { tries: intervalle(fin - 1, n) });
  }
  noter(fin > 1 ? 11 : 14, `Trié : ${accorder(comparaisons, 'comparaison')} et ${accorder(echanges, 'échange')}.`, { tries: intervalle(0, n) });
  return etapes;
}

function simulerInsertion(depart) {
  const { valeurs, etapes, noter } = creerRecit(depart);
  const n = valeurs.length;
  let comparaisons = 0;
  let decalages = 0;
  noter(1, 'La case 0 toute seule est déjà une partie triée.', { ranges: [0] });
  for (let i = 1; i < n; i += 1) {
    const valeur = valeurs[i];
    let j = i;
    const boite = { nom: 'valeur', valeur };
    noter(3, `On met **${valeur}** de côté : sa case peut être écrasée.`, { ranges: intervalle(0, i), trou: j, boite, curseurs: { i, j } });
    while (j > 0) {
      comparaisons += 1;
      const plusGrand = valeurs[j - 1] > valeur;
      noter(5, `\`${valeurs[j - 1]} > ${valeur}\` ? ${plusGrand ? 'Oui, il faut lui faire de la place' : 'Non, on a trouvé la place'}.`, { ranges: intervalle(0, i + 1), compares: [j - 1], trou: j, boite, curseurs: { i, j } });
      if (!plusGrand) break;
      valeurs[j] = valeurs[j - 1];
      decalages += 1;
      j -= 1;
      noter(6, `**${valeurs[j + 1]}** est décalé d’une case vers la droite.`, { ranges: intervalle(0, i + 1), ecrits: [j + 1], trou: j, boite, curseurs: { i, j } });
    }
    valeurs[j] = valeur;
    noter(9, `**${valeur}** se pose en case ${j}. Les cases 0 à ${i} sont dans l’ordre.`, { ranges: intervalle(0, i + 1), ecrits: [j], curseurs: { i, j } });
  }
  noter(11, `Trié : ${accorder(comparaisons, 'comparaison')} et ${accorder(decalages, 'décalage')}, sans aucun échange.`, { tries: intervalle(0, n) });
  return etapes;
}

function simulerFusion(depart) {
  const { valeurs, etapes, noter } = creerRecit(depart);
  const n = valeurs.length;
  let comparaisons = 0;
  const aux = Array(n).fill(null);
  const scene = (debut, fin, marques = {}) => ({ zone: [debut, fin], aux: [...aux], ...marques });

  function trier(debut, fin) {
    if (fin - debut <= 1) {
      noter(2, `Une seule case (${debut}) : rien à trier.`, scene(debut, fin));
      return;
    }
    const milieu = debut + Math.floor((fin - debut) / 2);
    noter(3, `On coupe les cases ${debut} à ${fin - 1} en deux, au milieu ${milieu}.`, scene(debut, fin, { curseurs: { milieu } }));
    trier(debut, milieu);
    trier(milieu, fin);
    let i = debut;
    let j = milieu;
    let k = debut;
    aux.fill(null);
    noter(6, `On fusionne les deux moitiés triées : cases ${debut} à ${milieu - 1} et ${milieu} à ${fin - 1}.`, scene(debut, fin, { curseurs: { i, j } }));
    while (i < milieu && j < fin) {
      comparaisons += 1;
      const gauche = valeurs[i] <= valeurs[j];
      const compares = [i, j];
      const [a, b] = [valeurs[i], valeurs[j]];
      aux[k] = gauche ? a : b;
      noter(gauche ? 8 : 9, `\`${a} <= ${b}\` ? ${gauche ? 'Oui, on prend à gauche' : 'Non, on prend à droite'} : **${aux[k]}**.`, scene(debut, fin, { compares, ecritAux: k, curseurs: { i, j } }));
      if (gauche) i += 1;
      else j += 1;
      k += 1;
    }
    const resteAGauche = i < milieu;
    const reste = resteAGauche ? valeurs.slice(i, milieu) : valeurs.slice(j, fin);
    for (const valeur of reste) {
      aux[k] = valeur;
      k += 1;
    }
    noter(resteAGauche ? 11 : 12, `L’autre moitié est vide : on recopie la fin (**${reste.join(', ')}**).`, scene(debut, fin, { curseurs: resteAGauche ? { i } : { j } }));
    for (let position = debut; position < fin; position += 1) valeurs[position] = aux[position];
    noter(13, `On recopie \`aux\` dans \`t\` : les cases ${debut} à ${fin - 1} sont triées.`, scene(debut, fin, { ecrits: intervalle(debut, fin) }));
  }

  noter(1, 'On découpe jusqu’à une seule case, puis on fusionne en remontant.', scene(0, n));
  trier(0, n);
  noter(14, `Trié : ${accorder(comparaisons, 'comparaison')}.`, { tries: intervalle(0, n) });
  return etapes;
}

function deroulerPartition({ valeurs, noter, echanger }, debut, fin, indicePivot, marques = {}) {
  const dernier = fin - 1;
  const scene = (reste) => ({ ...marques, zone: [debut, fin], pivot: dernier, ...reste });
  const pivot = valeurs[indicePivot];
  let comparaisons = 0;
  let position = debut;
  noter(1, `Le pivot est **${pivot}**, en case ${indicePivot}.`, scene({ pivot: indicePivot }));
  echanger(indicePivot, dernier);
  noter(3, `On range le pivot au bout, en case ${dernier}.`, scene({ ecrits: [indicePivot, dernier] }));
  for (let i = debut; i < dernier; i += 1) {
    comparaisons += 1;
    const petit = valeurs[i] < pivot;
    noter(6, `\`${valeurs[i]} < ${pivot}\` ? ${petit ? 'Oui, il va du côté des petits' : 'Non, il reste où il est'}.`, scene({ ranges: intervalle(debut, position), compares: [i], curseurs: { i, position } }));
    if (!petit) continue;
    echanger(i, position);
    position += 1;
    noter(8, `Il passe en case ${position - 1}, et \`position\` avance à ${position}.`, scene({ ranges: intervalle(debut, position), ecrits: [i, position - 1], curseurs: { i, position } }));
  }
  echanger(position, dernier);
  const places = [...(marques.tries ?? []), position];
  noter(11, `Le pivot prend la case ${position} : les plus petits sont à gauche, les autres à droite.`, scene({ pivot: position, tries: places, ecrits: [position, dernier], curseurs: { position } }));
  return { position, comparaisons };
}

export function simulerPartition(depart, indicePivot = Math.floor(depart.length / 2)) {
  const recit = creerRecit(depart);
  const { position, comparaisons } = deroulerPartition(recit, 0, depart.length, indicePivot);
  recit.noter(12, `La fonction renvoie **${position}**, après ${accorder(comparaisons, 'comparaison')}. Chaque côté reste à trier.`, { tries: [position], pivot: position });
  return recit.etapes;
}

function simulerRapide(depart) {
  const { valeurs, etapes, noter, echanger } = creerRecit(depart);
  const n = valeurs.length;
  const places = new Set();
  let comparaisons = 0;
  const scene = (debut, fin, marques = {}) => ({ zone: [debut, fin], tries: [...places], ...marques });

  function trier(debut, fin) {
    if (fin - debut <= 1) {
      if (fin > debut) {
        places.add(debut);
        noter(2, `Une seule case (${debut}) : **${valeurs[debut]}** est à sa place.`, scene(debut, fin));
      }
      return;
    }
    const milieu = debut + Math.floor((fin - debut) / 2);
    const pivot = valeurs[milieu];
    noter(3, `Cases ${debut} à ${fin - 1} : on prend le pivot au milieu, **${pivot}**.`, scene(debut, fin, { pivot: milieu, curseurs: { milieu } }));
    echanger(milieu, fin - 1);
    let position = debut;
    for (let i = debut; i < fin - 1; i += 1) {
      comparaisons += 1;
      if (valeurs[i] >= pivot) continue;
      echanger(i, position);
      position += 1;
    }
    echanger(position, fin - 1);
    places.add(position);
    noter(4, `Partition : les plus petits que ${pivot} passent à gauche. **${pivot}** est en case ${position}, sa place définitive.`, scene(debut, fin, { pivot: position, ecrits: [position], curseurs: { p: position } }));
    if (position > debut) noter(5, `On trie le côté gauche : cases ${debut} à ${position - 1}.`, scene(debut, position));
    trier(debut, position);
    if (position + 1 < fin) noter(6, `On trie le côté droit : cases ${position + 1} à ${fin - 1}.`, scene(position + 1, fin));
    trier(position + 1, fin);
  }

  noter(1, 'On place un pivot, puis on trie chaque côté de la même façon.', scene(0, n));
  trier(0, n);
  noter(7, `Trié : ${accorder(comparaisons, 'comparaison')}.`, { tries: intervalle(0, n) });
  return etapes;
}

export const SIMULATIONS_TRIS = { selection: simulerSelection, bulles: simulerBulles, insertion: simulerInsertion, fusion: simulerFusion, rapide: simulerRapide };

function simulerRechercheLineaire(depart, cherchee) {
  const { valeurs, etapes, noter } = creerRecit(depart);
  noter(1, `On cherche **${cherchee}**, une case après l’autre.`);
  for (let i = 0; i < valeurs.length; i += 1) {
    const trouve = valeurs[i] === cherchee;
    noter(3, `\`${valeurs[i]} == ${cherchee}\` ? ${trouve ? 'Oui' : 'Non, on avance'}.`, { eteints: intervalle(0, i), compares: [i], curseurs: { i } });
    if (!trouve) continue;
    noter(4, `Trouvé : on renvoie **${i}**, après ${accorder(i + 1, 'comparaison')}. La suite n’est pas regardée.`, { eteints: intervalle(0, i), tries: [i], curseurs: { i } });
    return etapes;
  }
  noter(7, `Toutes les cases ont été vues (${accorder(valeurs.length, 'comparaison')}) : on renvoie **-1**.`, { eteints: intervalle(0, valeurs.length) });
  return etapes;
}

function simulerDichotomie(depart, cherchee) {
  const { valeurs, etapes, noter } = creerRecit(depart);
  const n = valeurs.length;
  let debut = 0;
  let fin = n;
  let tours = 0;
  const horsZone = () => [...intervalle(0, debut), ...intervalle(fin, n)];
  noter(3, `On cherche **${cherchee}** entre les cases 0 et ${n - 1}.`, { curseurs: { debut, fin } });
  while (debut < fin) {
    tours += 1;
    const milieu = debut + Math.floor((fin - debut) / 2);
    const valeur = valeurs[milieu];
    noter(5, `Il reste ${accorder(fin - debut, 'case')} : on regarde le milieu, la case ${milieu}.`, { eteints: horsZone(), compares: [milieu], curseurs: { debut, milieu, fin } });
    if (valeur === cherchee) {
      noter(7, `Trouvé : on renvoie **${milieu}**, après ${accorder(tours, 'tour')} de boucle.`, { eteints: horsZone(), tries: [milieu], curseurs: { milieu } });
      return etapes;
    }
    const aGauche = cherchee < valeur;
    if (aGauche) fin = milieu;
    else debut = milieu + 1;
    noter(aGauche ? 10 : 12, `\`${cherchee} ${aGauche ? '<' : '>'} ${valeur}\` : on garde la moitié de ${aGauche ? 'gauche' : 'droite'}.`, { eteints: horsZone(), curseurs: { debut, fin } });
  }
  noter(15, `\`debut\` a rejoint \`fin\` : il ne reste aucune case, on renvoie **-1** après ${accorder(tours, 'tour')}.`, { eteints: intervalle(0, n) });
  return etapes;
}

export const SIMULATIONS_RECHERCHES = { lineaire: simulerRechercheLineaire, dichotomique: simulerDichotomie };

const DESSIN = { largeur: 640, ecart: 6, barre: 80, haut: 26, caseH: 36, caseMax: 60 };
const MAXIMUM = 12;

function classesDeCase(scene, i) {
  const classes = ['tri-case'];
  for (const [marque, classe] of [['eteints', 'eteint'], ['ranges', 'range'], ['tries', 'trie'], ['compares', 'compare'], ['ecrits', 'ecrit']]) {
    if (scene[marque]?.includes(i)) classes.push(classe);
  }
  if (scene.pivot === i) classes.push('pivot');
  if (scene.trou === i) classes.push('trou');
  if (scene.zone && (i < scene.zone[0] || i >= scene.zone[1])) classes.push('hors');
  return classes.join(' ');
}

function creerScene(parent, { barres = true, avecAux = false }) {
  const yCase = DESSIN.haut + (barres ? DESSIN.barre : 0);
  const yAux = yCase + DESSIN.caseH + 78;
  const dessin = creerSvg(parent, DESSIN.largeur, avecAux ? yAux + DESSIN.caseH + 12 : yCase + DESSIN.caseH + 72, 'anim-tri');

  return (scene) => {
    dessin.replaceChildren();
    const { valeurs } = scene;
    const largeur = Math.min(DESSIN.caseMax, (DESSIN.largeur - 80) / valeurs.length - DESSIN.ecart);
    const x0 = (DESSIN.largeur - valeurs.length * (largeur + DESSIN.ecart)) / 2;
    const x = (i) => x0 + i * (largeur + DESSIN.ecart);
    const plusGrand = Math.max(1, ...valeurs, scene.boite?.valeur ?? 0);

    valeurs.forEach((valeur, i) => {
      const groupe = svg('g', { classe: classesDeCase(scene, i) }, dessin);
      if (barres && scene.trou !== i) {
        const hauteur = Math.max(4, (Math.max(0, valeur) / plusGrand) * (DESSIN.barre - 8));
        svg('rect', { x: x(i), y: yCase - hauteur - 4, width: largeur, height: hauteur, rx: 4, classe: 'tri-barre' }, groupe);
      }
      svg('rect', { x: x(i), y: yCase, width: largeur, height: DESSIN.caseH, rx: 6, classe: 'tri-cadre' }, groupe);
      if (scene.trou !== i) svg('text', { x: x(i) + largeur / 2, y: yCase + 23, 'text-anchor': 'middle', classe: 'tri-valeur', texte: valeur }, groupe);
      svg('text', { x: x(i) + largeur / 2, y: yCase + DESSIN.caseH + 14, 'text-anchor': 'middle', classe: 'tri-indice', texte: i }, groupe);
    });

    const rangees = new Map();
    for (const [nom, i] of Object.entries(scene.curseurs ?? {})) {
      const rangee = rangees.get(i) ?? 0;
      rangees.set(i, rangee + 1);
      svg('text', { x: x(i) + largeur / 2, y: yCase + DESSIN.caseH + 32 + rangee * 15, 'text-anchor': 'middle', classe: 'tri-curseur', texte: rangee === 0 ? `▲ ${nom}` : nom }, dessin);
    }
    if (scene.boite) svg('text', { x: 10, y: 16, classe: 'tri-boite', texte: `${scene.boite.nom} = ${scene.boite.valeur}` }, dessin);
    if (!avecAux || !scene.aux) return;
    svg('text', { x: x(0) - 8, y: yAux + 23, 'text-anchor': 'end', classe: 'tri-boite', texte: 'aux' }, dessin);
    scene.aux.forEach((valeur, i) => {
      const groupe = svg('g', { classe: `tri-case${valeur === null ? ' vide' : ''}${scene.ecritAux === i ? ' ecrit' : ''}` }, dessin);
      svg('rect', { x: x(i), y: yAux, width: largeur, height: DESSIN.caseH, rx: 6, classe: 'tri-cadre' }, groupe);
      if (valeur !== null) svg('text', { x: x(i) + largeur / 2, y: yAux + 23, 'text-anchor': 'middle', classe: 'tri-valeur', texte: valeur }, groupe);
    });
  };
}

function lireNombres(texte, defaut) {
  const nombres = String(texte ?? '').split(',').map((morceau) => morceau.trim()).filter(Boolean).map(Number).filter(Number.isFinite);
  return nombres.length > 1 ? nombres.slice(0, MAXIMUM) : defaut;
}

function creerPasAPas(zone, { code, dessinerScene }) {
  let dessiner = null;
  const lecteur = creerLecteur(zone, { disposition: 'dessus', delai: 1200, dessiner: (etape) => dessiner(etape.scene) });
  dessiner = creerScene(lecteur.scene, dessinerScene);
  return { barre: lecteur.barre, montrer: (etapes) => lecteur.charger({ code, langage: 'c', etapes }) };
}

function boutonsDeTableaux(barre, exemple, montrer, graine) {
  const hasard = aleatoire(Number(graine) || 5);
  const croissant = (a, b) => a - b;
  bouton(barre, 'Exemple', () => montrer(exemple));
  bouton(barre, 'Déjà trié', () => montrer([...exemple].sort(croissant)));
  bouton(barre, 'À l’envers', () => montrer([...exemple].sort(croissant).reverse()));
  bouton(barre, 'Au hasard', () => montrer(exemple.map(() => 1 + Math.floor(hasard() * 20))));
}

const EXEMPLES_TRIS = { fusion: [7, 3, 10, 2, 9, 6], rapide: [7, 3, 9, 2, 5, 8] };

function creerTri(zone, options) {
  const algo = Object.hasOwn(SIMULATIONS_TRIS, options.algo) ? options.algo : 'selection';
  const exemple = lireNombres(options.valeurs, EXEMPLES_TRIS[algo] ?? [6, 3, 8, 2, 5]);
  const { barre, montrer } = creerPasAPas(zone, { code: CODES_TRIS[algo], dessinerScene: { avecAux: algo === 'fusion' } });
  const trier = (valeurs) => montrer(SIMULATIONS_TRIS[algo](valeurs));
  boutonsDeTableaux(barre, exemple, trier, options.graine);
  trier(exemple);
}

function creerPartition(zone, options) {
  const exemple = lireNombres(options.valeurs, [7, 3, 9, 2, 5, 8]);
  let courant = exemple;
  const { barre, montrer } = creerPasAPas(zone, { code: CODE_PARTITION, dessinerScene: {} });
  const pivots = { debut: () => 0, milieu: () => Math.floor(courant.length / 2), fin: () => courant.length - 1 };
  let pivot = 'milieu';
  const partager = (valeurs) => {
    courant = valeurs;
    montrer(simulerPartition(courant, pivots[pivot]()));
  };
  boutonsDeTableaux(barre, exemple, partager, options.graine);
  choix(commandes(barre), {
    options: [{ valeur: 'debut', texte: 'Pivot au début' }, { valeur: 'milieu', texte: 'au milieu' }, { valeur: 'fin', texte: 'à la fin' }],
    valeur: pivot,
    auChangement: (cle) => {
      pivot = cle;
      partager(courant);
    },
  });
  partager(exemple);
}

const EXEMPLES_RECHERCHES = {
  lineaire: { valeurs: [42, -4, 6, 3], cherchees: [6, 42, 2] },
  dichotomique: { valeurs: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91, 99], cherchees: [38, 23, 2, 60] },
};

function creerRecherche(zone, options) {
  const mode = Object.hasOwn(SIMULATIONS_RECHERCHES, options.mode) ? options.mode : 'lineaire';
  const { valeurs, cherchees } = EXEMPLES_RECHERCHES[mode];
  const { barre, montrer } = creerPasAPas(zone, { code: CODES_RECHERCHES[mode], dessinerScene: { barres: false } });
  const chercher = (cherchee) => montrer(SIMULATIONS_RECHERCHES[mode](valeurs, Number(cherchee)));
  choix(barre, {
    options: cherchees.map((cherchee) => ({ valeur: String(cherchee), texte: `Chercher ${cherchee}${valeurs.includes(cherchee) ? '' : ' (absent)'}` })),
    valeur: String(cherchees[0]),
    auChangement: chercher,
  });
  chercher(cherchees[0]);
}

export const animationsTris = {
  recherche: {
    titre: 'Chercher une valeur dans un tableau',
    badge: 'Pas à pas',
    consigne: 'Choisis la valeur à chercher, puis avance : les cases grisées ne peuvent plus contenir la réponse.',
    creer: creerRecherche,
  },
  tri: {
    titre: 'Le tri, case par case',
    badge: 'Pas à pas',
    consigne: 'Avance étape par étape : en couleur les cases comparées, en vert celles qui ne bougeront plus. Essaie aussi un tableau déjà trié ou à l’envers.',
    creer: creerTri,
  },
  partition: {
    titre: 'La partition autour du pivot',
    badge: 'Pas à pas',
    consigne: 'Suis « position » : elle n’avance que quand une petite valeur est rangée à gauche.',
    creer: creerPartition,
  },
};
