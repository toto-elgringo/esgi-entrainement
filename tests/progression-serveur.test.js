import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, afterEach, before, beforeEach, describe, it } from 'node:test';
import { creerProgression, SAUVEGARDES_GARDEES } from '../serveur/progression.js';
import { creerDossierTemporaire, supprimerDossier } from './aide.js';

const exercice = (cle, faitLe = 1000) => ({ partie: 'exercices', cle, valeur: { essais: 1, reussi: true }, faitLe });

describe('progression sur le serveur', () => {
  let dossier;
  let fichier;
  let progression;

  before(async () => {
    dossier = await creerDossierTemporaire();
    fichier = path.join(dossier, 'sous-dossier', 'progression.json');
    progression = creerProgression(fichier);
  });

  after(() => supprimerDossier(dossier));

  it('lire sans fichier', async () => {
    const etat = await progression.lire();
    assert.equal(etat.existe, false);
    assert.deepEqual(etat.progression.exercices, {});
    assert.deepEqual(etat.supprimes, {});
  });

  it('appliquer puis relire', async () => {
    const { retenus } = await progression.appliquer([exercice('rust/un')]);
    assert.deepEqual(retenus, [{ partie: 'exercices', cle: 'rust/un', valeur: { essais: 1, reussi: true } }]);
    const brut = JSON.parse(await fs.readFile(fichier, 'utf8'));
    assert.equal(brut.format, 'esgi-entrainement');
    assert.equal(brut.version, 1);
    assert.equal(typeof brut.modifieLe, 'string');
    const etat = await progression.lire();
    assert.equal(etat.existe, true);
    assert.deepEqual(etat.progression.exercices['rust/un'], { essais: 1, reussi: true });
    assert.equal(etat.dates['exercices/rust/un'], 1000);
  });

  it('renvoie la valeur actuelle du serveur pour un changement refusé', async () => {
    await progression.appliquer([{ partie: 'saisies', cle: 'refus', valeur: { 0: 'récent' }, faitLe: 2000 }]);
    const { retenus } = await progression.appliquer([
      { partie: 'saisies', cle: 'refus', valeur: { 0: 'vieux' }, faitLe: 1000 },
      { partie: 'exercices', cle: 'efface', valeur: null, faitLe: 3000 },
      exercice('efface', 2500),
    ]);
    assert.deepEqual(retenus, [
      { partie: 'saisies', cle: 'refus', valeur: { 0: 'récent' } },
      { partie: 'exercices', cle: 'efface', valeur: null },
      { partie: 'exercices', cle: 'efface', valeur: null },
    ]);
  });

  it('deux appels en même temps ne s’écrasent pas', async () => {
    await Promise.all([progression.appliquer([exercice('a')]), progression.appliquer([exercice('b')])]);
    const { progression: etat } = await progression.lire();
    assert.ok(etat.exercices.a);
    assert.ok(etat.exercices.b);
  });

  it('refuse une partie inconnue ou une clé dangereuse', async () => {
    const avant = await fs.readFile(fichier, 'utf8');
    const mauvais = [
      [{ partie: 'inconnue', cle: 'x', valeur: 1, faitLe: 1 }],
      [{ partie: 'saisies', cle: '__proto__', valeur: 1, faitLe: 1 }],
      [exercice('ok'), { partie: 'saisies', cle: 'x', valeur: 1 }],
      [],
      'texte',
      Array.from({ length: 2001 }, (_, i) => exercice(`c${i}`)),
    ];
    for (const changements of mauvais) {
      await assert.rejects(progression.appliquer(changements), (erreur) => erreur.statut === 400);
    }
    assert.equal(await fs.readFile(fichier, 'utf8'), avant);
  });

  it('une demande refusée ne bloque pas la suivante', async () => {
    await assert.rejects(progression.appliquer([]));
    const { retenus } = await progression.appliquer([exercice('apres')]);
    assert.equal(retenus.length, 1);
  });
});

