import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapitreExisteDans, creerDepotQuiz } from '../serveur/quiz-du-jour.js';
import { dossierQuizParDefaut } from '../serveur/reglages.js';

const DOSSIER_CONTENU = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'contenu');
const REGLAGES_DEPLOIEMENT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'deployer.json');
const USAGE = 'Usage : node scripts/quiz-du-jour.js <ajouter|importer> <fichier.json>';

function echec(message) {
  return { code: 1, sortie: `ERREUR : ${message}` };
}

async function lienDe(env, id) {
  const base = env.ESGI_ADRESSE_SITE || JSON.parse(await fs.readFile(REGLAGES_DEPLOIEMENT, 'utf8')).adresse;
  return `${base.endsWith('/') ? base : `${base}/`}#/quiz-du-jour/${id}`;
}

export async function executer(args, { env = process.env, maintenant = new Date(), dossierContenu = DOSSIER_CONTENU } = {}) {
  try {
    const [commande, fichier] = args;
    if (!['ajouter', 'importer'].includes(commande)) return echec(`commande inconnue. ${USAGE}`);
    if (!fichier) return echec(USAGE);
    let quiz;
    try {
      quiz = JSON.parse(await fs.readFile(fichier, 'utf8'));
    } catch (erreur) {
      if (erreur instanceof SyntaxError) return echec(`${fichier} n’est pas un JSON valide (${erreur.message})`);
      return echec(`lecture de ${fichier} impossible (${erreur.message})`);
    }
    const dossier = env.ESGI_QUIZ_DU_JOUR || dossierQuizParDefaut();
    await fs.mkdir(dossier, { recursive: true });
    const depot = creerDepotQuiz(dossier, { chapitreExiste: chapitreExisteDans(dossierContenu) });
    if (commande === 'importer') {
      const stocke = await depot.importer(quiz);
      return { code: 0, sortie: `OK : importé ${stocke.id}` };
    }
    const stocke = await depot.ajouter(quiz, { maintenant });
    const n = stocke.questions.length;
    return {
      code: 0,
      sortie: `OK : 🧠 Quiz du ${stocke.moment} prêt : ${stocke.groupe} (${n} questions) → ${await lienDe(env, stocke.id)}`,
    };
  } catch (erreur) {
    return echec(erreur.message);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { code, sortie } = await executer(process.argv.slice(2));
  console.log(sortie);
  process.exitCode = code;
}
