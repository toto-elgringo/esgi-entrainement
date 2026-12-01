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

export function secondes(temps) {
  if (typeof temps !== 'string' || !DUREE.test(temps)) return null;
  return temps.split(':').reduce((total, morceau) => total * 60 + Number(morceau), 0);
}

export function adresseLecteur(id, video = {}) {
  const debut = secondes(video.debut);
  const fin = secondes(video.fin);
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${debut ? `&start=${debut}` : ''}${fin ? `&end=${fin}` : ''}`;
}

function adresseYoutube(video) {
  const debut = secondes(video.debut);
  return `https://www.youtube.com/watch?v=${video.id}${debut ? `&t=${debut}s` : ''}`;
}

function validerExtrait(video, prefixe) {
  const problemes = [];
  for (const champ of ['debut', 'fin']) {
    if (video?.[champ] !== undefined && secondes(video[champ]) === null) problemes.push(`${prefixe} : « ${champ} » doit s’écrire m:ss ou h:mm:ss`);
  }
  const debut = secondes(video?.debut) ?? 0;
  const fin = secondes(video?.fin);
  const duree = secondes(video?.duree);
  if (fin !== null && fin <= debut) problemes.push(`${prefixe} : « fin » doit être après « debut »`);
  if (duree !== null && (debut >= duree || (fin !== null && fin > duree + 1))) problemes.push(`${prefixe} : l’extrait dépasse la durée de la vidéo`);
  return problemes;
}

function texteExtrait(video) {
  if (video.debut && video.fin) return `extrait de ${video.debut} à ${video.fin}`;
  if (video.debut) return `à partir de ${video.debut}`;
  if (video.fin) return `jusqu’à ${video.fin}`;
  return '';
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
    problemes.push(...validerExtrait(video, prefixe));
  });
  return problemes;
}

function carteVideo(video, chapitre) {
  const extrait = texteExtrait(video);
  return `
    <article class="video">
      <button type="button" class="video-lecteur" data-video="${video.id}"${video.debut ? ` data-debut="${echapper(video.debut)}"` : ''}${video.fin ? ` data-fin="${echapper(video.fin)}"` : ''} aria-label="Lire la vidéo « ${echapper(video.titre)} »">
        <img src="${miniatureVideo(video, chapitre)}" alt="" loading="lazy">
        <span class="video-lecture" aria-hidden="true">▶</span>
        <span class="video-duree">${echapper(video.duree)}</span>
      </button>
      <h3 class="video-titre">${echapper(video.titre)}</h3>
      <p class="video-chaine">${echapper(video.chaine)} · <a href="${adresseYoutube(video)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a></p>
      ${extrait ? `<p class="video-extrait">▶ ${echapper(extrait)}</p>` : ''}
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
  cadre.src = adresseLecteur(id, { debut: bouton.dataset.debut, fin: bouton.dataset.fin });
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
