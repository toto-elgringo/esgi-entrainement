import { depasse, etatChrono, formaterChrono, formaterDuree, lireChrono, meilleurEssai, tempsEcoule, texteDureeConseillee } from '../chrono.js';
import { echapper } from '../outils.js';

const LIBELLES_ETAT = { 'en-cours': 'En cours', 'en-pause': 'En pause', arrete: 'Pas lancé' };

function boutons(chapitre, chrono, { compact = false } = {}) {
  const etat = etatChrono(chrono);
  const bouton = (action, icone, texte, classe = '') => `<button class="bouton bouton-chrono${classe}" type="button" data-action-chrono="${action}" data-sujet="${chapitre.cle}" title="${texte}" aria-label="${texte}">${icone}${compact ? '' : ` ${texte}`}</button>`;
  if (etat === 'arrete') return bouton('demarrer', '▶', 'Lancer le chrono', ' principal');
  return [
    etat === 'en-cours' ? bouton('pause', '⏸', 'Pause') : bouton('reprendre', '▶', 'Reprendre'),
    bouton('terminer', '■', 'Terminer le sujet', ' principal'),
  ].join('');
}

function classesTemps(chapitre, chrono, maintenant) {
  const classes = ['chrono-temps', etatChrono(chrono)];
  if (depasse(tempsEcoule(chrono, maintenant), chapitre.duree)) classes.push('depasse');
  return classes.join(' ');
}

export function widgetChrono(chapitre, chrono, maintenant, { surLaPage }) {
  const titre = surLaPage ? 'Chrono du sujet' : `Chrono : ${echapper(chapitre.titre)}`;
  const temps = `<span class="${classesTemps(chapitre, chrono, maintenant)}" data-chrono-temps="${chapitre.cle}">${formaterChrono(tempsEcoule(chrono, maintenant))}</span>`;
  const lienSujet = surLaPage ? temps : `<a class="chrono-lien" href="#/cours/${chapitre.cle}" title="${titre}">${temps}</a>`;
  return `<span class="chrono-icone" aria-hidden="true">⏱</span>${lienSujet}${boutons(chapitre, chrono, { compact: true })}`;
}

function ligneEssai(chapitre, essai, meilleur) {
  const date = new Date(essai.finiLe).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  const estMeilleur = essai === meilleur ? ' <span class="etiquette etiquette-meilleur">meilleur essai</span>' : '';
  return `<tr><td>${date}</td><td>${formaterDuree(essai.duree)}${estMeilleur}</td><td>${essai.reussis} / ${essai.total}</td><td><button class="lien-discret" type="button" data-action-chrono="supprimer-essai" data-sujet="${chapitre.cle}" data-essai="${essai.finiLe}" aria-label="Supprimer l’essai du ${date}">Supprimer</button></td></tr>`;
}

function historique(chapitre, essais) {
  if (essais.length === 0) return '<p class="message-vide">Aucun essai terminé pour l’instant.</p>';
  const meilleur = meilleurEssai(essais);
  const lignes = [...essais].reverse().map((essai) => ligneEssai(chapitre, essai, meilleur)).join('');
  return `<table class="tableau-essais"><thead><tr><th>Terminé le</th><th>Temps</th><th>Exercices réussis</th><th><span class="pour-lecteur">Action</span></th></tr></thead><tbody>${lignes}</tbody></table>`;
}

export function contenuPanneauChrono(chapitre, chrono, maintenant) {
  const lu = lireChrono(chrono);
  const conseillee = texteDureeConseillee(chapitre.duree);
  const etat = etatChrono(lu);
  return `
    <div class="panneau-chrono-tete">
      <div>
        <h2>⏱ Chrono de l’examen blanc</h2>
        <p>${conseillee ? `Durée conseillée : <strong>${conseillee}</strong>. ` : ''}Lance le chrono, fais tous les exercices, puis clique sur « Terminer le sujet » : ton temps et tes exercices réussis sont gardés.</p>
      </div>
      <div class="panneau-chrono-compteur">
        <span class="${classesTemps(chapitre, lu, maintenant)}" data-chrono-temps="${chapitre.cle}">${formaterChrono(tempsEcoule(lu, maintenant))}</span>
        <span class="chrono-etat">${LIBELLES_ETAT[etat]}</span>
      </div>
    </div>
    <div class="panneau-chrono-actions">
      ${boutons(chapitre, lu)}
      ${etat === 'arrete' ? '' : `<button class="lien-discret" type="button" data-action-chrono="abandonner" data-sujet="${chapitre.cle}">Abandonner cet essai</button>`}
    </div>
    <h3>Tes essais</h3>
    ${historique(chapitre, lu.essais)}
    <p class="panneau-chrono-pied"><button class="lien-discret" type="button" data-action-chrono="effacer-reponses" data-sujet="${chapitre.cle}">Effacer mes réponses de ce sujet</button> pour le refaire depuis le début (ton historique de temps est gardé).</p>`;
}

export function panneauChrono(chapitre, chrono, maintenant) {
  return `<section class="panneau-chrono" data-panneau-chrono="${chapitre.cle}">${contenuPanneauChrono(chapitre, chrono, maintenant)}</section>`;
}

export function resumeChrono(chapitre, chrono) {
  const conseillee = texteDureeConseillee(chapitre.duree);
  const meilleur = meilleurEssai(lireChrono(chrono).essais);
  const morceaux = [];
  if (conseillee) morceaux.push(`conseillé ${conseillee}`);
  if (meilleur) morceaux.push(`meilleur essai ${meilleur.reussis} / ${meilleur.total} en ${formaterDuree(meilleur.duree)}`);
  if (etatChrono(chrono) !== 'arrete') morceaux.push('chrono en cours');
  return morceaux.length > 0 ? `<p class="resume-chrono">⏱ ${morceaux.join(' · ')}</p>` : '';
}

export function mettreAJourTemps(racine, lireChronoDe, chapitresParCle, maintenant) {
  for (const element of racine.querySelectorAll('[data-chrono-temps]')) {
    const chapitre = chapitresParCle(element.dataset.chronoTemps);
    if (!chapitre) continue;
    const chrono = lireChronoDe(chapitre.cle);
    element.textContent = formaterChrono(tempsEcoule(chrono, maintenant));
    element.className = classesTemps(chapitre, chrono, maintenant);
  }
}
