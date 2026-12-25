import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  abandonner, demarrer, depasse, ESSAIS_GARDES, etatChrono, formaterChrono, formaterDuree, lireChrono,
  meilleurEssai, mettreEnPause, supprimerEssai, tempsEcoule, terminer, texteDureeConseillee,
} from '../js/chrono.js';

describe('chrono des examens blancs', () => {
  it('lit un chrono absent ou abîmé comme arrêté', () => {
    assert.deepEqual(lireChrono(null), { cumul: 0, demarreLe: null, essais: [] });
    assert.deepEqual(lireChrono({ cumul: -5, demarreLe: 'x', essais: 3 }), { cumul: 0, demarreLe: null, essais: [] });
    assert.equal(etatChrono(null), 'arrete');
  });

  it('compte le temps en cours, en pause puis repris', () => {
    let chrono = demarrer(null, 1000);
    assert.equal(etatChrono(chrono), 'en-cours');
    assert.equal(tempsEcoule(chrono, 61000), 60000);
    chrono = mettreEnPause(chrono, 61000);
    assert.equal(etatChrono(chrono), 'en-pause');
    assert.equal(tempsEcoule(chrono, 999999), 60000);
    chrono = demarrer(chrono, 100000);
    assert.equal(tempsEcoule(chrono, 130000), 90000);
  });

  it('ne relance pas un chrono déjà lancé et ignore une pause sans chrono', () => {
    const chrono = demarrer(null, 1000);
    assert.equal(demarrer(chrono, 5000).demarreLe, 1000);
    assert.deepEqual(mettreEnPause(null, 5000), { cumul: 0, demarreLe: null, essais: [] });
  });

  it('ne compte jamais un temps négatif', () => {
    assert.equal(tempsEcoule({ cumul: 0, demarreLe: 5000, essais: [] }, 1000), 0);
  });

  it('terminer garde l’essai et remet le chrono à zéro', () => {
    const chrono = terminer(demarrer(null, 0), 125000, { reussis: 3, total: 6 });
    assert.deepEqual(chrono, { cumul: 0, demarreLe: null, essais: [{ finiLe: 125000, duree: 125000, reussis: 3, total: 6 }] });
    assert.equal(etatChrono(chrono), 'arrete');
  });

  it('garde au plus les derniers essais', () => {
    let chrono = null;
    for (let i = 0; i < ESSAIS_GARDES + 5; i += 1) chrono = terminer(demarrer(chrono, i * 10), i * 10 + 5, { reussis: 0, total: 1 });
    assert.equal(chrono.essais.length, ESSAIS_GARDES);
    assert.equal(chrono.essais.at(-1).finiLe, (ESSAIS_GARDES + 4) * 10 + 5);
  });

  it('abandonner efface le temps en cours mais garde l’historique', () => {
    const avec = terminer(demarrer(null, 0), 10, { reussis: 1, total: 1 });
    const chrono = abandonner(demarrer(avec, 50));
    assert.equal(etatChrono(chrono), 'arrete');
    assert.equal(chrono.essais.length, 1);
  });

  it('trouve le meilleur essai : d’abord les exercices réussis, puis le temps', () => {
    const essai = (duree, reussis, total = 6) => ({ duree, reussis, total });
    const essais = [essai(10, 0), essai(300, 5), essai(200, 5), essai(5, 2)];
    assert.equal(meilleurEssai(essais), essais[2]);
    assert.equal(meilleurEssai([essai(20, 0, 0), essai(10, 0)]).duree, 10);
    assert.equal(meilleurEssai([]), null);
  });

  it('supprime un seul essai et garde le chrono en cours', () => {
    const chrono = { cumul: 5, demarreLe: 7, essais: [{ finiLe: 1 }, { finiLe: 2 }] };
    assert.deepEqual(supprimerEssai(chrono, 1), { cumul: 5, demarreLe: 7, essais: [{ finiLe: 2 }] });
  });

  it('formate le temps du chrono et les durées', () => {
    assert.equal(formaterChrono(0), '00:00');
    assert.equal(formaterChrono(65000), '01:05');
    assert.equal(formaterChrono(3725000), '1:02:05');
    assert.equal(formaterDuree(45000), '45 s');
    assert.equal(formaterDuree(600000), '10 min');
    assert.equal(formaterDuree(615000), '10 min 15 s');
    assert.equal(formaterDuree(5400000), '1 h 30');
    assert.equal(texteDureeConseillee(90), '1 h 30');
    assert.equal(texteDureeConseillee(undefined), '');
  });

  it('signale une durée conseillée dépassée', () => {
    assert.equal(depasse(90 * 60000 + 1, 90), true);
    assert.equal(depasse(90 * 60000, 90), false);
    assert.equal(depasse(1e9, undefined), false);
  });
});
