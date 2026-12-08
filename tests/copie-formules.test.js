import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { formuleParente, remplacerFormules, texteDeFormule } from '../js/copie-formules.js';

function creerZone(formules) {
  const remplacements = [];
  const ownerDocument = { createTextNode: (texte) => ({ texte }) };
  const elements = formules.map(({ tex, enBloc }) => {
    const parent = { classList: { contains: (nom) => enBloc && nom === 'katex-display' }, nom: enBloc ? 'bloc' : 'ligne' };
    const formule = {
      parentElement: parent,
      querySelector: () => (tex === null ? null : { textContent: tex }),
    };
    const cible = enBloc ? parent : formule;
    cible.replaceWith = (noeud) => remplacements.push(noeud.texte);
    return formule;
  });
  return { zone: { ownerDocument, querySelectorAll: () => elements }, remplacements };
}

describe('copie des formules', () => {
  it('écrit une formule en ligne entre $', () => {
    assert.equal(texteDeFormule('E=\\{1,2,3\\}'), '$E=\\{1,2,3\\}$');
  });

  it('écrit une formule en bloc entre $$ sans espaces autour', () => {
    assert.equal(texteDeFormule('  \\sum_{k=1}^{n} k \n', true), '$$\\sum_{k=1}^{n} k$$');
  });

  it('remplace chaque formule par son texte LaTeX', () => {
    const { zone, remplacements } = creerZone([
      { tex: 'E=\\{1,2,3\\}', enBloc: false },
      { tex: 'x^2', enBloc: true },
    ]);
    assert.equal(remplacerFormules(zone), 2);
    assert.deepEqual(remplacements, ['$E=\\{1,2,3\\}$', '$$x^2$$']);
  });

  it('laisse une formule sans source LaTeX', () => {
    const { zone, remplacements } = creerZone([{ tex: null, enBloc: false }]);
    assert.equal(remplacerFormules(zone), 0);
    assert.deepEqual(remplacements, []);
  });

  it('trouve la formule qui contient un morceau sélectionné', () => {
    const bloc = { id: 'bloc' };
    const formule = { id: 'formule' };
    const element = {
      nodeType: 1,
      closest: (selecteur) => (selecteur === '.katex-display' ? null : formule),
    };
    assert.equal(formuleParente({ nodeType: 3, parentElement: element }), formule);
    const dansUnBloc = { nodeType: 1, closest: (selecteur) => (selecteur === '.katex-display' ? bloc : formule) };
    assert.equal(formuleParente(dansUnBloc), bloc);
    assert.equal(formuleParente(null), null);
  });
});
