import { attendre, boucle, bouton, choix, cliquable, commandes, creerSvg, curseur, glisser, html, identifiantUnique, info, marquerActif, nombre, svg } from './outils.js';

export const RANG_GEOMETRIE = { point: 0, ligne: 1, surface: 2 };

export function aireSurface(points) {
  let somme = 0;
  points.forEach(([x1, y1], rang) => {
    const [x2, y2] = points[(rang + 1) % points.length];
    somme += x1 * y2 - x2 * y1;
  });
  return Math.abs(somme) / 2;
}

export function aireCouche(couche) {
  if (couche.geometrie !== 'surface') return 0;
  return couche.objets.reduce((somme, { forme }) => somme + aireSurface(forme), 0);
}

function rangCouche(couche) {
  return [RANG_GEOMETRIE[couche.geometrie], aireCouche(couche)];
}

function cadre(points, marge = 3) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return { gauche: Math.min(...xs) - marge, droite: Math.max(...xs) + marge, haut: Math.min(...ys) - marge, bas: Math.max(...ys) + marge };
}

function cadresCouche(couche) {
  return couche.objets.flatMap(({ forme }) => (couche.geometrie === 'ligne'
    ? forme.slice(1).map((point, rang) => cadre([forme[rang], point]))
    : [cadre(forme)]));
}

export function couchesSeChevauchent(a, b) {
  const cadresB = cadresCouche(b);
  return cadresCouche(a).some((cadreA) => cadresB.some((cadreB) => cadreA.gauche < cadreB.droite && cadreB.gauche < cadreA.droite && cadreA.haut < cadreB.bas && cadreB.haut < cadreA.bas));
}

function cacheDessous(dessus, dessous) {
  if (!couchesSeChevauchent(dessus, dessous)) return false;
  const [rangDessus, aireDessus] = rangCouche(dessus);
  const [rangDessous, aireDessous] = rangCouche(dessous);
  if (rangDessus !== rangDessous) return rangDessus > rangDessous;
  return rangDessus === RANG_GEOMETRIE.surface && aireDessus > aireDessous;
}

export function ordreConseille(couches) {
  return [...couches].sort((a, b) => {
    const [rangA, aireA] = rangCouche(a);
    const [rangB, aireB] = rangCouche(b);
    return rangA - rangB || aireA - aireB;
  });
}

export function problemesOrdre(couches, visibles = new Set(couches.map(({ id }) => id))) {
  const affichees = couches.filter(({ id }) => visibles.has(id));
  const problemes = [];
  affichees.forEach((dessus, rang) => {
    for (const dessous of affichees.slice(rang + 1)) {
      if (cacheDessous(dessus, dessous)) problemes.push({ dessus, dessous });
    }
  });
  return problemes;
}

export const COUCHES_CARTE = [
  {
    id: 'arrondissement',
    nom: 'ARRONDISSEMENT',
    theme: 'ADMINISTRATIF',
    geometrie: 'surface',
    objets: [{ forme: [[6, 8], [394, 4], [396, 254], [4, 250]], attributs: { nom: 'Paris 1er Arrondissement', code_insee: '75101' } }],
  },
  {
    id: 'batiment',
    nom: 'BATIMENT',
    theme: 'BATI',
    geometrie: 'surface',
    objets: [
      { forme: [[212, 28], [255, 24], [257, 74], [215, 78]], attributs: { usage: 'Résidentiel', hauteur: '18 m', nombre_d_etages: 5 } },
      { forme: [[274, 22], [340, 18], [343, 62], [277, 66]], attributs: { usage: 'Commercial', hauteur: '24 m', nombre_d_etages: 7 } },
      { forme: [[352, 30], [388, 28], [390, 80], [354, 82]], attributs: { usage: 'Résidentiel', hauteur: '15 m', nombre_d_etages: 4 } },
      { forme: [[40, 216], [100, 209], [104, 244], [44, 250]], attributs: { usage: 'Religieux', hauteur: '33 m', nombre_d_etages: 1 } },
      { forme: [[150, 222], [200, 214], [203, 246], [153, 250]], attributs: { usage: 'Résidentiel', hauteur: '21 m', nombre_d_etages: 6 } },
      { forme: [[292, 182], [360, 172], [364, 222], [296, 230]], attributs: { usage: 'Administratif', hauteur: '27 m', nombre_d_etages: 6 } },
    ],
  },
  {
    id: 'adresse',
    nom: 'ADRESSE_BAN',
    theme: 'ADRESSES',
    geometrie: 'point',
    objets: [
      { forme: [[120, 132]], attributs: { numero: 160, voie: 'Rue de Rivoli' } },
      { forme: [[300, 100]], attributs: { numero: 112, voie: 'Rue de Rivoli' } },
      { forme: [[372, 98]], attributs: { numero: 90, voie: 'Rue de Rivoli' } },
      { forme: [[189, 60]], attributs: { numero: 8, voie: 'Rue du Pont-Neuf' } },
      { forme: [[228, 214]], attributs: { numero: 3, voie: 'Rue du Pont-Neuf' } },
      { forme: [[267, 90]], attributs: { numero: 21, voie: 'Rue du Louvre' } },
    ],
  },
  {
    id: 'vegetation',
    nom: 'ZONE_DE_VEGETATION',
    theme: 'OCCUPATION_DU_SOL',
    geometrie: 'surface',
    objets: [{ forme: [[28, 34], [176, 26], [182, 92], [36, 100]], attributs: { nature: 'Jardin', toponyme: 'Jardin des Tuileries' } }],
  },
  {
    id: 'route',
    nom: 'TRONCON_DE_ROUTE',
    theme: 'TRANSPORT',
    geometrie: 'ligne',
    objets: [
      { forme: [[0, 122], [400, 108]], attributs: { nom: 'Rue de Rivoli', largeur: '12 m', sens: 'Double sens' } },
      { forme: [[194, 0], [204, 116], [213, 188], [222, 260]], attributs: { nom: 'Rue du Pont-Neuf', largeur: '10 m', sens: 'Double sens' } },
      { forme: [[266, 0], [268, 110]], attributs: { nom: 'Rue du Louvre', largeur: '9 m', sens: 'Sens unique' } },
    ],
  },
  {
    id: 'cours-d-eau',
    nom: 'COURS_D_EAU',
    theme: 'HYDROGRAPHIE',
    geometrie: 'ligne',
    objets: [{ forme: [[0, 186], [90, 168], [170, 184], [250, 162], [330, 146], [400, 140]], attributs: { toponyme: 'La Seine', regime: 'Permanent' } }],
  },
];

