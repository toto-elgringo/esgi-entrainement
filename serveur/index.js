import { exec } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { creerSommaires } from './contenu-code.js';
import { verifierEnfermement } from './enfermement.js';
import { creerSynchro } from './myges/synchro.js';
import { creerProgression } from './progression.js';
import { creerDepotQuiz } from './quiz-du-jour.js';
import { lireReglages, messagePortOccupe } from './reglages.js';
import { prechauffer } from './rust.js';
import { creerSynchroSchooding } from './schooding/synchro.js';
import { creerServeur } from './serveur.js';
import { creerSynchroDesactivee } from './synchro-desactivee.js';
import { creerVerrou } from './synchro.js';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function preparerReglages() {
  try {
    const reglages = lireReglages(process.env, { racine });
    verifierEnfermement({ adresses: reglages.adresses });
    return reglages;
  } catch (erreur) {
    console.error(erreur.message);
    process.exit(1);
  }
}

const reglages = preparerReglages();
const { port } = reglages;

function ouvrirNavigateur(adresse) {
  const commandes = { win32: `start "" "${adresse}"`, darwin: `open "${adresse}"` };
  exec(commandes[process.platform] ?? `xdg-open "${adresse}"`, () => {});
}

const verrou = creerVerrou();

function preparerSynchro(nom, cle, creer) {
  if (reglages.synchroDesactivee) return creerSynchroDesactivee(nom);
  return creer({
    vault: reglages.dossierSupports,
    fichierEnv: path.join(racine, '.env'),
    fichierSuivi: path.join(racine, `${cle}-suivi.json`),
    fichierMatieres: path.join(racine, `${cle}-matieres.json`),
    fichierAttente: path.join(racine, `${cle}-a-integrer.json`),
    dossierProjet: racine,
    claude: reglages.claude,
    verrou,
  });
}

const synchros = {
  myges: preparerSynchro('MyGES', 'myges', creerSynchro),
  schooding: preparerSynchro('Schooding', 'schooding', creerSynchroSchooding),
};
const dossierContenu = path.join(racine, 'contenu');
const sommaires = creerSommaires(dossierContenu);
const serveur = creerServeur({
  racine,
  dossierContenu,
  dossierSupports: reglages.dossierSupports,
  synchros,
  adresses: reglages.adresses,
  chemin: reglages.chemin,
  progression: reglages.progression ? creerProgression(reglages.progression) : null,
  quizDuJour: reglages.quizDuJour ? creerDepotQuiz(reglages.quizDuJour) : null,
  sommaires,
});

function quitter() {
  for (const synchro of Object.values(synchros)) synchro.couper();
  process.exit(0);
}

process.on('SIGINT', quitter);
process.on('SIGTERM', quitter);

serveur.on('error', (erreur) => {
  if (erreur.code === 'EADDRINUSE') {
    console.error(messagePortOccupe(port));
    process.exit(1);
  }
  throw erreur;
});

function reprendre(synchro) {
  synchro.reprendreAuDemarrage().then((etat) => {
    if (etat.etape === 'claude') console.log(`Reprise de l’intégration ${synchro.nom} (${etat.enAttente.length} fichier(s)).`);
  }).catch((erreur) => console.error(`Reprise de la synchro ${synchro.nom} impossible : ${erreur.message}`));
}

serveur.listen(port, '127.0.0.1', () => {
  const adresse = `http://localhost:${port}`;
  console.log(`ESGI Entraînement lancé sur ${adresse} (Ctrl + C pour arrêter)`);
  if (!process.argv.includes('--sans-navigateur')) ouvrirNavigateur(adresse);
  sommaires.preparer();
  prechauffer().catch(() => {});
  Object.values(synchros).forEach(reprendre);
});
