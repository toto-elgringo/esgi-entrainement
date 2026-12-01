import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { choisirSousTitres, creerGarde, executer, outilsDistants, texteTranscription } from '../scripts/videos.js';

const ID = 'aBc-12_xYz9';

async function contenuAvecVideo(videos) {
  const dossier = await fs.mkdtemp(path.join(os.tmpdir(), 'esgi-videos-'));
  const chapitre = path.join(dossier, 'maths', '06-matrices');
  await fs.mkdir(chapitre, { recursive: true });
  await fs.writeFile(path.join(chapitre, 'chapitre.json'), JSON.stringify({ titre: 'Matrices', videos }));
  return { dossier, chapitre };
}

describe('script des vidéos', () => {
  it('affiche les résultats de la recherche', async () => {
    let recu;
    const ytDlp = async (args) => {
      recu = args;
      return `${JSON.stringify({ id: ID, title: 'Les matrices', channel: 'Maths', duration_string: '12:34', view_count: 1500 })}\n`;
    };
    const { code, sortie } = await executer(['chercher', 'produit matriciel', '5'], { ytDlp });
    assert.equal(code, 0);
    assert.equal(recu[0], 'ytsearch5:produit matriciel');
    assert.match(sortie, new RegExp(`${ID} \\| 12:34 \\| Maths`));
    assert.match(sortie, /Les matrices/);
  });

  it('affiche la description et les chapitres d’une vidéo', async () => {
    const ytDlp = async () => JSON.stringify({ id: ID, title: 'T', channel: 'C', duration_string: '3:00', upload_date: '20240115', description: 'Plan : 1. produit', chapters: [{ title: 'Intro' }] });
    const { code, sortie } = await executer(['details', ID], { ytDlp });
    assert.equal(code, 0);
    assert.match(sortie, /publiée le : 15\/01\/2024/);
    assert.match(sortie, /- Intro/);
    assert.match(sortie, /Plan : 1\. produit/);
  });

  it('refuse un identifiant invalide ou une commande inconnue', async () => {
    assert.equal((await executer(['details', '../x'], { ytDlp: async () => '' })).code, 1);
    assert.match((await executer([], {})).sortie, /Usage/);
  });

  it('rapporte une erreur de yt-dlp', async () => {
    const { code, sortie } = await executer(['chercher', 'x'], { ytDlp: async () => { throw new Error('réseau coupé'); } });
    assert.equal(code, 1);
    assert.equal(sortie, 'ERREUR : réseau coupé');
  });

  it('télécharge seulement les miniatures manquantes', async () => {
    const { dossier, chapitre } = await contenuAvecVideo([{ id: ID }, { id: 'invalide' }]);
    const adresses = [];
    const telecharger = async (adresse) => {
      adresses.push(adresse);
      return Buffer.from('jpg');
    };
    const premier = await executer(['miniatures', 'maths'], { dossierContenu: dossier, telecharger });
    assert.equal(premier.code, 0);
    assert.deepEqual(adresses, [`https://i.ytimg.com/vi/${ID}/hqdefault.jpg`]);
    assert.equal(await fs.readFile(path.join(chapitre, 'images', 'videos', `${ID}.jpg`), 'utf8'), 'jpg');
    const second = await executer(['miniatures'], { dossierContenu: dossier, telecharger });
    assert.equal(second.sortie, 'Toutes les miniatures sont déjà là.');
    assert.equal(adresses.length, 1);
  });

  it('signale une miniature impossible à télécharger', async () => {
    const { dossier } = await contenuAvecVideo([{ id: ID }]);
    const { code, sortie } = await executer(['miniatures', 'maths/06'], { dossierContenu: dossier, telecharger: async () => { throw new Error('404'); } });
    assert.equal(code, 1);
    assert.match(sortie, /ERREUR : aBc-12_xYz9 \(06-matrices\) : 404/);
  });
});

describe('transcription des vidéos', () => {
  it('préfère les sous-titres français', () => {
    const piste = (url) => [{ ext: 'vtt', url: 'x' }, { ext: 'json3', url }];
    assert.deepEqual(choisirSousTitres({ language: 'fr', subtitles: {}, automatic_captions: { 'fr-orig': piste('a'), en: piste('b') } }), { adresse: 'a', nom: 'fr (automatiques)' });
    assert.deepEqual(choisirSousTitres({ language: 'en', subtitles: { en: piste('c') }, automatic_captions: { fr: piste('d') } }), { adresse: 'c', nom: 'en (écrits à la main)' });
    assert.equal(choisirSousTitres({ subtitles: {}, automatic_captions: {} }), null);
  });

  it('regroupe le texte par tranches de 30 secondes', () => {
    const json3 = { events: [
      { tStartMs: 1000, segs: [{ utf8: 'bonjour' }, { utf8: ' et' }] },
      { tStartMs: 12000, segs: [{ utf8: '\n' }] },
      { tStartMs: 29000, segs: [{ utf8: 'bienvenue' }] },
      { tStartMs: 95000, segs: [{ utf8: 'la suite' }] },
    ] };
    assert.equal(texteTranscription(json3), '[0:00] bonjour et bienvenue\n[1:30] la suite');
  });

  it('affiche la transcription d’une vidéo', async () => {
    const ytDlp = async () => JSON.stringify({ id: ID, title: 'T', duration_string: '3:00', language: 'fr', automatic_captions: { 'fr-orig': [{ ext: 'json3', url: 'u' }] } });
    const lireJson = async (adresse) => (adresse === 'u' ? { events: [{ tStartMs: 0, segs: [{ utf8: 'alpha' }] }] } : null);
    const dossierCache = await fs.mkdtemp(path.join(os.tmpdir(), 'esgi-garde-'));
    const garde = creerGarde({ dossier: dossierCache, attendre: async () => {} });
    const { code, sortie } = await executer(['transcription', ID], { ytDlp, lireJson, garde, dossierCache });
    assert.equal(code, 0);
    assert.equal(sortie, 'T · 3:00 · sous-titres fr (automatiques)\n[0:00] alpha');
    const encore = await executer(['transcription', ID], { ytDlp: async () => { throw new Error('pas rappelé'); }, garde, dossierCache });
    assert.equal(encore.sortie, sortie);
  });
});

