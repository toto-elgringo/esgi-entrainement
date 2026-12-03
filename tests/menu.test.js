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
});