describe('progression sur le serveur : copies de secours et dates', () => {
  let dossier;
  let fichier;
  let heure;
  const messages = [];
  const creer = () => creerProgression(fichier, { maintenant: () => heure, journal: (message) => messages.push(message) });
  const code = (valeur, faitLe) => ({ partie: 'codes', cle: 'a', valeur, faitLe });

  beforeEach(async () => {
    dossier = await creerDossierTemporaire();
    fichier = path.join(dossier, 'progression.json');
    heure = Date.parse('2026-12-01T12:00:00Z');
    messages.length = 0;
  });

  afterEach(() => supprimerDossier(dossier));

  const passerUnJour = () => { heure += 24 * 60 * 60 * 1000; };
  const copies = async () => (await fs.readdir(path.join(dossier, 'sauvegardes'))).sort();

  it('garde une copie par jour, 14 au plus, avec l’état d’avant la première modification', async () => {
    const progression = creer();
    for (let jour = 0; jour < 17; jour += 1) {
      await progression.appliquer([code(`jour ${jour}`, heure)]);
      heure += 1000;
      await progression.appliquer([code(`jour ${jour} bis`, heure)]);
      passerUnJour();
    }
    const noms = await copies();
    assert.equal(noms.length, SAUVEGARDES_GARDEES);
    assert.equal(noms.at(-1), 'progression-2026-12-17.json');
    const derniere = JSON.parse(await fs.readFile(path.join(dossier, 'sauvegardes', noms.at(-1)), 'utf8'));
    assert.equal(derniere.progression.codes.a, 'jour 15 bis');
  });

  it('met de côté un fichier abîmé et reprend la dernière copie lisible', async () => {
    const progression = creer();
    await progression.appliquer([exercice('x', heure)]);
    passerUnJour();
    await progression.appliquer([exercice('y', heure)]);
    passerUnJour();
    await progression.appliquer([exercice('z', heure)]);
    await fs.writeFile(path.join(dossier, 'sauvegardes', 'progression-2026-12-03.json'), '{ coupé');
    await fs.writeFile(fichier, '{"progression": {');
    const etat = await progression.lire();
    assert.deepEqual(Object.keys(etat.progression.exercices), ['x']);
    assert.equal(etat.reprise.depuis, '2026-12-01T12:00:00.000Z');
    assert.equal(etat.reprise.le, etat.modifieLe);
    const noms = await fs.readdir(dossier);
    const abime = noms.find((nom) => nom.startsWith('progression.json.abime-'));
    assert.equal(await fs.readFile(path.join(dossier, abime), 'utf8'), '{"progression": {');
    assert.match(messages.join('\n'), /progression-2026-12-02\.json reprise/);
    await progression.appliquer([exercice('w', heure)]);
    assert.deepEqual(Object.keys((await creer().lire()).progression.exercices), ['x', 'w']);
  });

  it('repart d’un état vide quand aucune copie n’est lisible, sans rien effacer', async () => {
    await fs.writeFile(fichier, 'illisible');
    const etat = await creer().lire();
    assert.equal(etat.existe, false);
    assert.equal((await fs.readdir(dossier)).filter((nom) => nom.includes('.abime-')).length, 1);
  });

  it('ramène une date future à l’heure du serveur', async () => {
    const progression = creer();
    await progression.appliquer([code('futur', heure + 1e9)]);
    heure += 1000;
    const { retenus } = await progression.appliquer([code('normal', heure)]);
    assert.equal(retenus[0].valeur, 'normal');
  });

  it('débloque une date future déjà enregistrée', async () => {
    await fs.writeFile(fichier, JSON.stringify({ progression: { codes: { a: 'futur' } }, dates: { 'codes/a': heure + 1e9 }, modifieLe: 'x' }));
    const progression = creer();
    await progression.lire();
    heure += 1000;
    assert.equal((await progression.appliquer([code('normal', heure)])).retenus[0].valeur, 'normal');
  });

  it('relit un fichier remplacé à la main', async () => {
    const progression = creer();
    await progression.appliquer([code('ancien', heure)]);
    await fs.writeFile(fichier, JSON.stringify({ progression: { codes: { a: 'remplacé à la main' } } }));
    assert.equal((await progression.lire()).progression.codes.a, 'remplacé à la main');
  });

  it('donne une date de modification différente à chaque écriture et la date précédente', async () => {
    const progression = creer();
    const premiere = await progression.appliquer([code('a', heure)]);
    const seconde = await progression.appliquer([code('b', heure + 1)]);
    assert.equal(premiere.precedent, null);
    assert.equal(seconde.precedent, premiere.modifieLe);
    assert.ok(seconde.modifieLe > premiere.modifieLe);
    assert.deepEqual((await progression.lire()).reprise, { depuis: null, le: premiere.modifieLe });
  });
});
