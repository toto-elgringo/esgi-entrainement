import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { executer } from '../scripts/videos.js';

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
