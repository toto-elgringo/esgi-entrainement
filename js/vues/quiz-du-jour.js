import { avecFormules, estDomaineCode, langageDe, langueDe, LANGAGES } from '../domaines.js';
import { chargerFormules, colorerCode, echapper, rendreMarkdown } from '../outils.js';
import {
  chargerListeQuiz,
  chargerQuizDuJour,
  etatQuiz,
  filtrerQuiz,
  libelleCreneau,
  messageFinQuizDuJour,
  nombreAFaire,
  texteEtat,
  titreQuiz,
} from '../quiz-du-jour.js';
import { lancerQuiz, nouvellePartie, partieValide, questionsDeLaPartie } from '../quiz-moteur.js';

const DELAI_ENREGISTRE = 400;
const LIEN_LISTE = '<a class="bouton" href="#/quiz-du-jour">← Retour aux quiz du jour</a>';

function domaineDe(question) {
  return typeof question.chapitre === 'string' ? question.chapitre.split('/')[0] : null;
}

function optionsDe(question) {
  const domaine = domaineDe(question);
  return {
    formules: avecFormules(domaine),
    langue: langueDe(domaine),
    surligneur: estDomaineCode(domaine) ? LANGAGES[langageDe(domaine)].surligneur : undefined,
  };
}

export function texteChapitres(chapitres = []) {
  return chapitres
    .map((chapitre) => (chapitre.parties?.length ? `${chapitre.titre} (${chapitre.parties.join(', ')})` : chapitre.titre))
    .join(' · ');
}

function texteAFaire(nombre) {
  return `${nombre} à faire`;
}

export function ligneQuiz(resume, progression) {
  const etat = etatQuiz(resume, progression);
  const chapitres = (resume.chapitres ?? []).map((chapitre) => chapitre.titre).join(', ');
  return `
    <li>
      <a class="ligne-quiz etat-${etat.etat}" href="#/quiz-du-jour/${echapper(resume.id)}">
        <span class="ligne-quiz-creneau">${echapper(libelleCreneau(resume))}</span>
        <span class="ligne-quiz-groupe">${echapper(resume.groupe)}${resume.importe ? ' <span class="etiquette etiquette-telegram">Telegram</span>' : ''}</span>
        <span class="ligne-quiz-chapitres">${echapper(chapitres)}</span>
        <span class="ligne-quiz-etat">${echapper(texteEtat(etat, resume.nombreQuestions))}</span>
        <span class="ligne-quiz-note">${etat.aNote ? '<span role="img" title="Note perso" aria-label="Note perso">📝</span>' : ''}</span>
      </a>
    </li>`;
}

function messageInactif() {
  return `
    <section class="quiz-du-jour">
      <h1>Quiz du jour</h1>
      <p class="message-vide">Les quiz du jour ne sont pas activés sur ce serveur.</p>
      <p><a href="#/">Retour à l'accueil</a></p>
    </section>`;
}

export async function afficherListeQuizDuJour(ctx) {
  const { active, quiz } = await chargerListeQuiz();
  if (ctx.obsolete()) return;
  if (!active) {
    ctx.conteneur.innerHTML = messageInactif();
    return;
  }

  const aFaire = nombreAFaire(quiz, ctx.progression);
  ctx.conteneur.innerHTML = `
    <section class="quiz-du-jour">
      <div class="quiz-du-jour-entete">
        <h1>Quiz du jour</h1>
        <div class="quiz-du-jour-filtre">
          <span class="badge-quiz${aFaire === 0 ? ' vide' : ''}">${texteAFaire(aFaire)}</span>
          <label><input type="checkbox" data-seulement-a-faire> Seulement à faire</label>
        </div>
      </div>
      <p class="accueil-intro">Un quiz le matin et un le soir, sur les chapitres que tu travailles. Ta meilleure note et ta note perso sont gardées.</p>
      <ul class="liste-quiz-du-jour" data-liste></ul>
      <p class="message-vide" data-vide hidden></p>
    </section>`;

  const liste = ctx.conteneur.querySelector('[data-liste]');
  const vide = ctx.conteneur.querySelector('[data-vide]');
  const filtre = ctx.conteneur.querySelector('[data-seulement-a-faire]');
  const dessiner = () => {
    const visibles = filtrerQuiz(quiz, ctx.progression, filtre.checked);
    liste.innerHTML = visibles.map((resume) => ligneQuiz(resume, ctx.progression)).join('');
    vide.hidden = visibles.length > 0;
    vide.textContent = quiz.length === 0 ? 'Aucun quiz pour l’instant : le prochain arrive à 8 h ou à 20 h.' : 'Tous les quiz sont faits, bravo !';
  };
  filtre.addEventListener('change', dessiner);
  dessiner();
}

