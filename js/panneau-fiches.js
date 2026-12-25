import { bornerLargeur, choixPanneau, LARGEUR_PANNEAU } from './fiches.js';
import { echapper } from './outils.js';
import { lireFiche, rendreFiche } from './rendu-fiche.js';
import { lienFiche } from './vues/menu-fiches.js';

const PAS_CLAVIER = 20;

export function creerPanneauFiches({ panneau, bouton, stockage, sections, chapitreOuvert, matiereOuverte, ecranEtroit, surOuverture = () => {} }) {
  const choixMatiere = panneau.querySelector('[data-fiches-matiere]');
  const choixCours = panneau.querySelector('[data-fiches-cours]');
  const boutonCourant = panneau.querySelector('[data-fiche-courante]');
  const lienPage = panneau.querySelector('[data-fiche-page]');
  const corps = panneau.querySelector('[data-fiche-corps]');
  const poignee = panneau.querySelector('[data-poignee-fiches]');
  let affichee = null;
  let demande = 0;

  const ouvert = () => (ecranEtroit.matches ? document.body.classList.contains('fiches-visibles') : stockage.fiches().ouvert);

  function appliquerLargeur(largeur = stockage.fiches().largeur) {
    const bornee = bornerLargeur(largeur, window.innerWidth);
    document.documentElement.style.setProperty('--largeur-fiches', `${bornee}px`);
    poignee.setAttribute('aria-valuenow', String(bornee));
    poignee.setAttribute('aria-valuemin', String(LARGEUR_PANNEAU.min));
    poignee.setAttribute('aria-valuemax', String(Math.round(window.innerWidth * LARGEUR_PANNEAU.maxPart)));
  }

  function appliquerOuverture() {
    const etat = ouvert();
    document.body.classList.toggle('fiches-ouvertes', !ecranEtroit.matches && stockage.fiches().ouvert);
    bouton.setAttribute('aria-expanded', String(etat));
    bouton.classList.toggle('actif', etat);
    panneau.inert = !etat;
    surOuverture();
  }

  function choixActuel() {
    return choixPanneau(sections(), stockage.fiches(), chapitreOuvert(), matiereOuverte());
  }

  function remplirChoix(choix) {
    const liste = sections();
    choixMatiere.innerHTML = liste
      .map((section) => `<option value="${section.matiere}"${section.matiere === choix.matiere ? ' selected' : ''}>${echapper(section.titre)}</option>`)
      .join('');
    const section = liste.find((candidate) => candidate.matiere === choix.matiere);
    choixCours.innerHTML = section.chapitres
      .map((chapitre, index) => `<option value="${chapitre.cle}"${chapitre.cle === choix.cle ? ' selected' : ''}>${String(index + 1).padStart(2, '0')} · ${echapper(chapitre.titre)}</option>`)
      .join('');
  }

  function rafraichirBoutonCourant(choix) {
    const chapitre = chapitreOuvert();
    boutonCourant.hidden = !chapitre?.fiche || chapitre.cle === choix?.cle;
  }

  async function afficher() {
    if (!ouvert()) return;
    const choix = choixActuel();
    if (!choix) {
      corps.innerHTML = '<p class="message-vide">Aucune fiche de révision pour l’instant.</p>';
      return;
    }
    remplirChoix(choix);
    rafraichirBoutonCourant(choix);
    const chapitre = sections().flatMap((section) => section.chapitres).find((candidat) => candidat.cle === choix.cle);
    lienPage.href = lienFiche(chapitre);
    if (affichee === choix.cle) return;
    const numero = ++demande;
    corps.setAttribute('aria-busy', 'true');
    try {
      const markdown = await lireFiche(chapitre);
      if (numero !== demande) return;
      rendreFiche(corps, chapitre, markdown);
      affichee = choix.cle;
      corps.scrollTop = 0;
    } catch {
      if (numero !== demande) return;
      corps.innerHTML = '<div class="alerte">Impossible de charger cette fiche.</div>';
      affichee = null;
    } finally {
      if (numero === demande) corps.removeAttribute('aria-busy');
    }
  }

  function choisir(changements) {
    stockage.reglerFiches(changements);
    afficher();
  }

  function basculer() {
    if (ecranEtroit.matches) document.body.classList.toggle('fiches-visibles');
    else stockage.reglerFiches({ ouvert: !stockage.fiches().ouvert });
    appliquerOuverture();
    if (ouvert()) afficher();
    if (ecranEtroit.matches && ouvert()) panneau.querySelector('[data-fermer-fiches]').focus();
  }

  function fermerSurTelephone() {
    if (!document.body.classList.contains('fiches-visibles')) return false;
    document.body.classList.remove('fiches-visibles');
    appliquerOuverture();
    return true;
  }

  choixMatiere.addEventListener('change', () => {
    const section = sections().find((candidate) => candidate.matiere === choixMatiere.value);
    if (section) choisir({ matiere: section.matiere, cle: section.chapitres[0].cle });
  });

  choixCours.addEventListener('change', () => choisir({ matiere: choixMatiere.value, cle: choixCours.value }));

  boutonCourant.addEventListener('click', () => {
    const chapitre = chapitreOuvert();
    if (!chapitre?.fiche) return;
    const section = sections().find((candidate) => candidate.matiere === matiereOuverte() && candidate.chapitres.includes(chapitre))
      ?? sections().find((candidate) => candidate.chapitres.includes(chapitre));
    if (section) choisir({ matiere: section.matiere, cle: chapitre.cle });
  });

  panneau.querySelector('[data-fermer-fiches]').addEventListener('click', () => {
    basculer();
    bouton.focus();
  });

  bouton.addEventListener('click', basculer);

  poignee.addEventListener('pointerdown', (evenement) => {
    if (evenement.button !== 0) return;
    evenement.preventDefault();
    poignee.setPointerCapture(evenement.pointerId);
    document.body.classList.add('redimension-fiches');
    let largeur = stockage.fiches().largeur;
    const deplacer = (mouvement) => {
      largeur = bornerLargeur(window.innerWidth - mouvement.clientX, window.innerWidth);
      appliquerLargeur(largeur);
    };
    const finir = () => {
      poignee.removeEventListener('pointermove', deplacer);
      document.body.classList.remove('redimension-fiches');
      stockage.reglerFiches({ largeur });
      window.dispatchEvent(new Event('resize'));
    };
    poignee.addEventListener('pointermove', deplacer);
    poignee.addEventListener('lostpointercapture', finir, { once: true });
  });

  poignee.addEventListener('keydown', (evenement) => {
    const pas = { ArrowLeft: PAS_CLAVIER, ArrowRight: -PAS_CLAVIER }[evenement.key];
    if (!pas) return;
    evenement.preventDefault();
    const largeur = bornerLargeur(bornerLargeur(stockage.fiches().largeur, window.innerWidth) + pas, window.innerWidth);
    stockage.reglerFiches({ largeur });
    appliquerLargeur(largeur);
    window.dispatchEvent(new Event('resize'));
  });

  poignee.addEventListener('dblclick', () => {
    stockage.reglerFiches({ largeur: null });
    appliquerLargeur(null);
    window.dispatchEvent(new Event('resize'));
  });

  window.addEventListener('resize', () => appliquerLargeur());
  ecranEtroit.addEventListener('change', appliquerOuverture);

  appliquerLargeur();
  appliquerOuverture();

  return {
    basculer,
    fermerSurTelephone,
    rafraichir() {
      appliquerOuverture();
      bouton.hidden = sections().length === 0;
      afficher();
    },
  };
}
