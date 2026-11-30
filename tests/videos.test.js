import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { adresseLecteur, idVideoValide, miniatureVideo, sectionVideos, validerVideos } from '../js/videos.js';

const chapitre = { domaine: 'maths', id: '06-matrices' };
const video = { id: 'aBc-12_xYz9', titre: 'Les matrices', chaine: 'Maths & co', duree: '12:34', explique: 'Produit de matrices pas à pas.' };

describe('vidéos des cours', () => {
  it('reconnaît un identifiant YouTube', () => {
    assert.equal(idVideoValide('aBc-12_xYz9'), true);
    assert.equal(idVideoValide('trop-court'), false);
    assert.equal(idVideoValide('aBc-12_xYz9/'), false);
    assert.equal(idVideoValide(undefined), false);
  });

  it('place la miniature dans le dossier du chapitre', () => {
    assert.equal(miniatureVideo(video, chapitre), 'contenu/maths/06-matrices/images/videos/aBc-12_xYz9.jpg');
  });

  it('lit la vidéo sans cookie et en lecture automatique', () => {
    assert.equal(adresseLecteur('aBc-12_xYz9'), 'https://www.youtube-nocookie.com/embed/aBc-12_xYz9?autoplay=1&rel=0');
  });

  it('accepte une liste correcte ou absente', () => {
    assert.deepEqual(validerVideos(undefined), []);
    assert.deepEqual(validerVideos([video, { ...video, id: 'zzzzzzzzzzz', duree: '1:02:03' }]), []);
  });

  it('signale les champs manquants ou faux', () => {
    assert.deepEqual(validerVideos('x'), ['chapitre.json : « videos » doit être une liste']);
    const problemes = validerVideos([{ id: 'mauvais', titre: '', chaine: 'C', duree: '12 min', explique: ' ' }]);
    assert.deepEqual(problemes, [
      'chapitre.json, vidéo 1 : « id » doit être un identifiant YouTube (11 caractères)',
      'chapitre.json, vidéo 1 : « titre » manquant',
      'chapitre.json, vidéo 1 : « explique » manquant',
      'chapitre.json, vidéo 1 : « duree » doit s’écrire m:ss ou h:mm:ss',
    ]);
  });

  it('refuse deux fois la même vidéo', () => {
    assert.deepEqual(validerVideos([video, video]), ['chapitre.json, vidéo 2 : vidéo déjà listée']);
  });

  it('n’affiche rien sans vidéo', () => {
    assert.equal(sectionVideos(chapitre), '');
    assert.equal(sectionVideos({ ...chapitre, videos: [] }), '');
  });

  it('affiche chaque vidéo avec sa miniature et un lien vers YouTube', () => {
    const html = sectionVideos({ ...chapitre, videos: [video] });
    assert.match(html, /Pour aller plus loin : vidéos/);
    assert.match(html, /data-video="aBc-12_xYz9"/);
    assert.match(html, /src="contenu\/maths\/06-matrices\/images\/videos\/aBc-12_xYz9\.jpg"/);
    assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=aBc-12_xYz9"/);
    assert.match(html, /Maths &amp; co/);
    assert.match(html, /12:34/);
  });

  it('ignore une vidéo à l’identifiant invalide', () => {
    const html = sectionVideos({ ...chapitre, videos: [{ ...video, id: '"><script>' }] });
    assert.equal(html, '');
  });
});
