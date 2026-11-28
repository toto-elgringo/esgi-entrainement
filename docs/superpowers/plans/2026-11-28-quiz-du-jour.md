# Quiz du jour — plan de travail

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** Les quiz de 8 h / 20 h créés par Hermes Agent sont enregistrés sur hermes, faits dans le site (historique, meilleure note, note perso), et Telegram n'envoie plus que le lien.

**Architecture :** Un fichier JSON par quiz dans `~/.local/share/esgi-entrainement/quiz-du-jour/` (hors git). Il est vérifié et écrit par `scripts/quiz-du-jour.js` (lancé par la tâche Hermes), et servi en lecture seule par `GET /api/quiz-du-jour[/<id>]`. Les notes (`quizDuJour`) et les notes perso (`notesQuiz`) sont deux nouvelles parties de la progression synchronisée. La vue réutilise le moteur des quiz de chapitre, sorti de `js/vues/quiz.js`.

**Tech Stack :** JavaScript pur (modules ES), Node 20+ sans dépendance, `node:test`.

**Spec :** `docs/superpowers/specs/2026-11-28-quiz-du-jour-design.md`

## Global Constraints

- Aucune dépendance npm, pas d'étape de construction ; code, noms et textes en français ; **aucun commentaire dans le code**.
- **Pas de commit ni de push** dans ce plan (règle d'Antoine) : chaque tâche se termine par `npm run test:rapide` au vert. Antoine fera `/commit -merge`.
- Travail sur la branche `dev`.
- Id d'un quiz : `^\d{4}-\d{2}-\d{2}-(matin|soir)(-\d+)?$`, date et heure de Paris (`Europe/Paris`), `matin` si l'heure est avant 14 h.
- Dossier : `ESGI_QUIZ_DU_JOUR`, sinon `~/.local/share/esgi-entrainement/quiz-du-jour` (script seulement : le serveur n'active les routes que si la variable est définie).
- Lien : `ESGI_ADRESSE_SITE`, sinon `https://hermes.tail8c471a.ts.net/esgi-entrainement/`, puis `#/quiz-du-jour/<id>`.
- Message : `🧠 Quiz du <matin|soir> prêt : <groupe> (<n> questions) → <lien>`.
- Note perso : chaîne de 1 à 20 000 caractères ; la remise à zéro générale ne l'efface pas.
- Formules KaTeX seulement si le `chapitre` de la question est en `maths` ou `combinatoire`.
- Côté hermes : copie `.bak-2026-11-28` avant de modifier un fichier ; ne jamais faire de commit, de checkout ni modifier de fichier dans `~/dev/esgi-entrainement`.

## Review Focus

1. **Fichier quiz invalide ou à moitié écrit dans le dossier** : la liste l'ignore, et les autres quiz s'affichent quand même. → test dans la tâche 3.
2. **Id piégé dans l'URL** (`..%2F`, `2026-11-28-matin/../x`, `progression`) : réponse 404 ou 400, jamais de lecture hors du dossier. → test dans la tâche 3.
3. **Deux lancements dans le même créneau** (essai à la main puis tâche planifiée) : le second quiz devient `-2`, sans rien écraser. → test dans la tâche 2.
4. **Remise à zéro puis synchro** : la note perso survit sur hermes et sur les autres appareils, et aucun `null` n'est envoyé pour `notesQuiz`. → test dans la tâche 1.
5. **Note perso vidée** : elle disparaît (icône 📝 enlevée), au lieu de rester une chaîne vide refusée par le serveur. → test dans la tâche 1.

---

### Task 1 : Progression : parties `quizDuJour` et `notesQuiz`

**Files :**
- Modify : `js/fusion-progression.js`, `js/stockage.js`
- Test : `tests/fusion-progression.test.js`, `tests/stockage.test.js`

**Interfaces :**
- Produces :
  - `PARTIES` = `['exercices', 'quiz', 'saisies', 'codes', 'partiesQuiz', 'affichages', 'quizDuJour', 'notesQuiz']`.
  - `PARTIES_GARDEES_A_ZERO = ['notesQuiz']` (exporté par `fusion-progression.js`).
  - `stockage.enregistrerQuizDuJour(id, score, total)` (immédiat, garde le meilleur rapport).
  - `stockage.noteQuiz(id) -> string | null`.
  - `stockage.enregistrerNoteQuiz(id, texte)` (regroupé à 300 ms ; texte vide ou blanc → suppression, valeur `null` envoyée).

- [ ] **Étape 1 : tests qui échouent**, dans `tests/fusion-progression.test.js` :
  - `it('quizDuJour garde le meilleur score')` : appliquer `{partie:'quizDuJour', cle:'2026-11-28-matin', valeur:{score:3,total:6}}`, puis `{score:2,total:6}` → reste `3/6` ; puis `{score:6,total:6}` → `6/6`.
  - `it('quizDuJour refuse un score invalide')` : `changementValide` est faux pour `{score:7,total:6}`.
  - `it('notesQuiz garde la plus récente')` : `'a'` avec `faitLe` 2000, puis `'b'` avec `faitLe` 1000 → `'a'`.
  - `it('notesQuiz refuse une note vide ou trop longue')` : `''` et `'x'.repeat(20001)` sont invalides, `null` est valide.

  Dans `tests/stockage.test.js` :
  - `it('réinitialiser garde les notes perso')` : après `enregistrerNoteQuiz('j1','ma note')`, `enregistrerQuizDuJour('j1',2,6)` puis `reinitialiser()`, on a `noteQuiz('j1') === 'ma note'`, `progression().quizDuJour` vide, et aucun changement `notesQuiz` dans ce que reçoit `surChangementLocal`.
  - `it('une note vidée est supprimée')` : `enregistrerNoteQuiz('j1','  ')` → `noteQuiz('j1') === null`, et le changement signalé a `valeur: null`.
- [ ] **Étape 2 :** `node --test tests/fusion-progression.test.js tests/stockage.test.js` → ÉCHEC.
- [ ] **Étape 3 : implémenter.** `quizDuJour` réutilise `quizValide` et `fusionnerQuiz` (la condition `cumul` inclut `quizDuJour`) ; `notesQuiz` est validé par `typeof valeur === 'string' && valeur.length >= 1 && valeur.length <= 20000`. Dans `stockage.js`, `etatVide()` reçoit les deux parties ; `reinitialiser()` recopie `e.notesQuiz` et exclut `PARTIES_GARDEES_A_ZERO` de `touches`.
- [ ] **Étape 4 :** mêmes tests, puis `npm run test:rapide` → tout passe (dont `synchro-progression` et `progression-serveur`, qui lisent `PARTIES`).

### Task 2 : Module des quiz du jour (vérification + dépôt)

**Files :**
- Create : `serveur/quiz-du-jour.js`
- Test : `tests/quiz-du-jour.test.js`

**Interfaces :**
- Produces :
  - `ID_QUIZ` (la regex des contraintes générales).
  - `creneauDe(date: Date) -> { jour: 'AAAA-MM-JJ', moment: 'matin'|'soir' }` (Paris).
  - `verifierQuiz(quiz, { chapitreExiste: (cle) => boolean, ancien = false }) -> string[]` (erreurs, vide si tout va bien).
  - `chapitreExisteDans(dossierContenu) -> (cle) => boolean` (synchrone : `^[a-z0-9-]+\/[a-z0-9-]+$` et dossier présent).
  - `creerDepotQuiz(dossier) -> { lister(): Promise<Resume[]>, lire(id): Promise<Quiz|null>, ajouter(quiz, { maintenant = new Date() }): Promise<Quiz>, importer(quiz): Promise<Quiz> }`
    - `Resume = { id, creeLe, moment, groupe, chapitres, nombreQuestions, importe }`, du plus récent au plus ancien (`creeLe`).

- [ ] **Étape 1 : tests qui échouent** (dossier temporaire via `tests/aide.js`) :
  - `creneauDe(new Date('2026-11-28T07:01:00Z'))` → `{ jour:'2026-11-28', moment:'matin' }` ; `'2026-11-28T19:00:00Z'` → `soir` ; `'2026-11-28T23:30:00Z'` → `{ jour:'2026-11-29', moment:'matin' }`.
  - `verifierQuiz` : un quiz valide → `[]`. Erreurs attendues, chacune contient le numéro `question 2` : 3 choix, deux choix identiques, `reponse: 4`, explication vide, `chapitre: 'rust/99-inconnu'`, et une explication qui ne contient pas le texte du bon choix. Il y a aussi les erreurs `groupe` vide, `chapitres` vide et 11 questions.
  - `verifierQuiz(..., { ancien: true })` accepte `chapitre: null` et une explication qui ne cite pas le bon choix.
  - `ajouter` deux fois avec le même `maintenant` → ids `2026-11-28-matin` puis `2026-11-28-matin-2`, deux fichiers ; le second lancement n'écrase pas le premier.
  - `ajouter` d'un quiz invalide → rejette avec une erreur dont le message liste les erreurs, aucun fichier écrit.
  - `lister` ignore un fichier `cassé.json` (texte `{`) et un fichier `2026-11-27-soir.json` sans `questions`, et renvoie les autres triés.
  - `lire('../progression')` et `lire('x')` → `null` sans accès disque hors du dossier.
- [ ] **Étape 2 :** `node --test tests/quiz-du-jour.test.js` → ÉCHEC.
- [ ] **Étape 3 : implémenter.**
  - Heure de Paris avec `Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', … }).formatToParts`.
  - Écriture avec `ecrireJson` (`serveur/commun/json.js`) ; réservation de l'id avec `fs.open(chemin, 'wx')` sur un fichier `.verrou` ou un essai `-2`, `-3`… tant que `<id>.json` existe.
  - Citation du bon choix : on normalise le texte (minuscules, accents retirés avec NFD, suppression de `` $ \ { } * ` _ `` et des espaces), puis on vérifie que le choix normalisé est inclus dans l'explication normalisée.
  - `ajouter` met `format:'esgi-quiz-du-jour'`, `version:1`, `id`, `creeLe` (ISO), `moment`, `importe:false`. `importer` garde `creeLe` et `moment`, met `importe:true`, et calcule l'id à partir de `creeLe`.
- [ ] **Étape 4 :** `node --test tests/quiz-du-jour.test.js` puis `npm run test:rapide` → tout passe.

### Task 3 : Script de création et routes du serveur

**Files :**
- Create : `scripts/quiz-du-jour.js`
- Modify : `serveur/serveur.js` (`creerRoutes`, `creerServeur({ …, quizDuJour = null })`), `serveur/index.js`, `scripts/hermes/esgi-entrainement.service`, `scripts/hermes/installer.sh`
- Test : `tests/quiz-du-jour-script.test.js`, `tests/serveur.test.js`

**Interfaces :**
- Consumes : `creerDepotQuiz`, `verifierQuiz`, `chapitreExisteDans` (tâche 2).
- Produces :
  - `executer(args: string[], { env = process.env, maintenant = new Date(), dossierContenu }) -> Promise<{ code: 0|1, sortie: string }>`, exporté par `scripts/quiz-du-jour.js` (le fichier lance `executer(process.argv.slice(2))` quand il est le programme principal).
  - `GET /api/quiz-du-jour` → `{ active:false }` ou `{ active:true, quiz: Resume[] }` ; `GET /api/quiz-du-jour/<id>` → quiz entier, ou 404 `Quiz introuvable`.

- [ ] **Étape 1 : tests qui échouent.**
  - Script : `ajouter <fichier>` → `code 0`, `sortie === 'OK : 🧠 Quiz du matin prêt : Rust (2 questions) → https://hermes.tail8c471a.ts.net/esgi-entrainement/#/quiz-du-jour/2026-11-28-matin'` (avec `ESGI_QUIZ_DU_JOUR` vers un dossier temporaire).
  - Script, cas d'erreur : JSON illisible → `code 1`, sortie qui commence par `ERREUR : `, aucun fichier ; commande inconnue → `code 1` ; `importer` → `code 0`, `OK : importé <id>`.
  - Serveur : sans `quizDuJour`, `GET /api/quiz-du-jour` → `{ active:false }`. Avec un dépôt de 2 quiz : la liste est triée et `GET /api/quiz-du-jour/<id>` renvoie le quiz. `/api/quiz-du-jour/..%2Fprogression`, `/api/quiz-du-jour/abc` et un id valide absent → 404. `POST /api/quiz-du-jour` → 404 (pas de route).
- [ ] **Étape 2 :** `node --test tests/quiz-du-jour-script.test.js tests/serveur.test.js` → ÉCHEC.
- [ ] **Étape 3 : implémenter.**
  - Routes avec `gardes.lecture`, motif `^\/api\/quiz-du-jour\/([^/]+)$` ; l'id est vérifié par `ID_QUIZ` avant `lire`.
  - `index.js` : `quizDuJour = process.env.ESGI_QUIZ_DU_JOUR ? creerDepotQuiz(process.env.ESGI_QUIZ_DU_JOUR) : null`.
  - Service : `Environment=ESGI_QUIZ_DU_JOUR=%h/.local/share/esgi-entrainement/quiz-du-jour`.
  - `installer.sh` : ajouter ce dossier au `mkdir -p`.
- [ ] **Étape 4 :** tests de l'étape 1 puis `npm run test:rapide` → tout passe.

### Task 4 : Moteur de quiz partagé

**Files :**
- Create : `js/quiz-moteur.js`
- Modify : `js/vues/quiz.js` (ne garde que ce qui est propre aux chapitres, et réexporte les fonctions pures depuis `quiz-moteur.js` pour `tests/quiz.test.js`)
- Test : `tests/quiz.test.js`

**Interfaces :**
- Produces :
  - fonctions pures déplacées sans changement de signature : `nouvellePartie(questions, selection = null, { melanger = true } = {})`, `questionsDeLaPartie`, `partieValide`, `compterBonnes`, `compterRepondues`, `estTerminee`, `questionsRatees`, `peutReinitialiser`, `texteCompteur`, `messageScore`.
  - `lancerQuiz({ conteneur, questions, partie, enTete: (partie) => string, optionsDe: (question) => ({ formules, langue, surligneur }), apresCorrection: (question) => string, piedScore: () => string, enregistrerPartie: (partie) => void, enregistrerScore: (bonnes, total) => void, melanger = true })` : affiche le quiz, branche les clics, gère « refaire les ratées » et « recommencer ». Elle renvoie un élément `.quiz-zone-bas` vide, où l'appelant ajoute la note perso.
- [ ] **Étape 1 : test qui échoue** : `it('peut garder l’ordre d’origine des choix')` : `nouvellePartie(questions, null, { melanger: false }).ordres` → `[[0,1,2],[0,1]]`.
- [ ] **Étape 2 :** `node --test tests/quiz.test.js` → ÉCHEC sur ce test seulement.
- [ ] **Étape 3 : implémenter.** On déplace le code de `afficherQuiz` dans `lancerQuiz`. `afficherQuiz(ctx, chapitre)` l'appelle avec les options actuelles (un seul `optionsDe` constant pour le chapitre, `piedScore` = lien « Passer aux exercices → »), sans changement visible. Pour `melanger:false`, les lettres A) à D) sont affichées devant les choix.
- [ ] **Étape 4 :** `npm run test:rapide` → tout passe. Ouvrir un quiz de chapitre avec `npm start` : il marche comme avant (correction, reprise après rechargement, ratées, recommencer).

### Task 5 : Vues « Quiz du jour » (liste, quiz, note perso, accueil, menu)

**Files :**
- Create : `js/quiz-du-jour.js` (appels à l'API et fonctions pures), `js/vues/quiz-du-jour.js`
- Modify : `js/app.js` (routes `#/quiz-du-jour` et `#/quiz-du-jour/<id>`, contexte, lien du menu), `js/vues/accueil.js` (encadré), `index.html` (lien `#lien-quiz-du-jour` caché au-dessus de `#menu`), `style.css`
- Test : `tests/quiz-du-jour-vue.test.js`

**Interfaces :**
- Consumes : `lancerQuiz`, `nouvellePartie`, `partieValide` (tâche 4) ; `stockage.enregistrerQuizDuJour`, `noteQuiz`, `enregistrerNoteQuiz`, `partieQuiz('jour/<id>')`, `enregistrerPartieQuiz` (tâche 1) ; routes de la tâche 3.
- Produces (`js/quiz-du-jour.js`) :
  - `chargerListeQuiz() -> Promise<{ active, quiz }>` (une fois par chargement de page, `{ active:false }` si erreur réseau).
  - `chargerQuizDuJour(id) -> Promise<Quiz|null>`.
  - `etatQuiz(resume, progression) -> { etat: 'a-faire'|'en-cours'|'fait', note: {score,total}|null, repondues: number, aNote: boolean }`. Il lit `progression.quizDuJour[id]`, `progression.partiesQuiz['jour/'+id]` et `progression.notesQuiz[id]`.
  - `nombreAFaire(liste, progression) -> number` (état `a-faire` ou `en-cours`).
  - `libelleCreneau(resume) -> 'sam. 28 nov. · matin'` (fr-FR, Paris).

- [ ] **Étape 1 : tests qui échouent** :
  - `etatQuiz` : sans rien → `a-faire` ; partie avec 2 réponses → `en-cours`, `repondues: 2` ; note `5/6` → `fait` (même avec une partie en cours), `note:{score:5,total:6}` ; note perso présente → `aNote: true`.
  - `nombreAFaire` sur 3 quiz (un fait) → `2`.
  - `libelleCreneau({ creeLe:'2026-11-28T07:01:00Z', moment:'matin' })` → `'sam. 28 nov. · matin'`.
- [ ] **Étape 2 :** `node --test tests/quiz-du-jour-vue.test.js` → ÉCHEC.
- [ ] **Étape 3 : implémenter.**
  - **Liste** comme le croquis du § 5 de la spec : « À faire », « En cours (2/6) » ou « ✓ 5/6 », 📝 si `aNote`, mention « Telegram » si `importe`, case « Seulement à faire » non gardée, compteur « N à faire ».
  - **Quiz** : `lancerQuiz`, avec `optionsDe` calculé par question à partir du domaine de `question.chapitre` (`avecFormules`, `langueDe`, surligneur de `LANGAGES[langageDe(d)]`) ; `chargerFormules()` si au moins une question en a besoin ; badge « 🇬🇧 Bonus » ; `apresCorrection` = lien « Revoir le cours » si le chapitre existe dans `ctx.tousLesChapitres` ; `melanger: !quiz.importe` ; `piedScore` = « ← Retour aux quiz du jour ».
  - **Note perso** dans `.quiz-zone-bas` : titre « Ma note », `textarea` qui grandit avec le texte, bouton « Aperçu » / « Modifier » (rendu avec `rendreMarkdown` + `colorerCode`, formules si le quiz en a), et `enregistrerNoteQuiz` à chaque saisie.
  - **Accueil** : encadré au-dessus de `.choix-matieres` sur la page « Choisis ta matière », seulement si `active`. Il montre le dernier quiz (`libelleCreneau`, groupe, « Faire le quiz » ou sa note), le badge `nombreAFaire` et « Voir tous les quiz du jour ».
  - **Menu** : `#lien-quiz-du-jour` affiché si `active`, avec le badge, mis à jour par `rafraichirMenu`.
  - **Routes** : `lireRoute` reconnaît `quiz-du-jour` avant la logique des chapitres. `titrePage` donne « Quiz du jour », et pour un quiz « Quiz du <jour> · <moment> ». Id inconnu → « Ce quiz n'existe pas » et lien vers la liste. Styles dans `style.css` avec les variables existantes (thème clair et sombre).
- [ ] **Étape 4 :** `npm run test:rapide` → tout passe. Lancer `ESGI_QUIZ_DU_JOUR=<dossier d'essai> npm start` avec 2 quiz créés par `node scripts/quiz-du-jour.js ajouter`, puis vérifier dans le navigateur la liste, un quiz complet, la note gardée après rechargement, 📝 dans la liste, l'encadré, le menu et le thème clair.

### Task 6 : Documentation

**Files :** `CLAUDE.md`, `CONTENU.md`, `TODO.md`, `README.md` (si la liste des fonctions y figure)

- [ ] **Étape 1 :**
  - `CONTENU.md` : section « Quiz du jour » avec le format du § 1 de la spec, les règles de vérification et la commande `ajouter` / `importer`.
  - `CLAUDE.md` : structure (`serveur/quiz-du-jour.js`, `scripts/quiz-du-jour.js`, `js/quiz-moteur.js`, `js/quiz-du-jour.js`, `js/vues/quiz-du-jour.js`), réglage `ESGI_QUIZ_DU_JOUR`, parties `quizDuJour` / `notesQuiz` (note gardée à la remise à zéro), lien avec la tâche Hermes.
  - `TODO.md` : « Bouton “Signaler une erreur” sur une question du quiz du jour » et « Utiliser les notes des quiz du jour pour orienter les tirages ».
- [ ] **Étape 2 :** `npm run test:rapide` → tout passe.

---

## Après la mise en ligne (`/commit -merge` lancé par Antoine)

Ces tâches se font sur hermes par SSH. Elles ont besoin de `scripts/quiz-du-jour.js` déployé dans `~/dev/esgi-entrainement` et du service redémarré avec `ESGI_QUIZ_DU_JOUR`.

### Task 7 : Reprise des anciens quiz Telegram

- [ ] **Étape 1 :** écrire dans le dossier temporaire de la session un script Python d'extraction. Il lit `~/.hermes/state.db` en lecture seule (`file:…?mode=ro`), table `messages`, `role='user'` et contenu qui commence par `[Cron delivery: Quiz ESGI (8h / 20h)]`. Il écrit un JSON par quiz dans `~/.hermes/cache/esgi-quiz/import/` (hors du dépôt) :
  - `groupe` vient de l'en-tête `🧠 **Quiz ESGI — <groupe>**`, et les titres de `_Chapitres : …_` sont associés aux clés grâce aux `chapitre.json` ;
  - les questions `**N.**` avec les choix `A)` à `D)`, la réponse prise sur la lettre de la ligne de réponse, et l'explication après `X — ` ;
  - `creeLe` = `timestamp` du message ;
  - les doublons sont enlevés (même texte des questions).
- [ ] **Étape 2 :** relire chaque JSON produit (nombre de questions, lettre de la réponse). Un quiz illisible est laissé de côté et noté dans le compte rendu.
- [ ] **Étape 3 :** `node ~/dev/esgi-entrainement/scripts/quiz-du-jour.js importer <fichier>` pour chaque fichier → `OK : importé <id>`. Vérifier `GET https://hermes.tail8c471a.ts.net/esgi-entrainement/api/quiz-du-jour` (environ 16 quiz).

### Task 8 : Bascule de la tâche Hermes

- [ ] **Étape 1 : copies de sauvegarde** : `esgi-quiz.py.bak-2026-11-28`, `jobs.json.bak-2026-11-28`, `SKILL.md.bak-2026-11-28`, `esgi-quiz-setup.md.bak-2026-11-28`.
- [ ] **Étape 2 : `esgi-quiz.py`** : effacer `~/.hermes/cache/esgi-quiz/quiz.json` au lieu de `quiz.md`. Essai à blanc avec `ESGI_QUIZ_ETAT=<copie temporaire>`, deux fois : la rotation avance sur la copie, et le vrai fichier d'état ne change pas.
- [ ] **Étape 3 : nouveau prompt.** Il reprend les règles de questions du prompt actuel (5 questions, 3/2, bonus d'anglais, texte du cours seulement, pas de code inventé, variété, ne pas recopier le quiz du site, niveau du cours, vérifier chaque réponse) et le format JSON du § 1 de la spec. Il demande de recopier les clés `domaine/chapitre` du tirage, d'écrire les explications « bête mais complet » sans limite de taille ni obligation d'une seule ligne, de citer le bon choix par son contenu, et donne les règles du LaTeX. Il impose les deux appels d'outils (`write_file` sur `/home/hermes/.hermes/cache/esgi-quiz/quiz.json`, puis exactement `node /home/hermes/dev/esgi-entrainement/scripts/quiz-du-jour.js ajouter /home/hermes/.hermes/cache/esgi-quiz/quiz.json`). Après une `ERREUR` : relire le fichier, corriger, relancer, deux fois au plus. Réponse finale : le texte après `OK : `, ou `⚠️ Quiz ESGI non créé : <erreur>`.
- [ ] **Étape 4 : essai** : une tâche jetable lancée une seule fois (`deliver=local`), avec le même script et le même prompt mais `ESGI_QUIZ_DU_JOUR=~/.hermes/cache/esgi-quiz/essai/` dans la commande. Lire la sortie dans `~/.hermes/cron/output/<id>/`, vérifier chaque bonne réponse à la main, puis supprimer la tâche jetable et le dossier d'essai (avec `trash`).
- [ ] **Étape 5 : bascule** de la tâche `915afc525ffc` (`action=update`) : nouveau prompt, `attach_to_session=false`, le reste ne change pas. Indiquer à Antoine quel groupe vient au prochain tirage.
- [ ] **Étape 6 : skill** : `SKILL.md` (format remplacé par « quiz dans le site + lien Telegram », on garde les pièges du heredoc et de `write_file`) et `references/esgi-quiz-setup.md` (nouveau fonctionnement, emplacement des fichiers, `esgi-quiz-envoi.*` plus utilisés).
- [ ] **Étape 7 : journal** : ligne `  Pourquoi : …` sous le commit dans `../JOURNAL.md` (le site reçoit les quiz de Hermes Agent).
