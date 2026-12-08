import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { dessinerMenu, dessinerProgressionGlobale } from '../js/menu.js';
import { sectionsDeChapitres, trierParSection } from '../js/parcours.js';

const chapitre = {
  cle: 'rust/01-bases',
  domaine: 'rust',
  exercices: [{ id: 'a' }, { id: 'b' }],
};

describe('progression de l’entête', () => {
  it('sépare le mot « exercices » pour pouvoir le cacher sur téléphone', () => {
    const conteneur = { innerHTML: '' };
    dessinerProgressionGlobale(conteneur, [chapitre], { exercices: { 'rust/01-bases/a': { reussi: true } }, quiz: {} });
    assert.match(conteneur.innerHTML, /<span>1 \/ 2<span class="mot-exercices"> exercices<\/span><\/span>/);
  });

  it('reste vide sans chapitre', () => {
    const conteneur = { innerHTML: 'ancien' };
    dessinerProgressionGlobale(conteneur, [], { exercices: {}, quiz: {} });
    assert.equal(conteneur.innerHTML, '');
  });
});

describe('sections des examens blancs', () => {
  const sujets = [
    { cle: 'combinatoire/01-a', domaine: 'combinatoire', titre: 'Combi 1', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
    { cle: 'maths/17-a', domaine: 'maths', titre: 'Maths 1', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
    { cle: 'maths/18-b', domaine: 'maths', titre: 'Maths 2', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
  ];

  it('range les sujets par grande matière, maths en premier', () => {
    const tries = trierParSection(sujets);
    assert.deepEqual(tries.map((sujet) => sujet.cle), ['maths/17-a', 'maths/18-b', 'combinatoire/01-a']);
    assert.deepEqual(sectionsDeChapitres(tries).map((section) => [section.titre, section.chapitres.length]), [['Maths', 2], ['Combinatoire et complexité', 1]]);
  });

  it('affiche un titre de section dans le menu, numéros continus', () => {
    const conteneur = { innerHTML: '' };
    const progression = { exercices: {}, quiz: {} };
    dessinerMenu(conteneur, trierParSection(sujets), progression, new Set(), '', 'examens-blancs', { sections: true });
    assert.match(conteneur.innerHTML, /<p class="section-menu">Maths<\/p>[\s\S]*Maths 2[\s\S]*<p class="section-menu">Combinatoire et complexité<\/p>[\s\S]*<span class="numero">03<\/span>/);
    dessinerMenu(conteneur, sujets, progression, new Set(), '', 'examens-blancs');
    assert.doesNotMatch(conteneur.innerHTML, /section-menu/);
  });

  it('range les sujets d’un même examen dans une sous-section, après les sujets sans examen', () => {
    const avecExamens = [
      { cle: 'python/08-b', domaine: 'python', titre: 'Python B', examen: 'Partiel 1', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
      { cle: 'maths/17-a', domaine: 'maths', titre: 'Maths 1', examen: 'Partiel 1', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
      { cle: 'maths/30-c', domaine: 'maths', titre: 'Maths 3', examen: 'Partiel 10', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
      { cle: 'maths/20-d', domaine: 'maths', titre: 'Maths 4', examen: 'Partiel 2', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
      { cle: 'maths/01-x', domaine: 'maths', titre: 'Maths 0', matieres: ['examens-blancs'], exercices: [], nombreQuestions: 0 },
    ];
    const tries = trierParSection(avecExamens);
    assert.deepEqual(tries.map((sujet) => sujet.cle), ['maths/01-x', 'maths/17-a', 'maths/20-d', 'maths/30-c', 'python/08-b']);
    const sections = sectionsDeChapitres(tries);
    assert.deepEqual(sections.map((section) => [section.titre, section.parties.map((partie) => [partie.titre, partie.chapitres.length])]), [
      ['Maths', [[null, 1], ['Partiel 1', 1], ['Partiel 2', 1], ['Partiel 10', 1]]],
      ['Scripting Python', [['Partiel 1', 1]]],
    ]);
    const conteneur = { innerHTML: '' };
    dessinerMenu(conteneur, tries, { exercices: {}, quiz: {} }, new Set(), '', 'examens-blancs', { sections: true });
    assert.match(conteneur.innerHTML, /<p class="section-menu">Scripting Python<\/p><p class="sous-section-menu">Partiel 1<\/p>[\s\S]*Python B/);
    assert.equal((conteneur.innerHTML.match(/sous-section-menu/g) ?? []).length, 4);
  });
});
