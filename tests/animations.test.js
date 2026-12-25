import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { dureeLisible, FONCTIONS_CROISSANCE, repereDuree } from '../js/animations/combinatoire.js';
import { animationsDuCours, chargerFamille, FAMILLES, famillesUtiles, lireBloc, nomsDesAnimations, toutesLesAnimations } from '../js/animations/index.js';
import { aleatoire, echelle } from '../js/animations/outils.js';

const PROJET = fileURLToPath(new URL('..', import.meta.url));
const ANIMATIONS = await toutesLesAnimations();

describe('blocs d’animation du cours', () => {
  it('lit le nom de l’animation', () => {
    assert.deepEqual(lireBloc('croissance\n'), { nom: 'croissance', options: {} });
  });

  it('lit les options en nombres, booléens et textes', () => {
    assert.deepEqual(lireBloc('croissance\r\nn: 12\nauto: oui\ntitre: La course : épisode 2\n'), {
      nom: 'croissance',
      options: { n: 12, auto: true, titre: 'La course : épisode 2' },
    });
  });

  it('ignore les lignes vides et sans deux-points', () => {
    assert.deepEqual(lireBloc('\n  croissance  \n\nbizarre\n'), { nom: 'croissance', options: {} });
  });

  it('ne charge que les familles utiles, et rien pour un nom inconnu', () => {
    assert.deepEqual(famillesUtiles(['tri', 'recherche']), ['tris']);
    assert.deepEqual(famillesUtiles(['croissance', 'liste-chainee']), ['combinatoire', 'code']);
    assert.deepEqual(famillesUtiles(['inconnue']), []);
  });

  it('chaque famille annonce exactement ses animations et ses feuilles existent', async () => {
    for (const [famille, { noms, feuilles }] of Object.entries(FAMILLES)) {
      assert.deepEqual(Object.keys(await chargerFamille(famille)).sort(), [...noms].sort(), famille);
      for (const feuille of feuilles) await fs.access(path.join(PROJET, feuille));
    }
  });

  it('chaque animation citée dans un cours existe', async () => {
    const connues = new Set(nomsDesAnimations());
    const contenu = path.join(PROJET, 'contenu');
    const cours = (await fs.readdir(contenu, { recursive: true })).filter((chemin) => path.basename(chemin) === 'cours.md');
    assert.ok(cours.length > 50);
    let total = 0;
    for (const chemin of cours) {
      const noms = animationsDuCours(await fs.readFile(path.join(contenu, chemin), 'utf8'));
      total += noms.length;
      assert.deepEqual(noms.filter((nom) => !connues.has(nom)), [], chemin);
    }
    assert.ok(total > 20);
  });

  it('chaque animation a un titre et une fonction de création', () => {
    for (const [nom, animation] of Object.entries(ANIMATIONS)) {
      assert.equal(typeof animation.titre, 'string', nom);
      assert.equal(typeof animation.creer, 'function', nom);
    }
  });
});

describe('outils des animations', () => {
  it('le hasard avec graine est reproductible', () => {
    const a = aleatoire(42);
    const b = aleatoire(42);
    const tirages = [a(), a(), a()];
    assert.deepEqual(tirages, [b(), b(), b()]);
    assert.ok(tirages.every((valeur) => valeur >= 0 && valeur < 1));
  });

  it('une échelle convertit dans les deux sens', () => {
    const versX = echelle([0, 10], [100, 200]);
    assert.equal(versX(5), 150);
    assert.equal(versX.inverse(150), 5);
  });
});

describe('course des complexités', () => {
  const valeur = (cle, n) => FONCTIONS_CROISSANCE.find((fonction) => fonction.cle === cle).calculer(n);

  it('calcule les coûts à n = 10', () => {
    assert.equal(valeur('n2', 10), 100);
    assert.equal(valeur('2n', 10), 1024);
    assert.equal(valeur('fact', 10), 3628800);
  });

  it('écrit une durée dans la bonne unité', () => {
    assert.equal(dureeLisible(4e-7), '400 ns');
    assert.equal(dureeLisible(0.0012), '1,2 ms');
    assert.equal(dureeLisible(120), '2 min');
    assert.equal(dureeLisible(20 * 3.15e7), '20 ans');
  });

  it('compare une durée à un repère parlant', () => {
    assert.equal(repereDuree(1e-6), 'instantané');
    assert.equal(repereDuree(2.4e9), 'plus d’un an');
    assert.equal(repereDuree(1e20), 'plus que l’âge de l’Univers');
  });
});
