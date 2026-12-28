import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it } from 'node:test';
import { dossierSupportsParDefaut, lireAdresses, lireReglages, messagePortOccupe, PORT_PAR_DEFAUT } from '../serveur/reglages.js';

describe('réglages du serveur', () => {
  it('lit la liste des adresses permises', () => {
    assert.deepEqual(lireAdresses(' monserveur, 100.64.0.1 ,,MONSERVEUR.exemple.ts.net '), ['monserveur', '100.64.0.1', 'monserveur.exemple.ts.net']);
  });

  it('renvoie une liste vide sans réglage', () => {
    assert.deepEqual(lireAdresses(undefined), []);
    assert.deepEqual(lireAdresses(''), []);
  });

  it('donne les valeurs par défaut', () => {
    assert.deepEqual(lireReglages({}, { maison: '/maison' }), {
      port: PORT_PAR_DEFAUT,
      dossierSupports: dossierSupportsParDefaut('/maison'),
      claude: { commande: 'claude', args: [] },
      adresses: [],
      chemin: null,
      synchroDesactivee: false,
      progression: null,
      quizDuJour: null,
    });
  });

  it('lit toutes les variables', () => {
    const racine = path.resolve('projet');
    const reglages = lireReglages({
      PORT: '3055',
      DOSSIER_SUPPORTS: '/cours',
      ESGI_CLAUDE: 'tests/faux-claude.js',
      ESGI_ADRESSES: 'monserveur',
      ESGI_CHEMIN: '/esgi-entrainement/',
      ESGI_SYNCHRO: 'desactivee',
      ESGI_PROGRESSION: '/p.json',
      ESGI_QUIZ_DU_JOUR: '/quiz',
    }, { racine });
    assert.deepEqual(reglages, {
      port: 3055,
      dossierSupports: '/cours',
      claude: { commande: process.execPath, args: [path.join(racine, 'tests', 'faux-claude.js')] },
      adresses: ['monserveur'],
      chemin: '/esgi-entrainement/',
      synchroDesactivee: true,
      progression: '/p.json',
      quizDuJour: '/quiz',
    });
  });

  it('refuse une valeur inconnue au lieu de l’ignorer', () => {
    for (const env of [{ PORT: 'abc' }, { PORT: '70000' }, { ESGI_SYNCHRO: 'désactivée' }, { ESGI_CHEMIN: 'esgi' }, { ESGI_CHEMIN: '/a;b/' }]) {
      const [nom] = Object.keys(env);
      assert.throws(() => lireReglages(env), new RegExp(`^Error: ${nom} `), JSON.stringify(env));
    }
  });

  it('propose le port suivant quand le port est occupé', () => {
    assert.match(messagePortOccupe(3001), /PORT=3002 npm start/);
    assert.match(messagePortOccupe(65535), /PORT=65534 npm start/);
  });
});
