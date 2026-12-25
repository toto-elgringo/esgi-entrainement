import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bornerLargeur, choixPanneau, compterFiches, estMatiereFiches, fichesVoisines, sectionDeFiche, sectionsFiches } from '../js/fiches.js';
import { problemesFiche } from '../js/reponses/validation.js';

const matieres = [
  { id: 'informatique', titre: 'Maths pour l’informatique' },
  { id: 'big-data', titre: 'Maths pour le big data' },
  { id: 'examens-blancs', titre: 'Examens blancs' },
  { id: 'fiches', titre: 'Fiches de révision' },
  { id: 'rust', titre: 'Rust' },
];

const chapitres = [
  { cle: 'maths/01-a', matieres: ['informatique'], fiche: true },
  { cle: 'maths/04-commun', matieres: ['informatique', 'big-data'], fiche: true },
  { cle: 'maths/06-b', matieres: ['big-data'], fiche: true },
  { cle: 'maths/07-sans', matieres: ['big-data'] },
  { cle: 'maths/17-examen', matieres: ['examens-blancs'], fiche: true },
  { cle: 'rust/01-sans', matieres: ['rust'] },
];

const sections = sectionsFiches(matieres, chapitres);

describe('fiches de révision', () => {
  it('range les fiches par matière, sans les examens blancs ni les matières vides', () => {
    assert.deepEqual(sections.map((section) => [section.matiere, section.chapitres.map((chapitre) => chapitre.cle)]), [
      ['informatique', ['maths/01-a', 'maths/04-commun']],
      ['big-data', ['maths/04-commun', 'maths/06-b']],
    ]);
    assert.equal(sections[0].titre, 'Maths pour l’informatique');
  });

  it('compte une fiche commune à deux matières une seule fois', () => {
    assert.equal(compterFiches(sections), 3);
  });

  it('reconnaît la matière des fiches', () => {
    assert.equal(estMatiereFiches('fiches'), true);
    assert.equal(estMatiereFiches('rust'), false);
  });

  it('trouve la section d’une fiche en préférant la matière demandée', () => {
    assert.equal(sectionDeFiche(sections, 'maths/04-commun').matiere, 'informatique');
    assert.equal(sectionDeFiche(sections, 'maths/04-commun', 'big-data').matiere, 'big-data');
    assert.equal(sectionDeFiche(sections, 'maths/06-b', 'informatique').matiere, 'big-data');
    assert.equal(sectionDeFiche(sections, 'rust/01-sans'), null);
  });

  it('donne les fiches voisines dans la même matière', () => {
    const { precedente, suivante, section } = fichesVoisines(sections, 'maths/04-commun', 'big-data');
    assert.equal(section.matiere, 'big-data');
    assert.equal(precedente, null);
    assert.equal(suivante.cle, 'maths/06-b');
    assert.deepEqual(fichesVoisines(sections, 'absent'), { section: null, precedente: null, suivante: null });
  });

  it('garde le choix enregistré du panneau s’il existe encore', () => {
    assert.deepEqual(choixPanneau(sections, { matiere: 'big-data', cle: 'maths/06-b' }, chapitres[0], 'informatique'), { matiere: 'big-data', cle: 'maths/06-b' });
  });

  it('prend la fiche du cours ouvert quand rien n’est choisi', () => {
    assert.deepEqual(choixPanneau(sections, {}, chapitres[1], 'big-data'), { matiere: 'big-data', cle: 'maths/04-commun' });
    assert.deepEqual(choixPanneau(sections, { matiere: 'rust', cle: 'x' }, chapitres[2], null), { matiere: 'big-data', cle: 'maths/06-b' });
  });

  it('prend la première fiche de la matière sinon', () => {
    assert.deepEqual(choixPanneau(sections, {}, chapitres[3], 'big-data'), { matiere: 'big-data', cle: 'maths/04-commun' });
    assert.deepEqual(choixPanneau(sections, { matiere: 'big-data', cle: 'disparue' }, null, null), { matiere: 'big-data', cle: 'maths/04-commun' });
    assert.deepEqual(choixPanneau(sections, {}, null, 'rust'), { matiere: 'informatique', cle: 'maths/01-a' });
    assert.equal(choixPanneau([], {}, null, null), null);
  });

  it('borne la largeur du panneau', () => {
    assert.equal(bornerLargeur(null, 1600), 420);
    assert.equal(bornerLargeur(100, 1600), 280);
    assert.equal(bornerLargeur(1500, 1600), 960);
    assert.equal(bornerLargeur(512.4, 1600), 512);
    assert.equal(bornerLargeur(null, 500), 300);
    assert.equal(bornerLargeur(900, 400), 280);
  });
});

describe('vérification d’une fiche', () => {
  it('accepte une fiche correcte ou absente', () => {
    assert.deepEqual(problemesFiche('# Matrices\n\n## Formules\n\n$A^T$', { formules: true }), []);
    assert.deepEqual(problemesFiche(null), []);
  });

  it('signale une fiche vide, sans titre ou avec un « $ » ouvert', () => {
    assert.deepEqual(problemesFiche('  \n'), ['fiche.md vide']);
    assert.match(problemesFiche('## Formules')[0], /# Titre/);
    assert.match(problemesFiche('# T\n\n$x^2', { formules: true })[0], /pas fermé/);
    assert.deepEqual(problemesFiche('# T\n\nCoûte `$50`'), []);
  });
});

describe('menu des fiches', async () => {
  const { dessinerMenuFiches, lienFiche } = await import('../js/vues/menu-fiches.js');
  const chapitresMenu = [{ cle: 'maths/01-a', titre: 'Ensembles' }, { cle: 'maths/02-b', titre: 'Sommes <b>' }];

  it('dessine une section repliable par matière et marque la fiche ouverte', () => {
    const conteneur = { innerHTML: '' };
    dessinerMenuFiches(conteneur, [{ matiere: 'informatique', titre: 'Maths', chapitres: chapitresMenu }], new Set(['fiches:informatique']), lienFiche(chapitresMenu[1]));
    assert.match(conteneur.innerHTML, /chapitre-menu ouvert/);
    assert.match(conteneur.innerHTML, /data-chapitre="fiches:informatique"/);
    assert.match(conteneur.innerHTML, /<span class="compteur">2<\/span>/);
    assert.match(conteneur.innerHTML, /class="lien-menu actif" href="#\/fiche\/maths\/02-b" aria-current="page">Sommes &lt;b&gt;/);
  });

  it('prévient quand il n’y a aucune fiche', () => {
    const conteneur = { innerHTML: '' };
    dessinerMenuFiches(conteneur, [], new Set(), '');
    assert.match(conteneur.innerHTML, /Aucune fiche/);
  });
});
