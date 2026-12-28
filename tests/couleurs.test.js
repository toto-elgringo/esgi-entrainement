import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { describe, it } from 'node:test';

const lire = (nom) => fs.readFile(new URL(`../css/${nom}.css`, import.meta.url), 'utf8');
const css = `${await lire('base')}\n${await lire('matieres')}`;
const CONTRASTE_MINIMUM = 4.5;

function variables(selecteur) {
  const debut = css.indexOf(`${selecteur} {`);
  assert.notEqual(debut, -1, selecteur);
  const bloc = css.slice(debut, css.indexOf('}', debut));
  return Object.fromEntries([...bloc.matchAll(/(--[\w-]+): (#[0-9a-f]{6});/gi)].map(([, nom, valeur]) => [nom, valeur]));
}

function luminance(couleur) {
  const [r, g, b] = [1, 3, 5]
    .map((debut) => Number.parseInt(couleur.slice(debut, debut + 2), 16) / 255)
    .map((canal) => (canal <= 0.03928 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const [claire, sombre] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (claire + 0.05) / (sombre + 0.05);
}

describe('lisibilité des boutons', () => {
  const domaines = [...css.matchAll(/^body\[data-domaine="([^"]+)"\]/gm)].map(([, domaine]) => domaine);

  for (const [theme, racine, prefixe] of [['sombre', ':root', ''], ['clair', ':root[data-theme="clair"]', ':root[data-theme="clair"] ']]) {
    it(`garde un texte lisible sur chaque couleur de matière en thème ${theme}`, () => {
      assert.ok(domaines.length >= 7);
      const base = { ...variables(':root'), ...variables(racine) };
      assert.ok(contraste(base['--succes'], base['--texte-sur-succes']) >= CONTRASTE_MINIMUM, 'succès');
      const accents = [['défaut', base['--accent']], ...domaines.map((domaine) => [domaine, variables(`${prefixe}body[data-domaine="${domaine}"]`)['--accent']])];
      for (const [nom, accent] of accents) {
        const rapport = contraste(accent, base['--texte-sur-accent']);
        assert.ok(rapport >= CONTRASTE_MINIMUM, `${nom} : ${rapport.toFixed(2)}`);
      }
    });
  }
});