function enTeteQuiz(ctx, quiz) {
  return (partie) => {
    const record = ctx.progression.quizDuJour?.[quiz.id];
    const nombre = questionsDeLaPartie(partie, quiz.questions).length;
    const total = quiz.questions.length;
    const intro = partie.selection
      ? `${nombre} question${nombre > 1 ? 's' : ''} ratée${nombre > 1 ? 's' : ''} à refaire.`
      : `${total} question${total > 1 ? 's' : ''}. Clique sur une réponse pour voir la correction.${record ? ` Ta meilleure note : ${record.score} / ${record.total}.` : ''}`;
    return `
        <p class="fil"><a href="#/quiz-du-jour">Quiz du jour</a> · ${echapper(quiz.groupe)}${quiz.importe ? ' <span class="etiquette etiquette-telegram">Telegram</span>' : ''}</p>
        <h1>${echapper(titreQuiz(quiz))}</h1>
        <p class="sous-titre-quiz">${echapper(texteChapitres(quiz.chapitres))}</p>
        <p class="message-vide">${intro}</p>`;
  };
}

function lienCours(ctx) {
  return (question) => {
    const chapitre = ctx.tousLesChapitres.find((candidat) => candidat.cle === question.chapitre);
    return chapitre ? `<p class="revoir-cours"><a href="#/cours/${echapper(chapitre.cle)}">Revoir le cours : ${echapper(chapitre.titre)} →</a></p>` : '';
  };
}

function ajusterHauteur(zone) {
  zone.style.height = 'auto';
  zone.style.height = `${zone.scrollHeight + 2}px`;
}

function brancherNote(ctx, zoneBas, id, formules) {
  zoneBas.innerHTML = `
    <section class="note-perso">
      <div class="note-perso-entete">
        <h2>Ma note</h2>
        <span class="note-perso-etat" data-etat-note role="status"></span>
        <button class="bouton discret" type="button" data-apercu>Aperçu</button>
      </div>
      <textarea class="note-perso-texte" data-note-quiz maxlength="20000" rows="3" aria-label="Ma note sur ce quiz" placeholder="Une erreur repérée, une notion à revoir… (Markdown accepté)"></textarea>
      <div class="note-perso-apercu markdown" data-rendu hidden></div>
    </section>`;

  const texte = zoneBas.querySelector('[data-note-quiz]');
  const rendu = zoneBas.querySelector('[data-rendu]');
  const bouton = zoneBas.querySelector('[data-apercu]');
  const etat = zoneBas.querySelector('[data-etat-note]');
  let minuterie = null;

  texte.value = ctx.noteQuiz(id) ?? '';
  ajusterHauteur(texte);

  texte.addEventListener('input', () => {
    ajusterHauteur(texte);
    ctx.enregistrerNoteQuiz(id, texte.value);
    etat.textContent = '';
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      etat.textContent = 'Enregistré';
    }, DELAI_ENREGISTRE);
  });

  bouton.addEventListener('click', () => {
    const apercu = rendu.hidden;
    if (apercu) {
      rendu.innerHTML = texte.value.trim() ? rendreMarkdown(texte.value, { formules }) : '<p class="message-vide">Ta note est vide.</p>';
      colorerCode(rendu);
    }
    rendu.hidden = !apercu;
    texte.hidden = apercu;
    bouton.textContent = apercu ? 'Modifier' : 'Aperçu';
    if (!apercu) {
      ajusterHauteur(texte);
      texte.focus();
    }
  });

  return () => clearTimeout(minuterie);
}

