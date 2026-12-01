import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { adresseLecteur, idVideoValide, miniatureVideo, secondes, sectionVideos, validerVideos } from '../js/videos.js';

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

  it('convertit un temps en secondes', () => {
    assert.equal(secondes('3:20'), 200);
    assert.equal(secondes('1:02:03'), 3723);
    assert.equal(secondes('3 min'), null);
  });

  it('démarre et arrête la vidéo sur l’extrait choisi', () => {
    assert.equal(adresseLecteur('aBc-12_xYz9', { debut: '3:20', fin: '7:05' }), 'https://www.youtube-nocookie.com/embed/aBc-12_xYz9?autoplay=1&rel=0&start=200&end=425');
    const html = sectionVideos({ ...chapitre, videos: [{ ...video, debut: '3:20', fin: '7:05' }] });
    assert.match(html, /data-debut="3:20" data-fin="7:05"/);
    assert.match(html, /watch\?v=aBc-12_xYz9&t=200s/);
    assert.match(html, /extrait de 3:20 à 7:05/);
  });

  it('vérifie l’extrait', () => {
    assert.deepEqual(validerVideos([{ ...video, debut: '5:00', fin: '4:00' }]), ['chapitre.json, vidéo 1 : « fin » doit être après « debut »']);
    assert.deepEqual(validerVideos([{ ...video, debut: '20:00' }]), ['chapitre.json, vidéo 1 : l’extrait dépasse la durée de la vidéo']);
    assert.deepEqual(validerVideos([{ ...video, debut: 'début' }]), ['chapitre.json, vidéo 1 : « debut » doit s’écrire m:ss ou h:mm:ss']);
    assert.deepEqual(validerVideos([{ ...video, debut: '1:00', fin: '12:34' }]), []);
  });

  it('ignore une vidéo à l’identifiant invalide', () => {
    const html = sectionVideos({ ...chapitre, videos: [{ ...video, id: '"><script>' }] });
    assert.equal(html, '');
  });
});