const ICONES_GEOMETRIE = { point: '●', ligne: '〰', surface: '▰' };

export function matriceCouche(ecart, rang, nombre) {
  const echelleVue = 1.35 - 0.35 * ecart;
  const a = echelleVue;
  const c = 0.7 * ecart;
  const d = echelleVue * (1 - 0.6 * ecart);
  const largeur = a * 400 + c * 260;
  const e = (620 - largeur) / 2;
  const fVue = (380 - 260 * echelleVue) / 2;
  const fEclate = 8 + (nombre - 1 - rang) * 52;
  const f = fVue + (fEclate - fVue) * ecart;
  return [a, 0, c, d, e, f];
}

function creerCouches(zone, options) {
  let ordre = [...COUCHES_CARTE];
  const visibles = new Set(ordre.map(({ id }) => id));
  let ecart = bornesUnite(options.ecart ?? 0);
  let choisi = null;

  const barre = commandes(zone);
  const reglage = curseur(barre, {
    libelle: 'Écarter les couches',
    min: 0,
    max: 100,
    valeur: Math.round(ecart * 100),
    format: (valeur) => `${valeur} %`,
    auChangement: (valeur) => {
      dessin.classList.add('sans-transition');
      ecart = valeur / 100;
      placer();
    },
  });
  reglage.element.classList.add('anim-curseur-large');
  reglage.element.querySelector('input').addEventListener('change', () => dessin.classList.remove('sans-transition'));
  bouton(barre, 'Éclater / rassembler', () => animerEcart(ecart > 0.5 ? 0 : 1));
  bouton(barre, 'Ranger comme conseillé', () => {
    ordre = ordreConseille(ordre);
    rafraichir();
  }, { principal: true });

  const disposition = html('div', { classe: 'couches-disposition' }, zone);
  const panneau = html('div', { classe: 'couches-panneau' }, disposition);
  html('p', { classe: 'couches-panneau-titre', texte: 'Couches' }, panneau);
  const liste = html('ol', { classe: 'couches-liste' }, panneau);
  const dessin = creerSvg(disposition, 620, 380, 'couches-svg');
  const message = info(zone);
  const table = html('div', { classe: 'couches-table' }, zone);

  const groupes = new Map();
  for (const couche of COUCHES_CARTE) {
    const groupe = svg('g', { classe: `couches-groupe couches-${couche.id}` });
    svg('rect', { x: 0, y: 0, width: 400, height: 260, rx: 6, classe: 'couches-plaque' }, groupe);
    couche.objets.forEach((objet) => {
      const attributs = { classe: `couches-objet geo-${couche.geometrie} geo-${couche.id}` };
      const points = objet.forme.map((point) => point.join(',')).join(' ');
      const forme = couche.geometrie === 'point'
        ? svg('circle', { ...attributs, cx: objet.forme[0][0], cy: objet.forme[0][1], r: 6 }, groupe)
        : svg(couche.geometrie === 'ligne' ? 'polyline' : 'polygon', { ...attributs, points }, groupe);
      const ouvrir = () => {
        choisi = { couche, objet, forme };
        rafraichir();
      };
      cliquable(forme, ouvrir, `${couche.nom} : ouvrir les attributs`);
    });
    groupes.set(couche.id, groupe);
  }

  function bornesUnite(valeur) {
    return Math.min(1, Math.max(0, Number(valeur) || 0));
  }

  function animerEcart(cible) {
    const depart = ecart;
    let temps = 0;
    dessin.classList.add('sans-transition');
    const animation = boucle(dessin, (pas) => {
      temps = Math.min(1, temps + pas / 0.7);
      const lisse = temps < 0.5 ? 2 * temps * temps : 1 - (-2 * temps + 2) ** 2 / 2;
      ecart = depart + (cible - depart) * lisse;
      reglage.fixer(Math.round(ecart * 100));
      placer();
      if (temps >= 1) {
        dessin.classList.remove('sans-transition');
        return false;
      }
      return true;
    });
    animation.demarrer();
  }

  function placer() {
    const dessous = [...ordre].reverse();
    dessous.forEach((couche, rang) => {
      const groupe = groupes.get(couche.id);
      groupe.style.transform = `matrix(${matriceCouche(ecart, rang, dessous.length).map((valeur) => valeur.toFixed(3)).join(',')})`;
      groupe.querySelector('.couches-plaque').style.opacity = (ecart * 0.9).toFixed(2);
    });
    ecrireMessage();
  }

  function deplacer(couche, sens) {
    const rang = ordre.indexOf(couche);
    const cible = rang + sens;
    if (cible < 0 || cible >= ordre.length) return;
    ordre = [...ordre];
    [ordre[rang], ordre[cible]] = [ordre[cible], ordre[rang]];
    rafraichir();
  }

  function remplirListe() {
    liste.replaceChildren();
    ordre.forEach((couche, rang) => {
      const ligne = html('li', { classe: 'couches-ligne' }, liste);
      ligne.addEventListener('pointerenter', () => marquerSurvol(couche.id));
      ligne.addEventListener('pointerleave', () => marquerSurvol(null));
      const etiquette = html('label', { classe: 'couches-etiquette' }, ligne);
      const caseVisible = html('input', { type: 'checkbox' }, etiquette);
      caseVisible.checked = visibles.has(couche.id);
      caseVisible.addEventListener('change', () => {
        if (caseVisible.checked) visibles.add(couche.id);
        else visibles.delete(couche.id);
        rafraichir();
      });
      html('span', { classe: `couches-icone geo-icone-${couche.id}`, texte: ICONES_GEOMETRIE[couche.geometrie], title: couche.geometrie }, etiquette);
      const nom = html('span', { classe: 'couches-nom' }, etiquette);
      html('span', { texte: couche.nom }, nom);
      html('small', { texte: `${couche.theme} · ${couche.geometrie}` }, nom);
      const fleches = html('span', { classe: 'couches-fleches' }, ligne);
      const monter = bouton(fleches, '▲', () => deplacer(couche, -1), { titre: 'Monter la couche' });
      const descendre = bouton(fleches, '▼', () => deplacer(couche, 1), { titre: 'Descendre la couche' });
      monter.disabled = rang === 0;
      descendre.disabled = rang === ordre.length - 1;
    });
  }

  function marquerSurvol(id) {
    for (const [cle, groupe] of groupes) groupe.classList.toggle('survol', cle === id);
  }

  function remplirTable() {
    table.replaceChildren();
    if (!choisi || !visibles.has(choisi.couche.id)) {
      html('p', { classe: 'anim-info', texte: 'Clique un objet de la carte pour ouvrir sa table d’attributs.' }, table);
      return;
    }
    const { couche, objet } = choisi;
    const tableau = html('table', { classe: 'anim-tableau anim-apparait' }, table);
    const entete = html('thead', {}, tableau);
    const ligneEntete = html('tr', {}, entete);
    html('th', { texte: couche.nom }, ligneEntete);
    html('th', { texte: 'valeur' }, ligneEntete);
    const corps = html('tbody', {}, tableau);
    const geometrie = html('tr', { classe: 'couches-ligne-geometrie' }, corps);
    html('td', { texte: 'géométrie' }, geometrie);
    const sommets = objet.forme.length;
    html('td', { texte: couche.geometrie === 'point' ? `point (${objet.forme[0].join(' ; ')})` : `${couche.geometrie}, ${sommets} sommets` }, geometrie);
    for (const [champ, valeur] of Object.entries(objet.attributs)) {
      const ligne = html('tr', {}, corps);
      html('td', { texte: champ }, ligne);
      html('td', { texte: String(valeur) }, ligne);
    }
  }

  function ecrireMessage() {
    const problemes = problemesOrdre(ordre, visibles);
    if (!visibles.size) {
      message.innerHTML = 'Toutes les couches sont éteintes : coche-en une dans le panneau.';
      return;
    }
    if (!problemes.length) {
      message.innerHTML = '<strong>Bon ordre :</strong> points en haut, puis lignes, puis surfaces (les plus grandes en bas). Rien n’est caché.';
      return;
    }
    const [{ dessus, dessous }] = problemes;
    const vue = ecart < 0.35 ? ' Écarte les couches pour voir ce qu’il y a dessous.' : ' En vue éclatée, on voit que chaque couche est une feuille posée sur les autres.';
    message.innerHTML = `<span class="anim-alerte">${dessus.nom}</span> (${dessus.geometrie}) est au-dessus de <strong>${dessous.nom}</strong> (${dessous.geometrie}) : il le cache en partie.${problemes.length > 1 ? ` ${problemes.length} problèmes d’ordre en tout.` : ''}${vue}`;
  }

  function rafraichir() {
    const dessous = [...ordre].reverse();
    for (const couche of dessous) {
      const groupe = groupes.get(couche.id);
      groupe.style.display = visibles.has(couche.id) ? '' : 'none';
      dessin.appendChild(groupe);
    }
    for (const forme of dessin.querySelectorAll('.couches-objet')) forme.classList.toggle('choisi', forme === choisi?.forme);
    remplirListe();
    remplirTable();
    placer();
  }

  rafraichir();
}

