import { cheminImage } from './figures.js';
import { echapper } from './outils.js';

const ID_VIDEO = /^[A-Za-z0-9_-]{11}$/;
const DUREE = /^(?:\d{1,2}:)?\d{1,2}:\d{2}$/;
const CHAMPS_TEXTE = ['titre', 'chaine', 'explique'];
const PERMISSIONS_LECTEUR = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

export function idVideoValide(id) {
  return typeof id === 'string' && ID_VIDEO.test(id);
}

export function miniatureVideo(video, chapitre) {
  return cheminImage(`images/videos/${video.id}.jpg`, chapitre);
}

export function adresseLecteur(id) {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

function adresseYoutube(id) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function validerVideos(videos) {
  if (videos === undefined) return [];
  if (!Array.isArray(videos)) return ['chapitre.json : « videos » doit être une liste'];
  const problemes = [];
  const vus = new Set();
  videos.forEach((video, index) => {
    const prefixe = `chapitre.json, vidéo ${index + 1}`;
    if (!idVideoValide(video?.id)) problemes.push(`${prefixe} : « id » doit être un identifiant YouTube (11 caractères)`);
    else if (vus.has(video.id)) problemes.push(`${prefixe} : vidéo déjà listée`);
    else vus.add(video.id);
    for (const champ of CHAMPS_TEXTE) {
      if (typeof video?.[champ] !== 'string' || video[champ].trim() === '') problemes.push(`${prefixe} : « ${champ} » manquant`);
    }
    if (typeof video?.duree !== 'string' || !DUREE.test(video.duree)) problemes.push(`${prefixe} : « duree » doit s’écrire m:ss ou h:mm:ss`);
  });
  return problemes;
}

function carteVideo(video, chapitre) {
  return `
    <article class="video">
      <button type="button" class="video-lecteur" data-video="${video.id}" aria-label="Lire la vidéo « ${echapper(video.titre)} »">
        <img src="${miniatureVideo(video, chapitre)}" alt="" loading="lazy">
        <span class="video-lecture" aria-hidden="true">▶</span>
        <span class="video-duree">${echapper(video.duree)}</span>
      </button>
      <h3 class="video-titre">${echapper(video.titre)}</h3>
      <p class="video-chaine">${echapper(video.chaine)} · <a href="${adresseYoutube(video.id)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a></p>
      <p class="video-explique">${echapper(video.explique)}</p>
    </article>`;
}

export function sectionVideos(chapitre) {
  const videos = (chapitre.videos ?? []).filter((video) => idVideoValide(video?.id));
  if (videos.length === 0) return '';
  return `
    <section class="videos-cours" aria-labelledby="titre-videos">
      <h2 id="titre-videos">Pour aller plus loin : vidéos</h2>
      <p class="videos-intro">Des vidéos choisies pour revoir les notions du chapitre une fois le cours lu.</p>
      <div class="videos-grille">${videos.map((video) => carteVideo(video, chapitre)).join('')}</div>
    </section>`;
}

function lancerVideo(bouton) {
  const id = bouton.dataset.video;
  if (!idVideoValide(id)) return;
  const cadre = document.createElement('iframe');
  cadre.className = 'video-cadre';
  cadre.src = adresseLecteur(id);
  cadre.title = bouton.getAttribute('aria-label').replace(/^Lire la vidéo /, 'Vidéo ');
  cadre.allow = PERMISSIONS_LECTEUR;
  cadre.allowFullscreen = true;
  cadre.referrerPolicy = 'strict-origin-when-cross-origin';
  bouton.replaceWith(cadre);
  cadre.focus();
}

function masquerMiniatureAbsente(image) {
  const masquer = () => image.closest('.video-lecteur')?.classList.add('sans-miniature');
  if (image.complete && image.naturalWidth === 0) masquer();
  else image.addEventListener('error', masquer, { once: true });
}

export function activerVideos(conteneur) {
  for (const bouton of conteneur.querySelectorAll('.video-lecteur')) {
    bouton.addEventListener('click', () => lancerVideo(bouton));
    const image = bouton.querySelector('img');
    if (image) masquerMiniatureAbsente(image);
  }
}
