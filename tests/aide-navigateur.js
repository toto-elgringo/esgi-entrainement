import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { creerDossierTemporaire, supprimerDossier } from './aide.js';

const CHEMINS = [
  process.env.ESGI_NAVIGATEUR,
  path.join(process.env.PROGRAMFILES ?? '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
  path.join(process.env['PROGRAMFILES(X86)'] ?? '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
  path.join(process.env['PROGRAMFILES(X86)'] ?? '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];

export const navigateurTrouve = CHEMINS.find((chemin) => chemin && path.isAbsolute(chemin) && fs.existsSync(chemin)) ?? null;

const attendreUnPeu = (delai) => new Promise((resoudre) => setTimeout(resoudre, delai));

async function attendre(condition, message, delai = 10_000) {
  const limite = Date.now() + delai;
  for (;;) {
    const valeur = await condition();
    if (valeur) return valeur;
    if (Date.now() > limite) throw new Error(`Trop long : ${message}`);
    await attendreUnPeu(25);
  }
}

async function connecter(adresse) {
  const prise = new WebSocket(adresse);
  await new Promise((resoudre, rejeter) => {
    prise.addEventListener('open', resoudre, { once: true });
    prise.addEventListener('error', () => rejeter(new Error('Navigateur injoignable')), { once: true });
  });
  const demandes = new Map();
  const ecouteurs = new Set();
  let numero = 0;
  prise.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id === undefined) {
      ecouteurs.forEach((ecouteur) => ecouteur(message));
      return;
    }
    const { resoudre, rejeter } = demandes.get(message.id);
    demandes.delete(message.id);
    if (message.error) rejeter(new Error(message.error.message));
    else resoudre(message.result);
  });
  return {
    envoyer: (method, params = {}, sessionId) => new Promise((resoudre, rejeter) => {
      numero += 1;
      demandes.set(numero, { resoudre, rejeter });
      prise.send(JSON.stringify({ id: numero, method, params, sessionId }));
    }),
    ecouter: (ecouteur) => ecouteurs.add(ecouteur),
    fermer: () => prise.close(),
  };
}

const TOUCHES = { Tab: 9, Enter: 13, Escape: 27, ArrowLeft: 37, ArrowRight: 39 };

async function creerPage(lien, adresseSite) {
  const { browserContextId } = await lien.envoyer('Target.createBrowserContext');
  const { targetId } = await lien.envoyer('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await lien.envoyer('Target.attachToTarget', { targetId, flatten: true });
  const envoyer = (methode, params) => lien.envoyer(methode, params, sessionId);
  const erreurs = [];
  const requetes = [];
  lien.ecouter((message) => {
    if (message.sessionId !== sessionId) return;
    if (message.method === 'Runtime.exceptionThrown') erreurs.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
    if (message.method === 'Network.requestWillBeSent') requetes.push(message.params.request.url.replace(adresseSite, ''));
    if (message.method === 'Page.javascriptDialogOpening') envoyer('Page.handleJavaScriptDialog', { accept: true });
  });
  await Promise.all(['Page', 'Runtime', 'Network'].map((domaine) => envoyer(`${domaine}.enable`)));
  await envoyer('Emulation.setFocusEmulationEnabled', { enabled: true });

  async function lire(expression) {
    const { result, exceptionDetails } = await envoyer('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }

  const page = {
    erreurs,
    requetes,
    envoyer,
    lire,
    taille: (width, height) => envoyer('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }),
    attendre: (expression, delai) => attendre(() => lire(`Boolean(${expression})`).catch(() => false), expression, delai),
    voir: (selecteur, delai) => page.attendre(`document.querySelector(${JSON.stringify(selecteur)})`, delai),
    prete: () => page.attendre('document.querySelector("#contenu") && !document.querySelector("#contenu").hasAttribute("aria-busy")'),
    texte: (selecteur) => lire(`document.querySelector(${JSON.stringify(selecteur)})?.textContent.replace(/\\s+/g, ' ').trim() ?? null`),
    async ouvrir(chemin = '') {
      const { errorText } = await envoyer('Page.navigate', { url: `${adresseSite}/${chemin}` });
      if (errorText) throw new Error(errorText);
      await page.prete();
    },
    async aller(hash) {
      await lire(`location.hash = ${JSON.stringify(hash)}`);
      await attendreUnPeu(20);
      await page.prete();
    },
    async cliquer(selecteur) {
      await page.voir(selecteur);
      await lire(`document.querySelector(${JSON.stringify(selecteur)}).click()`);
    },
    ecrire: (texte) => envoyer('Input.insertText', { text: texte }),
    async touche(key, { maj = false } = {}) {
      const params = { key, code: key, windowsVirtualKeyCode: TOUCHES[key], modifiers: maj ? 8 : 0 };
      await envoyer('Input.dispatchKeyEvent', { type: key === 'Enter' ? 'keyDown' : 'rawKeyDown', text: key === 'Enter' ? '\r' : undefined, ...params });
      await envoyer('Input.dispatchKeyEvent', { type: 'keyUp', ...params });
    },
    fermer: () => lien.envoyer('Target.disposeBrowserContext', { browserContextId }),
  };
  await page.taille(1280, 800);
  return page;
}

export async function lancerNavigateur(adresseSite) {
  const profil = await creerDossierTemporaire();
  const processus = spawn(navigateurTrouve, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', '--no-default-browser-check',
    '--disable-gpu', '--disable-extensions', '--disable-background-networking', ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank',
  ], { stdio: 'ignore' });
  const fini = new Promise((resoudre) => processus.once('exit', resoudre));
  const fichierPort = path.join(profil, 'DevToolsActivePort');
  const contenu = await attendre(() => {
    try {
      const lignes = fs.readFileSync(fichierPort, 'utf8').split('\n');
      return lignes[1] ? lignes : null;
    } catch {
      return null;
    }
  }, 'démarrage du navigateur', 30_000);
  const lien = await connecter(`ws://127.0.0.1:${contenu[0].trim()}${contenu[1].trim()}`);
  return {
    nouvellePage: () => creerPage(lien, adresseSite),
    async fermer() {
      await lien.envoyer('Browser.close').catch(() => {});
      await Promise.race([fini, attendreUnPeu(5000)]);
      processus.kill();
      await supprimerDossier(profil).catch(() => {});
    },
  };
}