const GRS80 = { a: 6378137, e: 0.0818191910428158 };
const LAMBERT93 = { latitude0: 46.5, longitude0: 3, latitude1: 44, latitude2: 49, x0: 700000, y0: 6600000 };

function radians(degres) {
  return (degres * Math.PI) / 180;
}

function facteurM(phi) {
  return Math.cos(phi) / Math.sqrt(1 - (GRS80.e * Math.sin(phi)) ** 2);
}

function facteurT(phi) {
  const s = GRS80.e * Math.sin(phi);
  return Math.tan(Math.PI / 4 - phi / 2) / ((1 - s) / (1 + s)) ** (GRS80.e / 2);
}

const constantesLambert = (() => {
  const phi1 = radians(LAMBERT93.latitude1);
  const phi2 = radians(LAMBERT93.latitude2);
  const n = Math.log(facteurM(phi1) / facteurM(phi2)) / Math.log(facteurT(phi1) / facteurT(phi2));
  const f = facteurM(phi1) / (n * facteurT(phi1) ** n);
  const rho0 = GRS80.a * f * facteurT(radians(LAMBERT93.latitude0)) ** n;
  return { n, f, rho0 };
})();

export function versLambert93(latitude, longitude) {
  const { n, f, rho0 } = constantesLambert;
  const rho = GRS80.a * f * facteurT(radians(latitude)) ** n;
  const theta = n * (radians(longitude) - radians(LAMBERT93.longitude0));
  return { x: LAMBERT93.x0 + rho * Math.sin(theta), y: LAMBERT93.y0 + rho0 - rho * Math.cos(theta) };
}

