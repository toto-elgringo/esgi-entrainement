import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { executer } from '../scripts/quiz-du-jour.js';
import { creerDossierTemporaire, supprimerDossier } from './aide.js';

const MAINTENANT = new Date('2026-11-28T09:00:00+01:00');

function question() {
  return {
    chapitre: 'rust/01-bases',
    question: 'Que fait `clone` ?',
    choix: ['Copie en profondeur', 'Déplace', 'Emprunte', 'Libère'],
    reponse: 0,
    explication: 'clone fait une copie en profondeur de la valeur.',
  };
}

function quiz() {
  return {
    groupe: 'Rust',
    chapitres: [{ cle: 'rust/01-bases', titre: 'Bases' }],
    questions: [question(), question()],
  };
}

const ADRESSE = JSON.parse(await fs.readFile(new URL('../scripts/deployer.json', import.meta.url), 'utf8')).adresse;

describe('script quiz-du-jour', () => {
  let racine;
  let dossierContenu;
  let dossierQuiz;
  let env;

  async function ecrireFichier(nom, contenu) {
    const chemin = path.join(racine, nom);
    await fs.writeFile(chemin, typeof contenu === 'string' ? contenu : JSON.stringify(contenu));
    return chemin;
  }

  before(async () => {
    racine = await creerDossierTemporaire();
    dossierContenu = path.join(racine, 'contenu');
    await fs.mkdir(path.join(dossierContenu, 'rust', '01-bases'), { recursive: true });
    dossierQuiz = path.join(racine, 'quiz', 'sous-dossier');
    env = { ESGI_QUIZ_DU_JOUR: dossierQuiz };
  });

  after(async () => {
    await supprimerDossier(racine);
  });

  it('ajoute un quiz et renvoie le message avec le lien', async () => {
    const fichier = await ecrireFichier('quiz.json', quiz());
    const resultat = await executer(['ajouter', fichier], { env, maintenant: MAINTENANT, dossierContenu });
    assert.deepEqual(resultat, {
      code: 0,
      sortie: `OK : 🧠 Quiz du matin prêt : Rust (2 questions) → ${ADRESSE}#/quiz-du-jour/2026-11-28-matin`,
    });
    const stocke = JSON.parse(await fs.readFile(path.join(dossierQuiz, '2026-11-28-matin.json'), 'utf8'));
    assert.equal(stocke.id, '2026-11-28-matin');
  });

  it('utilise ESGI_ADRESSE_SITE pour le lien', async () => {
    const fichier = await ecrireFichier('quiz-adresse.json', quiz());
    const resultat = await executer(['ajouter', fichier], {
      env: { ...env, ESGI_ADRESSE_SITE: 'https://exemple.test/site/' },
      maintenant: new Date('2026-11-28T18:00:00+01:00'),
      dossierContenu,
    });
    assert.equal(resultat.code, 0);
    assert.ok(resultat.sortie.startsWith('OK : 🧠 Quiz du soir prêt : Rust (2 questions) → https://exemple.test/site/#/quiz-du-jour/2026-11-28-soir'));
  });

  it('refuse un JSON illisible sans rien écrire', async () => {
    const dossier = path.join(racine, 'vide');
    const fichier = await ecrireFichier('casse.json', '{ pas du json');
    const resultat = await executer(['ajouter', fichier], { env: { ESGI_QUIZ_DU_JOUR: dossier }, maintenant: MAINTENANT, dossierContenu });
    assert.equal(resultat.code, 1);
    assert.ok(resultat.sortie.startsWith('ERREUR : '));
    assert.match(resultat.sortie, /JSON/);
    assert.deepEqual(await fs.readdir(dossier).catch(() => []), []);
  });

  it('refuse un quiz invalide avec les erreurs', async () => {
    const mauvais = quiz();
    mauvais.questions[0].explication = 'Rien à voir.';
    const fichier = await ecrireFichier('mauvais.json', mauvais);
    const resultat = await executer(['ajouter', fichier], { env, maintenant: MAINTENANT, dossierContenu });
    assert.equal(resultat.code, 1);
    assert.ok(resultat.sortie.startsWith('ERREUR : '));
    assert.match(resultat.sortie, /question 1/);
  });

  it('refuse une commande inconnue ou un fichier manquant', async () => {
    const inconnue = await executer(['detruire', 'x.json'], { env, maintenant: MAINTENANT, dossierContenu });
    assert.equal(inconnue.code, 1);
    assert.ok(inconnue.sortie.startsWith('ERREUR : '));
    const sansFichier = await executer(['ajouter'], { env, maintenant: MAINTENANT, dossierContenu });
    assert.equal(sansFichier.code, 1);
    assert.match(sansFichier.sortie, /Usage/);
    const introuvable = await executer(['ajouter', path.join(racine, 'absent.json')], { env, maintenant: MAINTENANT, dossierContenu });
    assert.equal(introuvable.code, 1);
    assert.ok(introuvable.sortie.startsWith('ERREUR : '));
  });

  it('importe un ancien quiz', async () => {
    const ancien = { ...quiz(), creeLe: '2026-11-20T08:00:00.000Z', moment: 'soir' };
    const fichier = await ecrireFichier('ancien.json', ancien);
    const resultat = await executer(['importer', fichier], { env, maintenant: MAINTENANT, dossierContenu });
    assert.equal(resultat.code, 0);
    assert.match(resultat.sortie, /^OK : importé \d{4}-\d{2}-\d{2}-soir$/);
  });
});
