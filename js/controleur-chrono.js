import { abandonner, demarrer, etatChrono, formaterDuree, mettreEnPause, supprimerEssai, tempsEcoule, terminer } from './chrono.js';
import { avecChrono } from './domaines.js';
import { notifier } from './notification.js';
import { cleExercice, compterProgression } from './parcours.js';
import { contenuPanneauChrono, mettreAJourTemps, widgetChrono } from './vues/chrono.js';

export function creerControleurChrono({ zone, stockage, chapitres, sujetOuvert, reafficher, confirmer = (texte) => confirm(texte), maintenant = Date.now }) {
  const trouver = (cle) => chapitres().find((chapitre) => chapitre.cle === cle) ?? null;

  function sujetLance() {
    return chapitres().find((chapitre) => chapitre.matieres.some(avecChrono) && etatChrono(stockage.chrono(chapitre.cle)) !== 'arrete') ?? null;
  }

  function dessiner() {
    const surLaPage = sujetOuvert();
    const sujet = surLaPage ?? sujetLance();
    zone.hidden = !sujet;
    zone.innerHTML = sujet ? widgetChrono(sujet, stockage.chrono(sujet.cle), maintenant(), { surLaPage: Boolean(surLaPage) }) : '';
  }

  function dessinerPanneaux() {
    for (const panneau of document.querySelectorAll('[data-panneau-chrono]')) {
      const chapitre = trouver(panneau.dataset.panneauChrono);
      if (chapitre) panneau.innerHTML = contenuPanneauChrono(chapitre, stockage.chrono(chapitre.cle), maintenant());
    }
  }

  const actions = {
    demarrer: (chapitre, actuel) => demarrer(actuel, maintenant()),
    reprendre: (chapitre, actuel) => demarrer(actuel, maintenant()),
    pause: (chapitre, actuel) => mettreEnPause(actuel, maintenant()),
    terminer(chapitre, actuel) {
      const instant = maintenant();
      const duree = formaterDuree(tempsEcoule(actuel, instant));
      const compte = compterProgression([chapitre], stockage.progression());
      if (!confirmer(`Terminer « ${chapitre.titre} » ?\nTemps : ${duree}\nExercices réussis : ${compte.reussis} / ${compte.total}`)) return null;
      notifier(`Sujet terminé en ${duree} : ${compte.reussis} / ${compte.total} exercices réussis.`, { type: 'succes' });
      return terminer(actuel, instant, compte);
    },
    abandonner: (chapitre, actuel) => (confirmer('Abandonner cet essai ? Le temps en cours ne sera pas gardé.') ? abandonner(actuel) : null),
    'supprimer-essai': (chapitre, actuel, bouton) => (confirmer('Supprimer cet essai de ton historique ?') ? supprimerEssai(actuel, Number(bouton.dataset.essai)) : null),
  };

  function effacerReponses(chapitre) {
    if (!confirmer(`Effacer tes réponses aux exercices de « ${chapitre.titre} » pour le refaire depuis le début ?\nTon historique de temps est gardé.`)) return;
    for (const exercice of chapitre.exercices) stockage.reinitialiserExercice(cleExercice(chapitre.cle, exercice.id));
    reafficher();
  }

  function agir(action, chapitre, bouton) {
    if (action === 'effacer-reponses') {
      effacerReponses(chapitre);
      return;
    }
    const chrono = actions[action]?.(chapitre, stockage.chrono(chapitre.cle), bouton);
    if (!chrono) return;
    stockage.enregistrerChrono(chapitre.cle, chrono);
    dessiner();
    dessinerPanneaux();
  }

  document.addEventListener('click', (evenement) => {
    const bouton = evenement.target.closest('[data-action-chrono]');
    const chapitre = bouton && trouver(bouton.dataset.sujet);
    if (chapitre) agir(bouton.dataset.actionChrono, chapitre, bouton);
  });

  setInterval(() => {
    if (document.visibilityState === 'visible') mettreAJourTemps(document, (cle) => stockage.chrono(cle), trouver, maintenant());
  }, 1000);

  return { dessiner, dessinerPanneaux };
}
