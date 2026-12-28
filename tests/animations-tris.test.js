import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CODE_PARTITION, CODES_RECHERCHES, CODES_TRIS, SIMULATIONS_RECHERCHES, SIMULATIONS_TRIS, simulerPartition } from '../js/animations/tris.js';

const TABLEAUX = [[6, 3, 8, 2, 5], [1, 2, 3, 4], [5, 4, 3, 2, 1], [3, 1, 3, 2, 1, 3], [2, 1], [7], [4, 4, 4]];
const croissant = (a, b) => a - b;

function verifierEtapes(etapes, code, nom) {
  for (const { ligne, texte, scene } of etapes) {
    assert.ok(ligne >= 1 && ligne <= code.length, `${nom} : ligne ${ligne}`);
    assert.ok(texte.length > 0, nom);
    for (const [cle, indice] of Object.entries(scene.curseurs ?? {})) assert.ok(indice >= 0 && indice <= scene.valeurs.length, `${nom} : ${cle} = ${indice}`);
  }
}

describe('animations des tris', () => {
  for (const [algo, simuler] of Object.entries(SIMULATIONS_TRIS)) {
    it(`${algo} : trie chaque tableau et ne perd aucune valeur en route`, () => {
      for (const depart of TABLEAUX) {
        const etapes = simuler(depart);
        const nom = `${algo} ${depart}`;
        verifierEtapes(etapes, CODES_TRIS[algo], nom);
        assert.deepEqual(etapes[0].scene.valeurs, depart, nom);
        assert.deepEqual(etapes.at(-1).scene.valeurs, [...depart].sort(croissant), nom);
        assert.equal(etapes.at(-1).scene.tries.length, depart.length, nom);
      }
    });
  }

  it('compte comme dans le cours', () => {
    const fin = (algo, valeurs) => SIMULATIONS_TRIS[algo](valeurs).at(-1).texte;
    assert.equal(fin('selection', [6, 3, 8, 2, 5]), 'Trié : 10 comparaisons et 2 échanges.');
    assert.equal(fin('bulles', [1, 2, 3, 4, 5]), 'Trié : 4 comparaisons et 0 échange.');
    assert.equal(fin('bulles', [5, 4, 3, 2, 1]), 'Trié : 10 comparaisons et 10 échanges.');
    assert.equal(fin('insertion', [5, 4, 3, 2, 1]), 'Trié : 10 comparaisons et 10 décalages, sans aucun échange.');
  });

  it('garde les cases marquées triées à leur place définitive', () => {
    for (const algo of ['selection', 'bulles', 'rapide']) {
      for (const depart of TABLEAUX) {
        const trie = [...depart].sort(croissant);
        for (const { scene } of SIMULATIONS_TRIS[algo](depart)) for (const i of scene.tries ?? []) assert.equal(scene.valeurs[i], trie[i], `${algo} ${depart} case ${i}`);
      }
    }
  });
});

describe('animation de la partition', () => {
  it('refait l’exemple du cours', () => {
    const etapes = simulerPartition([7, 3, 9, 2, 5, 8], 4);
    verifierEtapes(etapes, CODE_PARTITION, 'partition');
    assert.deepEqual(etapes.at(-1).scene.valeurs, [3, 2, 5, 7, 8, 9]);
    assert.match(etapes.at(-1).texte, /renvoie \*\*2\*\*, après 5 comparaisons/);
  });

  it('sépare les petits des autres pour chaque pivot', () => {
    for (const depart of TABLEAUX) {
      for (let pivot = 0; pivot < depart.length; pivot += 1) {
        const { valeurs, pivot: place } = simulerPartition(depart, pivot).at(-1).scene;
        assert.equal(valeurs[place], depart[pivot]);
        assert.ok(valeurs.slice(0, place).every((valeur) => valeur < valeurs[place]));
        assert.ok(valeurs.slice(place + 1).every((valeur) => valeur >= valeurs[place]));
      }
    }
  });
});

describe('animations des recherches', () => {
  const trie = [2, 5, 8, 12, 16, 23, 38];

  it('renvoient la bonne position, ou -1', () => {
    for (const [mode, simuler] of Object.entries(SIMULATIONS_RECHERCHES)) {
      for (const cherchee of [...trie, 1, 13, 99]) {
        const etapes = simuler(trie, cherchee);
        verifierEtapes(etapes, CODES_RECHERCHES[mode], mode);
        assert.ok(etapes.at(-1).texte.includes(`on renvoie **${trie.indexOf(cherchee)}**`), `${mode} ${cherchee} : ${etapes.at(-1).texte}`);
      }
    }
  });
});
