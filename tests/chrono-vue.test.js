import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { contenuPanneauChrono, resumeChrono, widgetChrono } from '../js/vues/chrono.js';

const sujet = { cle: 'maths/17-a', titre: 'Examen <1>', duree: 90, exercices: [] };

describe('vue du chrono', () => {
  it('propose de lancer le chrono quand il est arrêté', () => {
    const html = widgetChrono(sujet, null, 0, { surLaPage: true });
    assert.match(html, /data-action-chrono="demarrer"/);
    assert.match(html, /00:00/);
    assert.doesNotMatch(html, /data-action-chrono="terminer"/);
  });

  it('propose pause et terminer pendant le chrono, et un lien vers le sujet ailleurs', () => {
    const html = widgetChrono(sujet, { cumul: 0, demarreLe: 0, essais: [] }, 65000, { surLaPage: false });
    assert.match(html, /data-action-chrono="pause"/);
    assert.match(html, /data-action-chrono="terminer"/);
    assert.match(html, /href="#\/cours\/maths\/17-a"/);
    assert.match(html, /01:05/);
    assert.doesNotMatch(html, /Examen <1>/);
  });

  it('signale le dépassement de la durée conseillée', () => {
    const html = widgetChrono(sujet, { cumul: 91 * 60000, demarreLe: null, essais: [] }, 0, { surLaPage: true });
    assert.match(html, /chrono-temps en-pause depasse/);
    assert.match(html, /data-action-chrono="reprendre"/);
  });

  it('affiche la durée conseillée et l’historique des essais, le meilleur essai marqué', () => {
    const chrono = { cumul: 0, demarreLe: null, essais: [{ finiLe: 0, duree: 3600000, reussis: 2, total: 6 }, { finiLe: 1, duree: 1800000, reussis: 5, total: 6 }] };
    const html = contenuPanneauChrono(sujet, chrono, 0);
    assert.match(html, /Durée conseillée : <strong>1 h 30<\/strong>/);
    assert.match(html, /30 min <span class="etiquette etiquette-meilleur">meilleur essai<\/span>/);
    assert.match(html, /5 \/ 6/);
    assert.match(html, /data-action-chrono="effacer-reponses"/);
    assert.match(html, /data-action-chrono="supprimer-essai" data-sujet="maths\/17-a" data-essai="1"/);
    assert.doesNotMatch(html, /abandonner/);
  });

  it('résume le chrono sur la carte du sujet', () => {
    assert.match(resumeChrono(sujet, { cumul: 0, demarreLe: null, essais: [{ finiLe: 0, duree: 600000, reussis: 1, total: 1 }] }), /conseillé 1 h 30 · meilleur essai 1 \/ 1 en 10 min/);
    assert.equal(resumeChrono({ ...sujet, duree: undefined }, null), '');
  });
});