describe('garde contre le blocage de YouTube', () => {
  async function garde() {
    let temps = 1_000_000;
    const attentes = [];
    const g = creerGarde({
      dossier: await fs.mkdtemp(path.join(os.tmpdir(), 'esgi-garde-')),
      maintenant: () => temps,
      attendre: async (ms) => {
        attentes.push(ms);
        temps += ms;
      },
      intervalle: 20_000,
      pause: 60_000,
    });
    return { g, attentes, avancer: (ms) => { temps += ms; } };
  }

  it('espace les demandes', async () => {
    const { g, attentes } = await garde();
    await g.demander(async () => 'a');
    await g.demander(async () => 'b');
    assert.deepEqual(attentes, [20_000]);
  });

  it('ne redemande plus rien pendant la pause après un 429', async () => {
    const { g, avancer } = await garde();
    await assert.rejects(g.demander(async () => { throw new Error('transcription indisponible (429)'); }), /Ne réessaie pas avant/);
    let appele = false;
    await assert.rejects(g.demander(async () => { appele = true; }), /429/);
    assert.equal(appele, false);
    avancer(61_000);
    assert.equal(await g.demander(async () => 'ok'), 'ok');
  });

  it('allonge la pause à chaque refus, puis la remet à zéro', async () => {
    const { g, avancer } = await garde();
    const refus = () => g.demander(async () => { throw new Error('(429)'); });
    await assert.rejects(refus());
    avancer(61_000);
    await assert.rejects(refus());
    avancer(61_000);
    await assert.rejects(g.demander(async () => 'trop tôt'), /Ne réessaie pas/);
    avancer(60_000);
    assert.equal(await g.demander(async () => 'ok'), 'ok');
    await assert.rejects(refus());
    avancer(61_000);
    assert.equal(await g.demander(async () => 'ok'), 'ok');
  });

  it('laisse passer les autres erreurs', async () => {
    const { g } = await garde();
    await assert.rejects(g.demander(async () => { throw new Error('404'); }), /^Error: 404$/);
  });
});

describe('attente de la fin du blocage', () => {
  it('attend le temps restant, 9 minutes au plus', async () => {
    let temps = 0;
    const attentes = [];
    const g = creerGarde({
      dossier: await fs.mkdtemp(path.join(os.tmpdir(), 'esgi-garde-')),
      maintenant: () => temps,
      attendre: async (ms) => { attentes.push(ms); temps += ms; },
      pause: 20 * 60_000,
    });
    assert.match(await g.attendreFinBlocage(), /Pas de blocage/);
    await assert.rejects(g.demander(async () => { throw new Error('(429)'); }));
    assert.match(await g.attendreFinBlocage(), /Encore bloqué/);
    assert.match(await g.attendreFinBlocage(), /Encore bloqué/);
    assert.match(await g.attendreFinBlocage(), /Blocage terminé/);
    assert.deepEqual(attentes, [540_000, 540_000, 120_000]);
  });
});

describe('transcriptions par un autre ordinateur', () => {
  it('lance yt-dlp et curl par ssh, avec des arguments protégés', async () => {
    const commandes = [];
    const lancer = async (hote, commande) => {
      commandes.push([hote, commande]);
      return commande.startsWith('curl') ? '{"events":[]}\n200' : '';
    };
    const outils = outilsDistants('hermes', lancer);
    await outils.ytDlp(['--dump-json', "l'url"]);
    assert.deepEqual(await outils.lireJson('https://x/?a=1&b=2'), { events: [] });
    assert.deepEqual(commandes, [
      ['hermes', "~/.local/bin/yt-dlp --no-warnings '--dump-json' 'l'\\''url'"],
      ['hermes', "curl -sS --max-time 30 -w '\\n%{http_code}' 'https://x/?a=1&b=2'"],
    ]);
  });

  it('signale un refus de YouTube vu depuis l’autre ordinateur', async () => {
    const outils = outilsDistants('hermes', async () => 'Too Many Requests\n429');
    await assert.rejects(outils.lireJson('https://x'), /\(429\)/);
  });

  it('retient la route choisie et utilise ses outils', async () => {
    const dossierCache = await fs.mkdtemp(path.join(os.tmpdir(), 'esgi-route-'));
    assert.match((await executer(['route', 'hermes'], { dossierCache })).sortie, /depuis hermes/);
    const distants = () => ({
      ytDlp: async () => JSON.stringify({ title: 'T', duration_string: '1:00', language: 'fr', automatic_captions: { 'fr-orig': [{ ext: 'json3', url: 'u' }] } }),
      lireJson: async () => ({ events: [{ tStartMs: 0, segs: [{ utf8: 'via hermes' }] }] }),
    });
    const { sortie } = await executer(['transcription', ID], { dossierCache, distants, ytDlp: async () => { throw new Error('pas en local'); } });
    assert.match(sortie, /via hermes/);
    assert.equal((await executer(['route', '../x'], { dossierCache })).code, 1);
  });
});
