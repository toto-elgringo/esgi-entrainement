# ESGI Entraînement

Cours, quiz et exercices corrigés automatiquement pour les cours de l'ESGI : **Maths pour l'informatique**, **Maths pour le big data**, **Combinatoire et complexité**, **Algorithmique avancée (C)**, **Scripting Python**, **Rust**, **Rust avancé**, **Anglais professionnel (TOEIC)** et **Cours électif (SIG)**.

Le site tourne sur ton ordinateur : le code des exercices est compilé ou lancé par tes propres outils, et les erreurs s'affichent directement dans la page. Il marche sans internet (les bibliothèques sont dans `vendor/`).

## Lancer le site

Installe [Node.js](https://nodejs.org) (version 22 ou plus), puis :

```bash
git clone https://github.com/toto-elgringo/esgi-entrainement.git
cd esgi-entrainement
npm start
```

Le site s'ouvre sur http://localhost:3001. Ta progression est enregistrée dans ton navigateur ; l'encadré « Sauvegarde » permet de l'exporter dans un fichier pour changer d'ordinateur.

> **Tu utilisais http://localhost:3000 ?** Le port a changé et le navigateur garde une progression par adresse : rien n'est perdu. Lance une fois le site sur l'ancien port (`PORT=3000 npm start`, ou dans PowerShell `$env:PORT=3000; npm start`), clique sur « Tout exporter », relance-le normalement, puis « Tout importer ».

Sous Windows, `scripts/lancer.bat` lance le site en un double-clic (pratique pour un raccourci sur le bureau).

## Réglages (variables d'environnement)

| Variable | Rôle | Par défaut |
|---|---|---|
| `PORT` | port du site | `3001` |
| `DOSSIER_SUPPORTS` | dossier des supports originaux (PDF, HTML des profs) affichés dans le site | `~/Obsidian/Second Cerveau/Cours - ESGI` |
| `ESGI_CLAUDE` | commande lancée à la place de Claude Code (pour essayer la synchro, ex. `tests/faux-claude.js`) | `claude` |
| `ESGI_SYNCHRO` | `desactivee` coupe les synchros MyGES et Schooding | `active` |
| `ESGI_PROGRESSION` | fichier où enregistrer aussi la progression sur le serveur | aucun (navigateur seulement) |
| `ESGI_QUIZ_DU_JOUR` | dossier des quiz du jour | aucun (quiz du jour cachés) |
| `ESGI_ADRESSES` | autres adresses permises, séparées par des virgules (serveur derrière un site web) | aucune |
| `ESGI_CHEMIN` | dossier du site à cette adresse, ex. `/esgi-entrainement/` : le jeton de session reste limité à ce dossier, en HTTPS | aucun |
| `ESGI_ENFERMEMENT` | `bwrap` enferme chaque programme lancé (Linux), obligatoire avec `ESGI_ADRESSES` | aucun |

Une valeur inconnue arrête le démarrage avec un message. Exemple : `PORT=3002 DOSSIER_SUPPORTS="D:/Cours" npm start`, ou dans PowerShell `$env:PORT=3002; npm start`.

## Récupérer les nouveaux cours (MyGES et Schooding)

1. Crée un fichier `.env` à la racine du projet (il n'est jamais envoyé sur GitHub) avec ces quatre lignes, à remplir :

   ```
   MYGES_IDENTIFIANT=ton_identifiant_myges
   MYGES_MOT_DE_PASSE=ton_mot_de_passe
   SCHOODING_IDENTIFIANT=ton_login_schooding
   SCHOODING_MOT_DE_PASSE=ton_mot_de_passe
   ```

   Les identifiants sont ceux des pages de connexion, pas ton adresse e-mail.
2. Lance le site, puis clique sur « Télécharger les nouveaux cours » (MyGES) ou « Télécharger depuis Schooding » sur la page de choix de la matière.

Les supports déjà téléchargés sont ignorés. Les nouveaux sont rangés dans le dossier `Sources` de chaque matière du vault Obsidian, puis Claude Code crée en arrière-plan les notes et les exercices. S'il n'y a rien de nouveau, le site affiche « Aucun nouveau cours ». Les vidéos Schooding sont téléchargées seulement si [yt-dlp](https://github.com/yt-dlp/yt-dlp) est installé.

Si l'ordinateur s'éteint (ou si Claude s'arrête) avant la fin, les cours téléchargés restent notés comme « pas encore intégrés » : au prochain `npm start`, Claude reprend tout seul là où il en était. Après 3 essais ratés, ou si tu as cliqué sur « Arrêter », il attend que tu cliques sur « Reprendre l'intégration ».

### À savoir sur Claude Code

La synchro lance [Claude Code](https://claude.com/claude-code) sans te demander de confirmation : il peut lire et modifier le contenu du site et les notes de cours, et lancer seulement quelques commandes du projet (vérification du contenu, tests, recherche de vidéos). Il ne peut pas modifier le code du site, et le Web, `git push` et la lecture de `.env` lui sont interdits.

Ces interdictions ont une limite : la vérification du contenu exécute sur ton ordinateur, avec tes droits, les solutions d'exercices qu'il écrit. Il travaille à partir de fichiers venus de MyGES et Schooding : ne lance la synchro que sur ton propre compte, et relis ce qui a changé (`git diff`) avant de l'enregistrer.

## Outils pour les exercices de code

| Matière | Outil | Installation (Windows) |
|---|---|---|
| Rust, Rust avancé | cargo (+ clippy) | [rustup](https://rustup.rs), puis `rustup component add clippy` |
| Scripting Python | Python 3.8+ | [python.org](https://www.python.org/downloads/) (coche « Add python.exe to PATH ») |
| Algorithmique avancée | gcc | `winget install BrechtSanders.WinLibs.POSIX.UCRT` puis ouvre un nouveau terminal · macOS : `xcode-select --install` · Linux : `sudo apt install gcc` |

Les matières sans code (maths, combinatoire, anglais, électif) ne demandent rien de plus. Après avoir installé un outil, clique sur « Revérifier les outils » dans la page de la matière.

## Tests

| Commande | Rôle |
|---|---|
| `npm test` | tous les tests (ceux qui compilent ou ouvrent Chrome se sautent si l'outil manque) |
| `npm run test:rapide` | tests sans compilation réelle, format du contenu compris |
| `npm run couverture` | tests avec la couverture du code |
| `npm run types` | noms cassés ou inutiles dans le code (télécharge TypeScript la première fois) |
| `npm run verifier-contenu` | vérifie tout le contenu (lance chaque solution) |
| `npm run verifier-contenu -- --format` | vérifie seulement le format, en quelques secondes |

## Pour aller plus loin

[Ajouter du contenu](CONTENU.md) · [Architecture](docs/architecture.md) · [Progression](docs/progression.md) · [Examens blancs](docs/examens-blancs.md) · [Quiz du jour](docs/quiz-du-jour.md) · [Déploiement](docs/deploiement.md) · [MyGES](docs/myges-api.md) · [Schooding](docs/schooding.md)
