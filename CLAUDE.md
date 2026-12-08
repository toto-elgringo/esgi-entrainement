# ESGI Entraînement

## Description

Site d'entraînement pour **tous les cours de l'ESGI** : Maths pour l'informatique, Maths pour le big data, Examens blancs (sujets d'entraînement chronométrés), Combinatoire et complexité, Algorithmique avancée (C), Scripting Python, Rust, Rust avancé, Anglais professionnel (TOEIC) et Cours électif (SIG). Chaque chapitre propose un cours résumé, un quiz et des exercices corrigés automatiquement (pour Rust avancé : questions de cours sur du code, pas de code à écrire). Dépôt public partagé avec la classe.

- En local (`npm start`) et sur hermes (`https://hermes.tail8c471a.ts.net/esgi-entrainement/`, derrière le Caddy du hub hermes-sites, service `esgi-entrainement` sur `127.0.0.1:3000`). Plus de GitHub Pages. La synchro MyGES / Schooding se fait seulement en local ; `/commit -merge` met hermes à jour (voir « Déploiement sur hermes »). Le code des exercices et des exemples du cours est compilé ou lancé par les outils de la machine (cargo, Python 3, gcc), et les erreurs s'affichent en couleur dans la page.
- Les notes sources sont dans le vault Obsidian : `C:\Users\totoa\Obsidian\Claude Note\Cours - ESGI\<matière>\`.

## Stack technique

- Site : HTML / CSS / JavaScript pur (modules ES), **aucune dépendance npm**, pas de build.
- Bibliothèques hébergées dans `vendor/` (plus aucun CDN, le site marche sans internet) : CodeMirror 5.65.16 (éditeur Rust, Python, C ; addons searchcursor, match-highlighter, comment, keymap sublime pour les raccourcis), KaTeX 0.16.9 (formules), marked 12.0.2 (Markdown), highlight.js 11.9.0. CodeMirror, KaTeX et les animations sont chargés seulement quand une page en a besoin (`js/chargeur.js`, `import()` dans `js/animations/index.js`).
- Progression : `localStorage` (clé `esgi-entrainement`) : exercices réussis, meilleurs scores et parties de quiz en cours (`partiesQuiz`), saisies, code, affichage de chaque exercice (`affichages` : indices, solution ouverte, dernier résultat, entrée du programme). Tout est repris quand on revient sur la page. Écritures regroupées (300 ms, immédiates pour réussite / score / thème), relues avant chaque écriture et rechargées sur l'événement `storage` : plusieurs onglets ne s'écrasent plus. La matière choisie est propre à chaque onglet (`sessionStorage`, clé `esgi-entrainement-matiere`, gardée au rechargement) : deux onglets peuvent être sur deux matières ; un nouvel onglet part de la dernière matière choisie. Stockage plein → notification (`js/notification.js`). Résultat gardé : 4 000 caractères par texte, 20 tests. Export / import dans un fichier JSON (`{ format, version, progression }`) depuis l'encadré « Sauvegarde » (page de choix de la matière et accueil de chaque matière), pour changer d'ordinateur. Sur hermes, la progression est aussi enregistrée sur le serveur, dans le fichier donné par `ESGI_PROGRESSION` (`/api/progression`) : fusion par `js/fusion-progression.js` (exercice réussi et meilleur score gardés, remise à zéro jamais annulée), synchronisation de la page par `js/synchro-progression.js` (changements en attente gardés dans le `localStorage` et renvoyés, état du serveur relu à l'ouverture et au retour sur la page). Sans la variable, rien n'est envoyé.
- Quiz du jour : parties de progression `quizDuJour` (id du quiz → `{ score, total }`, meilleure note gardée, remise à zéro comme `quiz`) et `notesQuiz` (id → note perso, 1 à 20 000 caractères, dernière modification gagnante, vide = supprimée). « Remettre ma progression à zéro » **garde `notesQuiz`** (`PARTIES_GARDEES_A_ZERO`) ; l'export / import JSON les contient. La partie en cours est dans `partiesQuiz` sous la clé `jour/<id>`. Ces parties ne touchent pas `quiz`, donc pas la rotation de `esgi-quiz.py`.
- Examens blancs (03/12/2026) : matière `examens-blancs` du domaine `maths` (`MATIERES_AVEC_CHRONO` dans `js/domaines.js`). Chapitres 13, 16 (aussi dans leur matière) et 17 à 20 (feuille d'entraînement aux examens finaux 3IABD, une partie par sujet, aussi dans `big-data` ; PDF dans le vault `Maths pour le big data/Sources/Entraînement examens finaux/`). Chrono libre par sujet : partie de progression `chronos` (clé du chapitre → `{ cumul, demarreLe, essais: [{ finiLe, duree, reussis, total }] }`, 30 essais gardés, dernière écriture gagnante, remis à zéro avec la progression), logique pure dans `js/chrono.js`, affichage dans `js/vues/chrono.js` : chrono dans l'entête (`#chrono`, visible sur les pages du sujet ou tant qu'un chrono tourne), panneau en haut du cours (durée conseillée `duree` du `chapitre.json`, en orange une fois dépassée, historique, « Effacer mes réponses de ce sujet »), résumé sur les cartes. Sujets rangés en sous-sections par grande matière (`MATIERES_PAR_SECTION` et `SECTIONS` dans `js/domaines.js`, `trierParSection` / `sectionsDeChapitres` dans `js/parcours.js`) : titre de section dans le menu et sur l'accueil (« Sujets »), une section n'apparaît que si elle a un sujet. Une matière déclarée par plusieurs `programme.json` est fusionnée par le catalogue (`fusionnerMatieres`, `domaine: null` si mélangée). Le temps est calculé depuis `demarreLe` : il continue en changeant de page ou en fermant l'onglet, jusqu'à « Pause ». Partiels (08/12/2026) : champ `examen` du `chapitre.json` (ex. `"Partiel 1"`) = sous-section dans la grande matière (menu `sous-section-menu`, accueil `sous-titre-section`, `parties` de `sectionsDeChapitres`), sujets sans `examen` d'abord puis tri naturel. Les 6 sujets de maths sont dans « Partiel 1 ». Un chapitre de code peut aller dans les examens blancs avec `matieres`, `duree` et `examen` dans son `chapitre.json` (repris par le sommaire, `matieres` du catalogue) : Python `07`/`08-partiel-1-sujet-a|b` (code seulement), Algo `c/11`/`12-partiel-1-sujet-a|b` (QCM + textes à trous + code).
- Fiches de révision (04/12/2026) : `fiche.md` facultatif dans le dossier d'un chapitre (format dans `CONTENU.md`, « Fiches de révision », contrôlé par `verifier-contenu`) ; le sommaire de l'API ajoute `fiche: true`. Matière virtuelle `fiches` (« Fiches de révision », ajoutée par le catalogue s'il existe une fiche, logique pure dans `js/fiches.js`) : une section repliable par matière dans le menu (sans les examens blancs ; une fiche commune à deux matières apparaît dans les deux), accueil en cartes, vue `#/fiche/<domaine>/<chapitre>` (`js/vues/fiches.js`). Panneau de droite (`js/panneau-fiches.js`, `<aside id="panneau-fiches">`) : bouton « Fiches » de l'entête ou Ctrl+Maj+B, choix matière + cours, « ↺ Fiche du cours ouvert », largeur réglable à la poignée (double-clic : largeur normale), état gardé dans `fiches` du stockage (`{ ouvert, matiere, cle, largeur }`, local seulement, gardé à la remise à zéro) ; sur téléphone il glisse par-dessus. Bouton « Fiche de révision » en bas du cours.
- Quiz : bouton « ↺ Réinitialiser le quiz » dans la barre du compteur (visible dès une réponse ou en revue des ratées), meilleur score gardé ; en fin de quiz : refaire les ratées ou tout recommencer.
- Explications : chaque question d'exercice à réponses a une `explication` obligatoire (validée), affichée en Markdown sous la question après « Vérifier », juste ou fausse (« Pourquoi ? ») ; explications de quiz rendues en Markdown complet (tableaux, listes, code). Style imposé partout (cours, quiz, exercices) : « bête mais complet », pas à pas, « À retenir » (`CONTENU.md`, section « Style des explications »).
- Exercices (maths et code) : bouton « ↺ Recommencer l’exercice » (confirmation) : `stockage.reinitialiserExercice(cle)` efface essais / réussite, saisies, code et affichage de cet exercice, puis la vue est réaffichée.
- Menu latéral rangeable (☰ ou Ctrl+B, état gardé dans `menuRange`) ; sur téléphone, ☰ le fait glisser par-dessus avec un fond assombri (un clic hors du menu le ferme).
- Responsive (01/12/2026) : paliers 800 px (menu glissant, entête compacte), 480 px (seulement « 0 / 142 » dans l'entête, marges réduites). Contenu sur toute la largeur (04/12/2026 : plus de `max-width` sur cours, quiz, exercices, accueil). Exercice de code sur une colonne quand la zone de contenu fait moins de 860 px (classe `contenu-etroit` posée par un `ResizeObserver` dans `app.js`, tient compte des deux menus). Grilles en `minmax(min(Xpx, 100%), 1fr)` pour tenir à 320 px. Vérifié par captures Chrome sans fenêtre (320, 375, 800, 1024, 1280 px).
- Le logo « ESGI Entraînement » de l'en-tête ramène toujours à la page « Choisis ta matière » (la matière courante est oubliée). Chaque carte de matière a une barre de progression en bas (couleur de la matière, verte quand tout est réussi).
- Thème sombre par défaut, mode clair avec le bouton ☀/☾ (`theme` dans le stockage, appliqué avant l'affichage par un petit script dans `index.html`). Toutes les couleurs sont des variables CSS redéfinies sous `:root[data-theme="clair"]` (y compris éditeur, couleurs du code highlight.js écrites dans `style.css`, sortie du terminal et accents par matière).
- Exercices de code : Ctrl+S enregistre puis vérifie (dans les exemples du cours : exécute). Raccourcis d'édition façon VS Code dans `js/code/raccourcis.js` (commandes de `keymap/sublime.js` + copie de lignes maison), Alt+clic pour déposer des curseurs, curseurs affichés sur chaque sélection. Toutes les occurrences du texte sélectionné (mot ou plus long, sur une ligne) sont surlignées (addon `match-highlighter`, réglages `SURBRILLANCE_OCCURRENCES` dans `editeur.js`, couleurs `--code-occurrence`).
- Serveur local : Node.js 20+ sans dépendance (`http`, `child_process`).
  - Rust : `cargo clippy` (ou `cargo check`) puis `cargo build` / `cargo test --no-run`, édition 2024, debug.
  - Python : Python 3.8+ (`python`, `py -3` ou `python3`), `-X utf8 -B`, vérification de syntaxe (`compile()`) et exécution dans un seul lancement ; tests = code importé + fonctions `test_…`.
  - C : `gcc -std=c17 -Wall -Wextra -O0`, sortie non tamponnée, plantages expliqués (segmentation, pile, division par zéro) ; tests = `main` de l'élève renommé + `tests.c` avec `VERIFIER_EGAL` / `VERIFIER` / `BILAN`.
  - Résultat des tests : le serveur renvoie `tests` (un enregistrement par test : nom, appel, obtenu, attendu, condition ou erreur) ; la page affiche une carte « Appel (valeur lue) / Sortie obtenue / Attendu » par test raté, puis la sortie complète repliée. Rust : lu dans la panique + le code source ; Python : `assert` relus par le lanceur (`tests.py`) ; C : lignes `@TEST` écrites par les macros.
  - Exécution 10 s max (tout l'arbre de processus est tué, `taskkill /T`), annulée si la page ferme la requête, entrée standard possible (`entree.txt`). Sortie renvoyée coupée à 20 000 caractères. Lignes `RESULTAT` / `@TEST` signées par un marqueur aléatoire (`ESGI_MARQUEUR`) pour Python et C. Programme bloqué par Windows → statut `lancement_bloque`. « Essayer » en Rust : `cargo build` seul ; atelier Rust préchauffé au démarrage.
- Tests : `node:test`.

## Structure du projet

```
index.html, style.css, favicon.svg, favicon.ico (icône du raccourci du bureau)
js/
  app.js            routeur par hash : #/cours/<domaine>/<chapitre>, #/quiz/..., #/exercice/<domaine>/<chapitre>/<id>
  domaines.js       liste des domaines (code : rust, python, c ; réponses : maths, combinatoire, anglais, electif), langages, ordre des matières
  catalogue.js      un appel GET api/sommaire/<domaine> par domaine au démarrage ; quiz chargé à la demande (chargerQuiz),
                    préchargement de l'exercice suivant
  api.js            appel au serveur commun + SERVEUR_ARRETE ; chargeur.js (scripts/CSS à la demande) ; notification.js (toast)
  exercice-commun.js  difficulté, voisins, indices, bascule de la solution (code et réponses)
  synchro-etats.js  ETAPES_ACTIVES, AUCUN_NOUVEAU_COURS (partagé avec le serveur)
  stockage.js       localStorage
  fusion-progression.js  règles de fusion de la progression (partagé avec serveur/progression.js)
  synchro-progression.js  envoi et relecture de la progression sur hermes (/api/progression)
  parcours.js       filtrage par matière, voisins, progression (clés « domaine/chapitre/exercice »)
  chrono.js         chrono des examens blancs (temps écoulé, pause, essais, formats)
  quiz-moteur.js    logique commune des quiz (mélange, partie en cours, correction, refaire les ratées), utilisée par vues/quiz.js et vues/quiz-du-jour.js
  quiz-du-jour.js   liste et chargement des quiz du jour (`/api/quiz-du-jour`), état « à faire / en cours / note », filtre
  menu.js, outils.js (Markdown, formules KaTeX, encarts Obsidian)
  copie-formules.js copie propre des formules (LaTeX entre $ au lieu du MathML découpé)
  figures.js        captures des supports dans les cours (chemin des images, figure + légende, agrandissement)
  videos.js         vidéos YouTube en bas du cours (validation, cartes, lecteur youtube-nocookie chargé au clic)
  animations/       blocs ```anim``` des cours (graphiques, schémas, pas à pas) : index.js (registre, lireBloc,
                    lancement quand le cadre devient visible), outils.js (SVG, curseurs, boucle), maths.js,
                    combinatoire.js, code.js (C, Rust, Python), anglais.js (anglais + SIG) ; styles dans css/animations*.css
  fiches.js         fiches de révision : sections par matière, voisines, choix du panneau, largeur, contrôle d'une fiche
  panneau-fiches.js panneau des fiches à droite (ouverture, choix, poignée de largeur)
  vues/             accueil (choix de la matière, état des outils, encadré « Quiz du jour »), cours, quiz, quiz-du-jour (liste, quiz, note perso), chrono (entête, panneau et résumé des examens blancs), fiches (menu, accueil et page d'une fiche)
  maths/            exercices à réponses (tous les domaines à réponses) : expression.js, verification.js, validation.js, exercice.js
  code/             exercices de code (tous les langages) : compilateur.js (API locale), editeur.js (CodeMirror),
                    exercice.js, resultat.js (textes par langage), terminal.js (couleurs ANSI → HTML),
                    exemples.js (bouton « Essayer » sur les blocs de code du cours),
                    raccourcis.js (raccourcis façon VS Code, Alt+clic multi-curseurs)
contenu/
  rust/, rust-avance/, python/, c/   chapitres (dossier par exercice) + sommaire.json (généré, plus lu par le site)
  maths/, combinatoire/, anglais/, electif/   programme.json + chapitres (chapitre.json, cours.md, quiz.json, exercices.json)
serveur/
  index.js          npm start (port 3000, 127.0.0.1)
  serveur.js        table de routes unique : fichiers statiques (liste blanche), /supports/, API /api/etat[?rafraichir=1],
                    /api/sommaire/<domaine>, /api/<langage>/executer|verifier, /api/<synchro>/…
  processus.js      lancement des programmes, réserve de dossiers de travail, bilans de tests communs
  rust.js, python.js, c.js      compilation / exécution par langage
  quiz-du-jour.js   vérification des quiz du jour (`verifierQuiz`) et dépôt de fichiers (`creerDepotQuiz` : lister, lire, ajouter, importer)
  tests-rust.js     relit les paniques de `cargo test` et le code source pour donner appel / obtenu / attendu
  contenu-code.js   lecture du contenu, construireSommaire(), sommaires de l'API (cache vidé par fs.watch sur contenu/)
  validation-code.js
  synchro.js        tronc commun des synchros : file d'attente, lancement de Claude, reprise, une seule intégration à la fois (creerVerrou)
  schooding/        synchro Schooding : connexion (CSRF, pauses, 429), pages (lecture des pages), markdown, source (récolte), videos (yt-dlp), synchro
  commun/           partagé par les synchros : session (cookies, délai 60 s), env, claude (lancement), html, noms, archives
                    (.zip via tar : liens et > 500 Mo refusés), erreurs (ErreurSynchro), json (écritures uniques et en file),
                    telechargement (flux sur disque, 500 Mo max)
  myges/            synchro MyGES : connexion (CAS), source (page des supports, téléchargement), matieres, tri (doublons), synchro
scripts/
  videos.js             `node scripts/videos.js chercher|details|transcription|playlist|miniatures|attendre|route` : recherche YouTube avec yt-dlp, description et transcription d'une vidéo (cache, espacement, pause après un 429, passage possible par hermes), miniatures
  quiz-du-jour.js       `node scripts/quiz-du-jour.js ajouter|importer <fichier.json>` : vérifie un quiz du jour et l'écrit dans `ESGI_QUIZ_DU_JOUR` (utilisé par la tâche Hermes)
  sommaire.js           régénère contenu/{rust,python,c}/sommaire.json (facultatif : le serveur calcule le sommaire)
  test-rapide.js        npm run test:rapide (ESGI_SANS_COMPILATION=1)
  verifier-contenu.js   valide tous les domaines (lance chaque solution, vérifie que le départ échoue, contrôle les sommaires)
  lancer.bat            lance le site (raccourci « ESGI Entrainement » du bureau, ouvert dans Windows Terminal avec un titre fixe)
vendor/             CodeMirror, KaTeX (+ polices), marked, highlight.js avec leurs licences
tests/
.github/workflows/tests.yml   npm run test:rapide à chaque push
CONTENU.md          format exact du contenu (code et réponses)
```

## Architecture

- Matières : une par domaine de code (`rust`, `rust-avance`, `python`, `algo-avancee` pour le domaine `c`), et celles déclarées dans les `programme.json` (`informatique`, `big-data`, `examens-blancs`, `combinatoire`, `anglais`, `electif`). Les chapitres maths 04 et 05 sont communs à l'informatique et au big data. Un domaine sans contenu est masqué.
- Sujets mixtes (08/12/2026) : un chapitre de code avec `exercices.json` **et** `exercices/` montre d'abord les exercices à réponses puis ceux de code ; la vue est choisie par exercice (`estExerciceDeCode(chapitre, exercice)` : domaine de code et pas de `questions`), `verifier-contenu` contrôle les deux et refuse un même `id`.
- Type de question `trous` (08/12/2026) : `trous` = texte Markdown (phrase ou bloc de code) avec `___` à chaque case, `reponse` = une liste de réponses acceptées par case (majuscules, accents, espaces ignorés) ; cases posées dans le texte rendu et coloré (`texteAvecJetons` + `placerCases` dans `js/maths/exercice.js`), saisie gardée en liste, chaque case marquée juste / fausse.
- Questions de cours dans un domaine de code (07/12/2026) : un chapitre de code avec un `exercices.json` (format des domaines à réponses) n'a plus d'exercices de programmation ; le sommaire ajoute `exercicesAReponses: true` et donne les exercices complets, `aDesExercicesDeCode(chapitre)` (`js/domaines.js`) envoie vers la vue des exercices à réponses (code de l'énoncé coloré dans le langage du domaine), `verifier-contenu` valide le fichier avec `validerExercices`. Utilisé par tout `rust-avance`.
- `rust-avance` est un domaine distinct qui utilise le langage Rust : `DOMAINES_CODE` donne un `langage` par domaine (`langageDe(domaine)`), les routes `api/<langage>/verifier` reçoivent aussi le `domaine` pour trouver le dossier. Contenu en Rust std seule (aucune crate : tokio, rayon, axum, Loco, PyO3 sont seulement décrits en blocs `text`/`toml`). 10 chapitres : pointeurs intelligents, mutabilité intérieure, traits avancés, programmation par les types, concurrence, async, macros, unsafe et FFI, web et Loco, concepts fonctionnels.
- Supports : fichiers locaux (`fichier`, PDF/HTML du vault) ou liens web (`url` en https, `integrer: true` pour afficher la page dans le site, sinon bouton « Ouvrir »).
- Sécurité du serveur : Host local obligatoire sur toutes les requêtes (plus les adresses de `ESGI_ADRESSES`, liste séparée par des virgules) ; chaque POST exige Origin locale ou `http://<adresse permise>` (si envoyée), `Content-Type: application/json` et le jeton de session (cookie `esgi_jeton_<port>`, HttpOnly, SameSite=Strict, posé en servant `/`). Serveur redémarré → « Session expirée : recharge la page ». Fichiers servis en liste blanche (`index.html`, `style.css`, `favicon.*`, `css/`, `js/`, `contenu/`, `vendor/`), chemins avec `~`, `:` ou `.xxx` refusés. CSP stricte (script du thème autorisé par empreinte sha256), nosniff, no-referrer, frame-ancestors 'self'. Supports HTML servis avec `CSP: sandbox`, supports en flux avec `Range`. Erreur 500 = message fixe.
- `GET api/etat` renvoie les versions de cargo, clippy, Python et gcc : l'accueil d'une matière de code prévient si l'outil manque ou si le serveur ne répond plus.
- Dossiers de travail dans `<tmp>/esgi-entrainement-<outil>/<pid>/atelier-N`, réutilisés et supprimés à l'arrêt du processus.
- Réglages (variables d'environnement, absents en local) : `ESGI_ADRESSES` (adresses permises, `serveur/reglages.js`), `ESGI_QUIZ_DU_JOUR` (dossier des quiz du jour ; sans lui les routes `/api/quiz-du-jour` répondent `{ active: false }`, donné par le service hermes ; en local, à définir pour essayer ; `ESGI_ADRESSE_SITE` sert seulement au script, pour le lien du message), `ESGI_SYNCHRO=desactivee` (`serveur/synchro-desactivee.js` : `api/<source>/etat` renvoie `{ etape: 'desactivee' }`, les POST répondent 403 « Synchro impossible sur hermes, à faire en local », boutons grisés `bouton grise` qui affichent ce message au clic), `ESGI_ENFERMEMENT=bwrap` (`serveur/enfermement.js` : chaque programme lancé par `lancer` passe par `/usr/bin/bwrap`, `/home` caché sauf `~/.rustup` et `~/.cargo/bin` en lecture seule, seul l'atelier en écriture, pas de réseau, environnement vidé ; bwrap absent → le serveur refuse de démarrer).
- Supports originaux (PDF, HTML des profs) : les fichiers entiers restent dans le vault. Déclarés dans `chapitre.json` (`supports`), servis par `/supports/<chemin>` depuis `DOSSIER_SUPPORTS` (par défaut le vault Obsidian `Cours - ESGI`), affichés dans la vue `#/supports/<domaine>/<chapitre>` (`js/vues/supports.js`, `js/supports.js`).
- Synchro MyGES (bouton « Télécharger les nouveaux cours » sur la page de choix de la matière, `js/vues/myges.js`) : connexion au site myges.fr avec `.env` (`MYGES_IDENTIFIANT` = identifiant MyGES, pas l'e-mail, et `MYGES_MOT_DE_PASSE`), lecture de `student/courses-files`, téléchargement des nouveaux supports dans `<vault>/<Matière>/Sources/` (`.zip` extraits), puis `claude -p "/obsidian -esgi …"` en arrière-plan avec la liste des fichiers (`--permission-mode acceptEdits`, listes `OUTILS_AUTORISES_CLAUDE` / `OUTILS_INTERDITS_CLAUDE` dans `serveur/synchro.js` : pas de WebFetch, curl, git push ni lecture de `.env` ; `.claude/settings.json` du projet interdit aussi la lecture des secrets). Journaux : 20 gardés. Rien de nouveau : « Aucun nouveau cours », Claude n'est pas lancé. Méthode détaillée : `docs/myges-api.md`.
  - Doublons : `myges-suivi.json` (non versionné, identifiant MyGES → chemin) et comparaison des noms déjà présents dans `Sources\` (casse, accents, ponctuation et `[Mot] X` / `Mot - X` ignorés).
  - Reprise après coupure : `myges-a-integrer.json` (non versionné, jamais servi) liste les fichiers téléchargés pas encore intégrés (ajout après chaque téléchargement, `tentatives`, `arretee`). Il n'est vidé que si Claude finit sans erreur, écrit `SYNCHRO TERMINÉE` dans sa réponse finale et n'a aucun sous-agent coupé (`subagent_stats.killed`). Sinon : reprise automatique au `npm start` suivant (`reprendreAuDemarrage`, consigne « Reprise : … » dans le prompt), sauf après « Arrêter » ou 3 tentatives ; bouton « Reprendre l'intégration » (`POST api/myges/reprendre`). Un « Télécharger » sans nouveau cours intègre aussi les fichiers en attente. Ctrl+C sur le serveur coupe Claude sans le marquer arrêté.
  - `myges-matieres.json` (versionné) : matière MyGES sans préfixe `T1 - ` → dossier du vault. Matière inconnue : dossier créé et ajouté.
  - Routes `POST api/myges/synchroniser`, `POST api/myges/reprendre`, `POST api/myges/arreter`, `GET api/myges/etat`, créées à partir de `synchros: { myges, schooding }` (chaque synchro expose `nom` et `fichiersPrives`).
  - `ESGI_CLAUDE=tests/faux-claude.js` remplace Claude pour essayer sans lancer le vrai. Journal de Claude : `<tmp>/esgi-entrainement-myges/` (et `-schooding/`).
- Synchro Schooding (bouton séparé « Télécharger depuis Schooding », même vue `js/vues/myges.js` avec `SOURCES`) : `.env` (`SCHOODING_IDENTIFIANT` = login, pas l'e-mail, et `SCHOODING_MOT_DE_PASSE`). Lit cours, séances, documents (Markdown, slides Google en SVG + texte, vidéos YouTube), exercices (énoncé, mon code, solution officielle) et QCM corrigés des examens passés, écrits dans `<vault>/<Matière>/Sources/Schooding/`. Suivi `schooding-suivi.json` et attente `schooding-a-integrer.json` (non versionnés, jamais servis), `schooding-matieres.json` versionné. Vidéos `.mp4` seulement si `yt-dlp` est installé (sinon lien, retéléchargé plus tard). Routes `api/schooding/…` comme MyGES. Une seule intégration Claude à la fois entre les deux synchros. Méthode détaillée : `docs/schooding.md`.
- Quiz du jour (Hermes) : la tâche Hermes « Quiz ESGI (8h / 20h) » (id `915afc525ffc`) tire les chapitres avec `~/.hermes/scripts/esgi-quiz.py`, écrit un JSON puis lance `node scripts/quiz-du-jour.js ajouter <fichier>` ; le script vérifie le quiz (1 à 10 questions, 4 choix distincts, `reponse` 0 à 3, chapitres existants, explication qui cite le bon choix), ajoute `id` (`AAAA-MM-JJ-matin|soir`, suffixe `-2`… si déjà pris, heure de Paris, matin avant 14 h), `creeLe`, `moment`, écrit le fichier et affiche `OK : 🧠 Quiz du … prêt : … → <lien>` (sinon `ERREUR : …`, code 1, rien d'écrit), message que Hermes envoie sur Telegram. `importer` sert aux anciens quiz (garde `creeLe` et `moment`, `chapitre: null` permis, `importe: true`). Les quiz sont dans `~/.local/share/esgi-entrainement/quiz-du-jour/` (un `<id>.json` chacun, **hors git**, dossier donné par `ESGI_QUIZ_DU_JOUR`) ; le site les lit en lecture seule : `GET /api/quiz-du-jour` (liste, `{ active: false }` sans la variable) et `GET /api/quiz-du-jour/<id>` (id vérifié, 404 sinon). Vues `#/quiz-du-jour` (liste, case « Seulement à faire ») et `#/quiz-du-jour/<id>` (même mécanique que les quiz de chapitre, question sur plusieurs lignes rendue en Markdown complet avec le code dans un encadré coloré (`htmlQuestion` de `js/quiz-moteur.js`), bonus d'anglais, lien « Revoir le cours », note perso en Markdown avec « Aperçu »), encadré sur « Choisis ta matière » et entrée du menu avec badge, cachés si l'API est inactive. Format : `CONTENU.md`, « Quiz du jour ».
- Vidéos complémentaires : champ `videos` des `chapitre.json` (format dans `CONTENU.md`), affiché en bas du cours, `debut` / `fin` facultatifs pour ne lire qu'un extrait (`start` / `end` du lecteur) ; chaque notion du cours doit être couverte, vérifiée dans la transcription (méthode dans `CONTENU.md`) ; miniatures dans `contenu/<domaine>/<chapitre>/images/videos/<id>.jpg` ; le lecteur `youtube-nocookie.com` (permis par `frame-src https:`) n'est créé qu'au clic, avec `referrerpolicy="strict-origin-when-cross-origin"` (YouTube refuse un lecteur sans Referer, et la page envoie `no-referrer`). Pour les chapitres tirés de MyGES (maths, combinatoire, électif ; pas l'anglais ni Schooding), ajoutées par la synchro (`/obsidian -esgi`).
- Formules KaTeX actives pour `maths` et `combinatoire` seulement (l'anglais contient des prix en `$`).
- Copie du texte (08/12/2026) : `js/copie-formules.js` (installé par `app.js`) intercepte la copie quand la sélection contient une formule : chaque formule devient son LaTeX (`$…$`, `$$…$$` en bloc, lu dans l'annotation KaTeX) et le texte garde ses lignes. Sans ça, le MathML caché de KaTeX mettait chaque symbole sur sa ligne et doublait la formule. Rien n'est changé dans les champs de saisie ni dans CodeMirror.
- `body[data-domaine]` change la couleur d'accent de chaque domaine.
- Correction des maths : expressions comparées en plusieurs points, `aUneConstantePres` pour les primitives, aperçu « Lu comme » en LaTeX.

## Conventions

- Code, noms et textes en **français**, pas de commentaires dans le code.
- Après toute modification du contenu de code : `npm run sommaire` (garde les `sommaire.json` à jour pour `verifier-contenu`, le site calcule le sien).
- Solutions sans aucun avertissement (cargo + clippy, gcc `-Wall -Wextra`) ; LaTeX des JSON avec `\` doublés.
- Captures des supports bienvenues : les bonnes illustrations des PDF / diapos (schémas, figures, exemples dessinés) sont découpées en `.webp` dans `contenu/<domaine>/<chapitre>/images/` et insérées dans `cours.md` (`![description](images/x.webp "Légende")`, seule dans son paragraphe). `js/figures.js` en fait une figure cliquable (agrandissement) avec le badge « Extrait du cours » ; `verifier-contenu` signale une image introuvable.

## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm start` | site local avec compilation (http://localhost:3000) |
| `npm test` | tests unitaires |
| `npm run test:rapide` | tests sans compilation réelle |
| `npm run couverture` | tests avec couverture |
| `npm run sommaire` | régénère les `sommaire.json` des domaines de code |
| `npm run verifier-contenu [-- <domaine> \| <domaine>/<chapitre>[/<exercice>]]` | valide le contenu (préfixes acceptés) |
| `npm run deployer` | met hermes à jour (seulement depuis `main`, dossier propre ; lancé tout seul par `/commit -merge` car `scripts/deployer.json` existe) |

## Déploiement sur hermes

- Ordre : déployer le hub hermes-sites (HTTPS) avant ce dépôt, car `installer.sh` vérifie l'adresse en HTTPS.
- `scripts/deployer.mjs` : envoie les supports déclarés dans les `chapitre.json` (champ `fichier`) absents ou changés (taille) vers `~/esgi-entrainement-supports/`, dans un seul flux SSH (une ligne « taille chemin » puis les octets, rangés par le petit programme Python `RECEPTEUR`, qui refuse tout chemin sortant du dossier), puis sur hermes dans `~/dev/esgi-entrainement` : `git fetch`, mise de côté des modifications suivies (`git stash`, jamais les fichiers non suivis), `checkout` + `pull --ff-only` de `main`, `bash scripts/hermes/installer.sh`.
- `scripts/hermes/` : fiches du hub (`esgi-entrainement.caddy`, `.json`), service systemd utilisateur (`esgi-entrainement.service`, réglages ci-dessus, dont `ESGI_QUIZ_DU_JOUR`) et `installer.sh` (crée le dossier des quiz du jour, installe, redémarre, `sites-hermes-appliquer`, vérifie `https://hermes.tail8c471a.ts.net/esgi-entrainement/`).
- Rust sur hermes : rustup dans `~/.cargo` et `~/.rustup` (sans sudo).
- Avancement : propre à chaque adresse (`localStorage`) : utiliser toujours `https://hermes.tail8c471a.ts.net/esgi-entrainement/` et importer la sauvegarde JSON une fois.

## Installation des outils (Windows)

- Rust : rustup. Python : python.org (cocher « Add to PATH »). gcc : `winget install BrechtSanders.WinLibs.POSIX.UCRT` (gcc 16.2, installé le 18/11/2026, dans `%LOCALAPPDATA%\Microsoft\WinGet\Packages\BrechtSanders.WinLibs.POSIX.UCRT_…\mingw64\bin`, ajouté au PATH, ouvrir un nouveau terminal).

## État actuel

- Idées : `TODO.md`.
- Fiches de révision (04/12/2026) : 81 fiches (maths 13, combinatoire 7, C 11, Python 6, Rust 15, Rust avancé 10, anglais 12, électif 7) ; pas de fiche pour les chapitres d'entraînement / examens blancs (maths 13, 15 à 20).
- Quiz du jour (28/11/2026) : en service sur hermes. 16 anciens quiz Telegram (20 au 28/11) importés puis supprimés le 01/12 (corbeille de hermes) ; la tâche Hermes `915afc525ffc` crée les nouveaux avec `quiz-du-jour.js ajouter` (copies `.bak-2026-11-28` de `esgi-quiz.py`, `jobs.json` et du skill `study-revision-quizzes`). 30/11 : règle « CODE » (code en bloc ```langage```, sorties entre backticks) ajoutée à la consigne et au skill, anciens quiz retouchés (copies `.bak-2026-11-30`).
- Maths et anglais (30/11/2026) : maths 16 chapitres / 181 exercices (informatique 10 / 124 avec sigmoïde, critères de convergence et entraînement type examen ; big data 8 / 85 avec PCA et SVD, synthèse et entraînement type examen ; 04 et 05 communs), anglais 12 / 185 (dont English on screen). Les pack « hors CC » de MyGES reprennent les séances déjà intégrées ; `Recap notes CC1` (notes de la classe) n'est jamais intégré.
- Vidéos et cours (01/12/2026) : 218 vidéos sur les 30 chapitres MyGES (maths, combinatoire, électif), chacune vérifiée par transcription, extraits `debut` / `fin` pour rester dans le cours ; transcriptions passées par hermes (`route hermes`) après un blocage 429 de ce PC. Cours du recuit simulé réécrit dans le style « GPT » (ΔE, minimiser / maximiser, α chiffré) : pilote à valider avant les autres cours.
- Partiels blancs (08/12/2026) : « Partiel 1 » dans les examens blancs : maths (6 sujets existants), Algo (2 sujets : QCM, textes à trous, 3 codes C chacun), Python (2 sujets de 7 codes). Schooding Python vérifié le 08/12 : 6 séances, toutes déjà intégrées.
- Rust avancé (07/12/2026) : plus aucun code à écrire (l'examen n'en demande pas) ; 10 chapitres / 104 exercices de compréhension, 500 questions (lire du code : sortie, compile ou pas, mémoire, quel outil choisir ; `choix`, `nombre`, `texte`, `auto`), chaque sortie et erreur vérifiée en compilant. Corrigés dans les cours : `take()` (01) et `+` / `*` des macros récursives (07).
- Contenu de code (18/11/2026) : Rust 15 chapitres / 142 exercices, Python 6 / 97, Algo avancée (C) 11 / 101 (tableaux, tris simples, fusion, rapide, tas, piles, files, listes chaînées). Les quiz finissent par des questions de style évaluation, sur le modèle des QCM Schooding.
- Problème connu (10/11/2026) : le Smart App Control de Windows est actif et bloque au hasard les programmes compilés (« spawn UNKNOWN », os error 4551) : tests Rust / serveur et `verifier-contenu -- rust` échouent par moments sans que le contenu soit en cause.