export function depuisLambert93(x, y) {
  const { n, f, rho0 } = constantesLambert;
  const dx = x - LAMBERT93.x0;
  const dy = rho0 - (y - LAMBERT93.y0);
  const rho = Math.hypot(dx, dy);
  const t = (rho / (GRS80.a * f)) ** (1 / n);
  let phi = Math.PI / 2 - 2 * Math.atan(t);
  for (let i = 0; i < 12; i += 1) {
    const s = GRS80.e * Math.sin(phi);
    phi = Math.PI / 2 - 2 * Math.atan(t * ((1 - s) / (1 + s)) ** (GRS80.e / 2));
  }
  return { latitude: (phi * 180) / Math.PI, longitude: LAMBERT93.longitude0 + (Math.atan2(dx, dy) / n) * (180 / Math.PI) };
}

export function distanceKm(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y) / 1000;
}

export function kmParDegreLongitude(latitude) {
  return 111.32 * Math.cos(radians(latitude));
}

export function cadrage(points, largeur, hauteur, marge = 20) {
  const xs = points.map(({ x }) => x);
  const ys = points.map(({ y }) => y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const etendueX = Math.max(...xs) - minX;
  const etendueY = Math.max(...ys) - minY;
  const facteur = Math.min((largeur - 2 * marge) / etendueX, (hauteur - 2 * marge) / etendueY);
  const decalageX = (largeur - etendueX * facteur) / 2;
  const decalageY = (hauteur - etendueY * facteur) / 2;
  return {
    facteur,
    versSvg: ({ x, y }) => ({ x: decalageX + (x - minX) * facteur, y: hauteur - decalageY - (y - minY) * facteur }),
    depuisSvg: ({ x, y }) => ({ x: minX + (x - decalageX) / facteur, y: minY + (hauteur - decalageY - y) / facteur }),
  };
}

export function pointAuBord(depart, cible, largeur, hauteur, marge = 0) {
  const dx = cible.x - depart.x;
  const dy = cible.y - depart.y;
  const limites = [];
  if (dx > 0) limites.push((largeur - marge - depart.x) / dx);
  if (dx < 0) limites.push((marge - depart.x) / dx);
  if (dy > 0) limites.push((hauteur - marge - depart.y) / dy);
  if (dy < 0) limites.push((marge - depart.y) / dy);
  const k = Math.min(1, ...limites);
  return { x: depart.x + dx * k, y: depart.y + dy * k };
}

export const CONTOUR_FRANCE = [
  [1.6, 50.95], [2.55, 51.08], [3.1, 50.78], [4.15, 50.25], [4.85, 50.15], [5.8, 49.55], [6.4, 49.47], [7.6, 49.05],
  [8.2, 48.97], [7.55, 47.6], [6.85, 47.4], [6.05, 46.45], [6.8, 45.95], [7.1, 45.25], [6.65, 44.8], [7.0, 44.2],
  [7.5, 43.78], [7.1, 43.55], [6.2, 43.1], [5.35, 43.2], [4.6, 43.4], [3.5, 43.27], [3.05, 42.6], [3.17, 42.43],
  [1.7, 42.5], [0.7, 42.7], [-0.6, 42.8], [-1.78, 43.37], [-1.45, 43.6], [-1.2, 44.6], [-1.1, 45.6], [-1.25, 46.15],
  [-2.15, 46.85], [-2.2, 47.25], [-2.9, 47.5], [-4.35, 47.8], [-4.75, 48.35], [-4.45, 48.65], [-3.0, 48.82], [-2.0, 48.65],
  [-1.5, 48.65], [-1.6, 49.3], [-1.9, 49.7], [-1.25, 49.65], [-1.1, 49.35], [0.2, 49.4], [0.1, 49.7], [1.4, 50.1],
];

export const CONTOUR_CORSE = [[9.4, 43.0], [9.55, 42.1], [9.2, 41.37], [8.6, 41.7], [8.7, 42.6]];

export const VILLES = [
  { nom: 'Paris', latitude: 48.8566, longitude: 2.3522 },
  { nom: 'Lille', latitude: 50.6292, longitude: 3.0573 },
  { nom: 'Strasbourg', latitude: 48.5734, longitude: 7.7521 },
  { nom: 'Brest', latitude: 48.3904, longitude: -4.4861 },
  { nom: 'Nantes', latitude: 47.2184, longitude: -1.5536 },
  { nom: 'Lyon', latitude: 45.764, longitude: 4.8357 },
  { nom: 'Bordeaux', latitude: 44.8378, longitude: -0.5792 },
  { nom: 'Toulouse', latitude: 43.6047, longitude: 1.4442 },
  { nom: 'Marseille', latitude: 43.2965, longitude: 5.3698 },
];

function degres(valeur, positif, negatif) {
  return `${nombre(Math.abs(valeur), 4)}° ${valeur >= 0 ? positif : negatif}`;
}

function metres(valeur) {
  return `${nombre(Math.round(valeur), 0)} m`;
}

function creerCoordonnees(zone, options) {
  const largeur = 560;
  const hauteur = 520;
  const contour = CONTOUR_FRANCE.map(([longitude, latitude]) => versLambert93(latitude, longitude));
  const corse = CONTOUR_CORSE.map(([longitude, latitude]) => versLambert93(latitude, longitude));
  const vue = cadrage([...contour, ...corse], largeur, hauteur, 24);
  const villes = VILLES.map((ville) => ({ ...ville, lambert: versLambert93(ville.latitude, ville.longitude) }));
  const identifiant = identifiantUnique('coordonnees');
  const affichage = { graticule: true, quadrillage: false };
  let mode = ['lire', 'distance', 'piege'].includes(options.mode) ? options.mode : 'lire';
  let marqueur = villes[0].lambert;
  let selection = [villes[0], villes.at(-1)];

  const barre = commandes(zone);
  choix(barre, {
    options: [
      { valeur: 'lire', texte: 'Lire les coordonnées' },
      { valeur: 'distance', texte: 'Mesurer une distance' },
      { valeur: 'piege', texte: 'Le piège du mélange' },
    ],
    valeur: mode,
    auChangement: (valeur) => {
      mode = valeur;
      dessinerDessus();
    },
  });
  const legende = html('div', { classe: 'anim-legende-series' }, zone);
  for (const [cle, texte, teinte] of [['graticule', 'Méridiens et parallèles (tous les 1°)', 'var(--ansi-magenta)'], ['quadrillage', 'Quadrillage Lambert 93 (100 km)', 'var(--ansi-vert)']]) {
    const element = html('button', { type: 'button', classe: `anim-serie${affichage[cle] ? ' actif' : ''}`, style: `--serie: ${teinte}` }, legende);
    html('span', { classe: 'anim-serie-pastille' }, element);
    html('span', { texte }, element);
    element.addEventListener('click', () => {
      affichage[cle] = !affichage[cle];
      marquerActif(element, affichage[cle]);
      dessinerFond();
    });
  }

  const dessin = creerSvg(zone, largeur, hauteur, 'coord-svg');
  const defs = svg('defs', {}, dessin);
  const decoupe = svg('clipPath', { id: `${identifiant}-cadre` }, defs);
  svg('rect', { x: 0, y: 0, width: largeur, height: hauteur, rx: 10 }, decoupe);
  const marqueurFleche = svg('marker', { id: `${identifiant}-fleche`, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  svg('path', { d: 'M0,0 L10,5 L0,10 z', classe: 'coord-pointe' }, marqueurFleche);
  const fond = svg('g', {}, dessin);
  const dessus = svg('g', {}, dessin);
  const capture = svg('rect', { x: 0, y: 0, width: largeur, height: hauteur, classe: 'coord-capture' }, dessin);
  glisser(dessin, capture, (point) => {
    marqueur = vue.depuisSvg({ x: Math.min(largeur - 4, Math.max(4, point.x)), y: Math.min(hauteur - 4, Math.max(4, point.y)) });
    dessinerDessus();
  }, { nom: 'Point de la carte', position: () => enSvg(marqueur) });
  const fiches = html('div', { classe: 'coord-fiches' }, zone);
  const texte = info(zone);

  const enSvg = (point) => vue.versSvg(point);
  const chemin = (points, ferme = true) => `M${points.map((point) => {
    const { x, y } = enSvg(point);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' L')}${ferme ? ' Z' : ''}`;

  function dessinerFond() {
    fond.replaceChildren();
    svg('rect', { x: 0, y: 0, width: largeur, height: hauteur, rx: 10, classe: 'coord-mer' }, fond);
    const grilles = svg('g', { 'clip-path': `url(#${identifiant}-cadre)` }, fond);
    if (affichage.quadrillage) {
      for (let x = 0; x <= 1300000; x += 100000) svg('path', { d: chemin([{ x, y: 6000000 }, { x, y: 7200000 }], false), classe: 'coord-quadrillage' }, grilles);
      for (let y = 6000000; y <= 7200000; y += 100000) svg('path', { d: chemin([{ x: 0, y }, { x: 1300000, y }], false), classe: 'coord-quadrillage' }, grilles);
    }
    if (affichage.graticule) {
      for (let latitude = 41; latitude <= 52; latitude += 1) {
        const points = [];
        for (let longitude = -7; longitude <= 11; longitude += 0.5) points.push(versLambert93(latitude, longitude));
        svg('path', { d: chemin(points, false), classe: 'coord-graticule' }, grilles);
      }
      for (let longitude = -6; longitude <= 10; longitude += 1) {
        const points = [];
        for (let latitude = 40.5; latitude <= 52; latitude += 0.5) points.push(versLambert93(latitude, longitude));
        svg('path', { d: chemin(points, false), classe: `coord-graticule${longitude === LAMBERT93.longitude0 ? ' coord-meridien-central' : ''}` }, grilles);
      }
    }
    svg('path', { d: chemin(contour), classe: 'coord-terre' }, fond);
    svg('path', { d: chemin(corse), classe: 'coord-terre' }, fond);
  }

  function dessinerDessus() {
    dessus.replaceChildren();
    capture.style.display = mode === 'lire' ? '' : 'none';
    if (mode === 'lire') dessinerLecture();
    else if (mode === 'distance') dessinerDistance();
    else dessinerPiege();
  }

  function dessinerVilles(cliquables) {
    for (const ville of villes) {
      const { x, y } = enSvg(ville.lambert);
      const choisie = cliquables && selection.includes(ville);
      const groupe = svg('g', { classe: `coord-ville${cliquables ? ' cliquable' : ''}${choisie ? ' choisie' : ''}` }, dessus);
      svg('circle', { cx: x, cy: y, r: 4.5, classe: 'coord-ville-point' }, groupe);
      svg('text', { x: x + 7, y: y - 6, classe: 'coord-ville-nom', texte: ville.nom }, groupe);
      if (cliquables) {
        const zoneClic = svg('circle', { cx: x, cy: y, r: 16, classe: 'coord-zone-clic' }, groupe);
        cliquable(zoneClic, () => choisirVille(ville), ville.nom);
      }
    }
  }

  function dessinerLecture() {
    dessinerVilles(false);
    const { x, y } = enSvg(marqueur);
    svg('line', { x1: 0, x2: x, y1: y, y2: y, classe: 'anim-repere' }, dessus);
    svg('line', { x1: x, x2: x, y1: y, y2: hauteur, classe: 'anim-repere' }, dessus);
    svg('text', { x: 6, y: y - 5, classe: 'coord-axe-texte', texte: `Y = ${nombre(marqueur.y / 1000, 0)} km` }, dessus);
    svg('text', { x: Math.min(x + 5, largeur - 100), y: hauteur - 8, classe: 'coord-axe-texte', texte: `X = ${nombre(marqueur.x / 1000, 0)} km` }, dessus);
    svg('circle', { cx: x, cy: y, r: 12, classe: 'coord-marqueur-halo' }, dessus);
    svg('circle', { cx: x, cy: y, r: 6, classe: 'anim-poignee' }, dessus);
    const geographique = depuisLambert93(marqueur.x, marqueur.y);
    const proche = villes.map((ville) => ({ ville, distance: distanceKm(ville.lambert, marqueur) })).sort((a, b) => a.distance - b.distance)[0];
    remplirFiches([
      { titre: 'WGS 84 · EPSG:4326', sous: 'coordonnées géographiques (GPS)', lignes: [`latitude ${degres(geographique.latitude, 'N', 'S')}`, `longitude ${degres(geographique.longitude, 'E', 'O')}`], unite: 'en degrés', classe: 'coord-fiche-degres' },
      { titre: 'Lambert 93 · EPSG:2154', sous: 'coordonnées projetées (France)', lignes: [`X = ${metres(marqueur.x)}`, `Y = ${metres(marqueur.y)}`], unite: 'en mètres', classe: 'coord-fiche-metres' },
    ]);
    texte.innerHTML = `Fais glisser le point sur la carte : il est à <strong>${nombre(proche.distance, 0)} km</strong> de ${proche.ville.nom}. Un même lieu s’écrit de deux façons : en degrés sur le globe, en mètres sur la carte aplatie. Le méridien en gras (3° E) est le centre du Lambert 93, où X = 700 000 m.`;
  }

  function choisirVille(ville) {
    selection = selection.length === 1 && selection[0] !== ville ? [selection[0], ville] : [ville];
    dessinerDessus();
  }

  function dessinerDistance() {
    if (selection.length === 2) {
      const [a, b] = selection.map((ville) => enSvg(ville.lambert));
      svg('path', { d: `M${a.x},${a.y} L${b.x},${a.y} L${b.x},${b.y}`, classe: 'coord-pythagore' }, dessus);
      svg('line', { x1: a.x, x2: b.x, y1: a.y, y2: b.y, classe: 'coord-trajet' }, dessus);
    }
    dessinerVilles(true);
    if (selection.length < 2) {
      remplirFiches([]);
      texte.innerHTML = `Départ : <strong>${selection[0].nom}</strong>. Clique une deuxième ville.`;
      return;
    }
    const [a, b] = selection;
    const km = distanceKm(a.lambert, b.lambert);
    const latitudeMoyenne = (a.latitude + b.latitude) / 2;
    remplirFiches([
      { titre: 'En mètres (Lambert 93)', sous: 'on calcule directement', lignes: [`ΔX = ${metres(Math.abs(b.lambert.x - a.lambert.x))}`, `ΔY = ${metres(Math.abs(b.lambert.y - a.lambert.y))}`, `√(ΔX² + ΔY²) ≈ ${nombre(km, 0)} km`], unite: 'Pythagore suffit', classe: 'coord-fiche-metres' },
      { titre: 'En degrés (WGS 84)', sous: 'impossible à combiner tel quel', lignes: [`Δlatitude = ${nombre(Math.abs(b.latitude - a.latitude), 2)}°`, `Δlongitude = ${nombre(Math.abs(b.longitude - a.longitude), 2)}°`, `1° de longitude ≈ ${nombre(kmParDegreLongitude(latitudeMoyenne), 0)} km ici`], unite: 'mais 1° de latitude ≈ 111 km', classe: 'coord-fiche-degres' },
    ]);
    texte.innerHTML = `<strong>${a.nom} → ${b.nom} : ${nombre(km, 0)} km</strong> à vol d’oiseau. Clique une ville pour un nouveau départ. Le Lambert 93 est en mètres : une distance se calcule directement. En degrés, c’est impossible tel quel, car un degré de longitude n’a pas la même longueur partout.`;
  }

  function dessinerPiege() {
    dessinerVilles(false);
    const paris = villes[0];
    const depart = enSvg(paris.lambert);
    const lu = { x: paris.longitude, y: paris.latitude };
    const bord = pointAuBord(depart, enSvg(lu), largeur, hauteur, 18);
    const geographique = depuisLambert93(lu.x, lu.y);
    const kilometres = distanceKm(paris.lambert, lu);
    svg('path', { d: `M${depart.x},${depart.y} L${bord.x},${bord.y}`, classe: 'coord-fleche-piege', 'marker-end': `url(#${identifiant}-fleche)` }, dessus);
    svg('rect', { x: depart.x - 9, y: depart.y - 9, width: 18, height: 18, rx: 3, classe: 'coord-couche-bonne' }, dessus);
    const perdue = svg('rect', { x: depart.x - 9, y: depart.y - 9, width: 18, height: 18, rx: 3, classe: 'coord-couche-perdue' }, dessus);
    attendre(perdue, 60).then(() => {
      perdue.style.transform = `translate(${(bord.x - depart.x).toFixed(1)}px, ${(bord.y - depart.y).toFixed(1)}px)`;
      perdue.style.opacity = '0.15';
    }).catch(() => {});
    svg('text', { x: Math.min(bord.x + 14, largeur - 200), y: bord.y - 8, classe: 'coord-texte-piege', texte: `encore ${nombre(kilometres, 0)} km par là…` }, dessus);
    remplirFiches([
      { titre: 'Bien déclarée', sous: 'BATIMENT en EPSG:2154', lignes: [`X = ${metres(paris.lambert.x)}`, `Y = ${metres(paris.lambert.y)}`], unite: 'tombe sur Paris', classe: 'coord-fiche-metres' },
      { titre: 'Mal déclarée', sous: 'des degrés lus comme des mètres', lignes: [`X = ${nombre(lu.x, 4)} m`, `Y = ${nombre(lu.y, 4)} m`], unite: 'tombe près de l’origine du Lambert 93', classe: 'coord-fiche-erreur' },
    ]);
    texte.innerHTML = `Une couche en degrés (2,35 ; 48,86) ouverte comme si c’était du Lambert 93 est placée à 2 m et 49 m de l’origine du système : à <strong>${nombre(kilometres, 0)} km</strong> de Paris, en plein océan Atlantique au large de l’Afrique (latitude ${nombre(geographique.latitude, 1)}°, longitude ${nombre(geographique.longitude, 1)}°). D’où la règle : tout doit être en <strong>EPSG:2154</strong>, à vérifier en bas à droite de QGIS.`;
  }

  function remplirFiches(liste) {
    fiches.replaceChildren();
    for (const fiche of liste) {
      const carte = html('div', { classe: `coord-fiche ${fiche.classe}` }, fiches);
      html('strong', { texte: fiche.titre }, carte);
      html('small', { texte: fiche.sous }, carte);
      for (const ligne of fiche.lignes) html('code', { texte: ligne }, carte);
      html('span', { classe: 'coord-unite', texte: fiche.unite }, carte);
    }
  }

  dessinerFond();
  dessinerDessus();
}

export const FICHIERS_SHAPEFILE = [
  { extension: 'shp', role: 'les formes' },
  { extension: 'shx', role: 'l’index des formes' },
  { extension: 'dbf', role: 'la table des attributs' },
  { extension: 'prj', role: 'le système de coordonnées' },
  { extension: 'cpg', role: 'l’encodage des caractères' },
];

const RAISONS_BLOQUANTES = {
  shp: 'sans .shp, il n’y a plus aucune forme',
  shx: 'sans .shx, QGIS ne retrouve plus les formes dans le .shp',
  dbf: 'sans .dbf, la table des attributs a disparu',
};

export function etatShapefile(presents) {
  const a = (extension) => presents.includes(extension);
  const raisons = Object.keys(RAISONS_BLOQUANTES).filter((extension) => !a(extension)).map((extension) => RAISONS_BLOQUANTES[extension]);
  if (raisons.length) return { ouvrable: false, systeme: null, accents: false, raisons };
  return { ouvrable: true, systeme: a('prj') ? 'EPSG:2154' : null, accents: a('cpg'), raisons: [] };
}

const WINDOWS_1252 = {
  0x80: '€', 0x82: '‚', 0x83: 'ƒ', 0x84: '„', 0x85: '…', 0x86: '†', 0x87: '‡', 0x88: 'ˆ', 0x89: '‰', 0x8a: 'Š', 0x8b: '‹', 0x8c: 'Œ', 0x8e: 'Ž',
  0x91: '‘', 0x92: '’', 0x93: '“', 0x94: '”', 0x95: '•', 0x96: '–', 0x97: '—', 0x98: '˜', 0x99: '™', 0x9a: 'š', 0x9b: '›', 0x9c: 'œ', 0x9e: 'ž', 0x9f: 'Ÿ',
};

export function mojibake(texte) {
  return [...new TextEncoder().encode(String(texte))].map((octet) => WINDOWS_1252[octet] ?? String.fromCharCode(octet)).join('');
}

export const BATIMENTS_SHAPEFILE = [
  { nom: 'Hôtel de Ville', usage: 'Administratif', forme: [[30, 30], [78, 26], [80, 60], [32, 64]] },
  { nom: 'Église Saint-Eustache', usage: 'Religieux', forme: [[100, 20], [150, 18], [152, 48], [102, 52]] },
  { nom: 'Forum des Halles', usage: 'Équipement commercial', forme: [[96, 70], [170, 66], [172, 100], [98, 104]] },
];

function creerShapefile(zone) {
  const presents = new Set(FICHIERS_SHAPEFILE.map(({ extension }) => extension));

  const fichiers = html('div', { classe: 'shp-fichiers' }, zone);
  const boutons = FICHIERS_SHAPEFILE.map((fichier) => {
    const element = html('button', { type: 'button', classe: 'shp-fichier', 'aria-pressed': 'true' }, fichiers);
    html('span', { classe: 'shp-fichier-icone', texte: `.${fichier.extension}` }, element);
    html('span', { classe: 'shp-fichier-nom', texte: `BATIMENT.${fichier.extension}` }, element);
    html('small', { texte: fichier.role }, element);
    element.addEventListener('click', () => {
      if (presents.has(fichier.extension)) presents.delete(fichier.extension);
      else presents.add(fichier.extension);
      mettreAJour();
    });
    return { fichier, element };
  });
  const barre = commandes(zone);
  bouton(barre, 'Remettre les 5 fichiers', () => {
    for (const { extension } of FICHIERS_SHAPEFILE) presents.add(extension);
    mettreAJour();
  });
  html('span', { classe: 'chrono-vitesse', texte: 'Clique un fichier pour l’enlever du dossier.' }, barre);

  const fenetre = html('div', { classe: 'shp-fenetre' }, zone);
  const titre = html('div', { classe: 'shp-fenetre-titre' }, fenetre);
  html('span', { classe: 'shp-pastilles', 'aria-hidden': 'true' }, titre);
  html('span', { texte: 'QGIS · BATIMENT' }, titre);
  const contenu = html('div', { classe: 'shp-fenetre-contenu' }, fenetre);
  const carte = creerSvg(contenu, 200, 120, 'shp-carte');
  const table = html('div', { classe: 'shp-table' }, contenu);
  const statut = html('div', { classe: 'shp-statut' }, fenetre);
  const etatTexte = html('span', {}, statut);
  const systeme = html('span', { classe: 'shp-systeme' }, statut);
  const message = info(zone);

  function mettreAJour() {
    for (const { fichier, element } of boutons) {
      const present = presents.has(fichier.extension);
      element.classList.toggle('absent', !present);
      element.setAttribute('aria-pressed', String(present));
    }
    const etat = etatShapefile([...presents]);
    carte.replaceChildren();
    table.replaceChildren();
    contenu.classList.remove('anim-apparait');
    void contenu.offsetWidth;
    contenu.classList.add('anim-apparait');
    svg('rect', { x: 0, y: 0, width: 200, height: 120, rx: 6, classe: 'shp-fond' }, carte);
    if (!etat.ouvrable) {
      svg('text', { x: 100, y: 58, 'text-anchor': 'middle', classe: 'shp-croix', texte: '✕' }, carte);
      svg('text', { x: 100, y: 84, 'text-anchor': 'middle', classe: 'shp-carte-texte', texte: 'Couche invalide' }, carte);
      html('p', { classe: 'shp-vide', texte: 'Aucune donnée à afficher.' }, table);
      etatTexte.textContent = 'Impossible d’ouvrir la couche';
      systeme.textContent = 'EPSG : —';
      systeme.classList.add('inconnu');
      message.innerHTML = `<span class="anim-alerte">Couche inutilisable :</span> ${etat.raisons.join(' ; ')}. Les fichiers d’une couche vont toujours ensemble.`;
      return;
    }
    const decale = !etat.systeme;
    const groupe = svg('g', { classe: decale ? 'shp-decale' : '' }, carte);
    for (const batiment of BATIMENTS_SHAPEFILE) {
      if (decale) svg('polygon', { points: batiment.forme.map((point) => point.join(',')).join(' '), classe: 'shp-fantome' }, carte);
      svg('polygon', { points: batiment.forme.map((point) => point.join(',')).join(' '), classe: 'shp-batiment' }, groupe);
    }
    if (decale) svg('text', { x: 186, y: 112, 'text-anchor': 'end', classe: 'shp-carte-texte', texte: 'bien placée ?' }, carte);
    const tableau = html('table', { classe: 'anim-tableau' }, table);
    const entete = html('tr', {}, html('thead', {}, tableau));
    html('th', { texte: 'nom' }, entete);
    html('th', { texte: 'usage' }, entete);
    const corps = html('tbody', {}, tableau);
    for (const batiment of BATIMENTS_SHAPEFILE) {
      const ligne = html('tr', {}, corps);
      for (const valeur of [batiment.nom, batiment.usage]) {
        html('td', { classe: etat.accents ? '' : 'shp-casse', texte: etat.accents ? valeur : mojibake(valeur) }, ligne);
      }
    }
    etatTexte.textContent = `${BATIMENTS_SHAPEFILE.length} entités`;
    systeme.textContent = etat.systeme ? etat.systeme : 'EPSG : ?';
    systeme.classList.toggle('inconnu', decale);
    const remarques = [];
    if (decale) remarques.push('<strong>sans .prj</strong>, QGIS ne sait pas dans quel système sont les coordonnées : la couche risque d’être décalée par rapport aux autres');
    if (!etat.accents) remarques.push('<strong>sans .cpg</strong>, QGIS ne sait pas lire les caractères : les accents de la table deviennent illisibles');
    message.innerHTML = remarques.length
      ? `La couche s’ouvre, mais ${remarques.join(' ; et ')}.`
      : '<strong>Les 5 fichiers sont là :</strong> les formes, leur index, la table, le système (EPSG:2154) et les accents sont corrects.';
  }

  mettreAJour();
}

export const animationsSig = {
  couches: {
    titre: 'Les couches dans QGIS',
    consigne: 'Écarte les couches pour voir l’empilement, allume ou éteins-les, change leur ordre avec ▲ ▼ et clique un objet pour lire ses attributs.',
    creer: creerCouches,
  },
  shapefile: {
    titre: 'Un Shapefile, cinq fichiers',
    consigne: 'Enlève un fichier du dossier et regarde ce que QGIS en fait.',
    creer: creerShapefile,
  },
  coordonnees: {
    titre: 'Degrés ou mètres ? Le Lambert 93',
    consigne: 'Déplace le point, mesure une distance entre deux villes, puis découvre ce qui arrive quand on mélange deux systèmes.',
    creer: creerCoordonnees,
  },
};