export async function afficherQuizDuJour(ctx, id) {
  const quiz = await chargerQuizDuJour(id);
  if (ctx.obsolete()) return undefined;
  if (!quiz) {
    ctx.conteneur.innerHTML = `
      <section class="quiz-du-jour">
        <h1>Ce quiz n'existe pas</h1>
        <p class="message-vide">Il a peut-être été supprimé, ou le lien est incomplet.</p>
        <p><a href="#/quiz-du-jour">Voir tous les quiz du jour</a></p>
      </section>`;
    return undefined;
  }

  const formules = quiz.questions.some((question) => optionsDe(question).formules);
  if (formules) await chargerFormules();
  if (ctx.obsolete()) return undefined;
  ctx.definirTitre(titreQuiz(quiz));

  const cle = `jour/${quiz.id}`;
  const melanger = !quiz.importe;
  const enregistree = ctx.partieQuiz(cle);
  const zoneBas = lancerQuiz({
    conteneur: ctx.conteneur,
    questions: quiz.questions,
    partie: partieValide(enregistree, quiz.questions) ? enregistree : nouvellePartie(quiz.questions, null, { melanger }),
    enTete: enTeteQuiz(ctx, quiz),
    optionsDe,
    apresCorrection: lienCours(ctx),
    etiquetteDe: (question) => (question.bonus ? '<span class="etiquette etiquette-bonus">🇬🇧 Bonus</span>' : ''),
    piedScore: () => LIEN_LISTE,
    enregistrerPartie: (partie) => ctx.enregistrerPartieQuiz(cle, partie),
    enregistrerScore: (bonnes, total) => ctx.enregistrerQuizDuJour(quiz.id, bonnes, total),
    melanger,
    messageFin: messageFinQuizDuJour,
  });
  return brancherNote(ctx, zoneBas, quiz.id, formules);
}

function blocDernier(dernier, progression) {
  const etat = etatQuiz(dernier, progression);
  const lien = `#/quiz-du-jour/${echapper(dernier.id)}`;
  const action = etat.etat === 'fait'
    ? `<a class="bouton" href="${lien}">${echapper(texteEtat(etat, dernier.nombreQuestions))} · Revoir</a>`
    : `<a class="bouton principal" href="${lien}">${etat.etat === 'en-cours' ? `Reprendre le quiz (${etat.repondues}/${dernier.nombreQuestions})` : 'Faire le quiz'}</a>`;
  return `
    <span class="encadre-quiz-dernier">Dernier : <strong>${echapper(libelleCreneau(dernier))}</strong> · ${echapper(dernier.groupe)}</span>
    <div class="encadre-quiz-actions">${action}</div>`;
}

export async function remplirEncadreQuizDuJour(ctx, zone) {
  const { active, quiz } = await chargerListeQuiz();
  if (ctx.obsolete() || !zone?.isConnected || !active) return;
  const aFaire = nombreAFaire(quiz, ctx.progression);
  const dernier = quiz[0];
  zone.innerHTML = `
    <div class="encadre-quiz-texte">
      <div class="encadre-quiz-titre"><strong>🧠 Quiz du jour</strong><span class="badge-quiz${aFaire === 0 ? ' vide' : ''}">${texteAFaire(aFaire)}</span></div>
      ${dernier ? blocDernier(dernier, ctx.progression) : '<span class="encadre-quiz-dernier">Aucun quiz pour l’instant : le prochain arrive à 8 h ou à 20 h.</span>'}
    </div>
    <a class="lien-discret" href="#/quiz-du-jour">Voir tous les quiz du jour →</a>`;
  zone.hidden = false;
}

export function dessinerLienQuizDuJour(lien, { active, quiz }, progression, hash) {
  lien.hidden = !active;
  if (!active) return;
  const aFaire = nombreAFaire(quiz, progression);
  const badge = lien.querySelector('[data-badge]');
  badge.textContent = String(aFaire);
  badge.hidden = aFaire === 0;
  const actif = hash === '#/quiz-du-jour' || hash.startsWith('#/quiz-du-jour/');
  lien.classList.toggle('actif', actif);
  if (actif) lien.setAttribute('aria-current', 'page');
  else lien.removeAttribute('aria-current');
}
