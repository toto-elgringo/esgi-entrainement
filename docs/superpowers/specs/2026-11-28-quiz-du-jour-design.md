# Quiz du jour dans le site — conception

Date : 28/11/2026. Projets touchés : `esgi-entrainement` (site, serveur, script de création) et la configuration de Hermes Agent sur hermes (script de tirage, tâche planifiée, skill), qui est hors dépôt.

## Pourquoi

Hermes Agent envoie un quiz de révision à 8 h et à 20 h, dans Telegram (tâche « Quiz ESGI (8h / 20h) », id `915afc525ffc`). Ces quiz se perdent au milieu des autres messages, et Antoine les fait rarement. Il veut les retrouver dans le site, avec :

- l'historique de tous les quiz, depuis le premier, faits ou non, avec leur note ;
- une façon de répondre plus interactive : celle des quiz du site (on clique, l'explication s'affiche) ;
- une note perso par quiz, pour écrire ses propres explications.

Telegram n'envoie plus qu'un court message « quiz prêt » avec le lien.

## Objectifs

- Garder le tirage tel quel : `~/.hermes/scripts/esgi-quiz.py` (rotation des groupes, chapitres déjà travaillés seulement, parties de cours tirées, points faibles, bonus d'anglais).
- Garder chaque quiz pour toujours dans un fichier sur hermes, **hors de git** (choix d'Antoine : pas de commit à chaque quiz).
- Ajouter dans le site une liste de tous les quiz du jour (date, matin ou soir, matières, fait ou à faire, meilleure note, icône 📝 si une note perso existe).
- Faire ces quiz avec la même mécanique que les quiz de chapitre : choix mélangés, correction immédiate, explication en Markdown complet (formules, tableaux, code), partie en cours reprise, refaire les questions ratées, tout recommencer.
- Garder la **meilleure note** (choix d'Antoine), comme pour les quiz de chapitre.
- Pouvoir écrire une **note perso** sur chaque quiz, synchronisée entre les appareils comme le reste de la progression.
- Reprendre les 17 quiz déjà envoyés dans l'historique.

## Hors du projet

- Corriger un quiz en répondant « 1B 2A… » dans Telegram : la correction se fait sur le site, et cette fonction disparaît.
- Rappels « tu n'as pas fait ton quiz » : Antoine ne les a pas demandés.
- Utiliser les notes des quiz du jour pour orienter les tirages suivants : à noter dans `TODO.md`.
- La synchro MyGES / Schooding, les quiz de chapitre et les exercices ne changent pas.

## À éviter (ce serait un échec, même si ça marche)

- Un commit ou un push fait par hermes dans le dépôt.
- Ouvrir une porte d'écriture dans la protection par jeton du serveur pour que hermes y dépose les quiz.
- Mettre dans le dépôt, qui est public, les notes ou les notes perso d'Antoine.
- Perdre un quiz déjà fait, ou sa note, quand on change d'appareil.
- Un quiz cassé (mauvaise réponse indiquée, JSON invalide) enregistré sans contrôle.

## Contraintes

- Site en JavaScript pur, sans dépendance npm ni étape de construction ; serveur Node sans dépendance ; tests avec `node:test` (`npm test`, `npm run test:rapide`). Code et textes en français, sans commentaires.
- Sur hermes, `sudo` n'est pas disponible. Le service utilisateur `esgi-entrainement` reçoit ses réglages par des variables d'environnement (`scripts/hermes/esgi-entrainement.service`).
- Tâche planifiée : les commandes contenant `<<` sont refusées. `write_file` refuse d'écraser un fichier qu'il n'a pas lu, donc `esgi-quiz.py` efface le fichier du quiz à chaque tirage. L'agent a les outils `file` et `terminal`.
- La progression (`js/fusion-progression.js`) a une liste fixe de parties (`PARTIES`). Le serveur refuse tout changement d'une partie inconnue.
- Le script de tirage compte un chapitre comme travaillé s'il a une entrée dans `quiz` ou un exercice réussi. Les quiz du jour ne doivent donc pas écrire dans la partie `quiz`.
- Formules KaTeX seulement pour `maths` et `combinatoire`, parce que l'anglais contient des prix en `$`.

## Façons de faire envisagées

- **A (choisie)** : chaque quiz est un fichier JSON dans un dossier de hermes, hors du dépôt (comme `progression.json`). Le site le lit en lecture seule par `/api/quiz-du-jour`. Hermes Agent l'y dépose avec un petit programme du dépôt, qui le vérifie avant de l'écrire. Les notes et les notes perso vont dans la progression synchronisée.
- B : enregistrer les quiz dans le dépôt, puis faire un commit et une fusion à chaque quiz. Écartée par Antoine : 2 commits par jour sur `dev` et `main`, `git pull` obligatoire sur Windows avant chaque envoi, et des risques de conflit avec le déploiement.
- C : hermes envoie le quiz au site par une requête HTTP. Écartée : il faudrait une porte d'écriture sans jeton de session, et le quiz serait perdu si le site est arrêté.
- Notes perso rangées dans le fichier du quiz : écartée, car il faudrait une deuxième façon d'écrire sur le serveur. La progression sait déjà fusionner le PC et le téléphone.

## Conception

### 1. Fichier d'un quiz du jour

- Dossier : `~/.local/share/esgi-entrainement/quiz-du-jour/`, un fichier `<id>.json` par quiz.
- Identifiant : `AAAA-MM-JJ-matin` (heure de Paris avant 14 h) ou `AAAA-MM-JJ-soir`. Si le fichier existe déjà (lancement à la main), on ajoute `-2`, `-3`… Format vérifié par `^\d{4}-\d{2}-\d{2}-(matin|soir)(-\d+)?$`.
- Contenu :

```json
{
  "format": "esgi-quiz-du-jour",
  "version": 1,
  "id": "2026-11-28-matin",
  "creeLe": "2026-11-28T07:01:30.000Z",
  "moment": "matin",
  "groupe": "Rust + Rust avancé",
  "chapitres": [{ "cle": "rust/04-ownership", "titre": "Ownership", "parties": ["6. Copy et Clone"] }],
  "questions": [
    {
      "chapitre": "rust/04-ownership",
      "bonus": false,
      "question": "…",
      "choix": ["…", "…", "…", "…"],
      "reponse": 2,
      "explication": "…"
    }
  ],
  "importe": false
}
```

- Une question a le format de `quiz.json` (voir `CONTENU.md`), plus `chapitre` (clé `domaine/chapitre` de la question, qui sert pour les formules, la coloration du code et le lien « Revoir le cours ») et `bonus` (`true` pour la question bonus d'anglais). L'agent ne fournit pas `id`, `creeLe`, `moment` ni `importe` : le programme de création les calcule.
- Les explications suivent le style « bête mais complet » des quiz du site (`CONTENU.md`), sans la limite de 400 caractères ni l'obligation d'une seule ligne. Le LaTeX est autorisé pour les questions de `maths` et `combinatoire`, avec des `\` doublés dans le JSON.

### 2. Vérification et création : `scripts/quiz-du-jour.js` (dépôt)

- `node scripts/quiz-du-jour.js ajouter <fichier.json>` : lit le quiz écrit par l'agent, le vérifie, ajoute `id`, `creeLe` et `moment`, l'écrit dans le dossier en une seule écriture atomique (`ecrireJson` de `serveur/commun/json.js`), puis affiche une seule ligne : `OK : <message Telegram prêt à envoyer>`.
- La vérification est dans un module partagé, `serveur/quiz-du-jour.js`, qui sert aussi à l'API. Elle exige :
  - un JSON lisible ;
  - de 1 à 10 questions ;
  - exactement 4 choix non vides et distincts par question ;
  - `reponse` entier de 0 à 3 ;
  - `question` et `explication` non vides ;
  - des `chapitre` qui existent dans `contenu/` (lu à côté du script) ;
  - `groupe` non vide et `chapitres` non vide.

  En cas d'erreur, le programme affiche `ERREUR : <ce qui ne va pas, avec le numéro de la question>`, sort avec le code 1 et n'écrit rien.
- Dossier : variable `ESGI_QUIZ_DU_JOUR`, sinon `~/.local/share/esgi-entrainement/quiz-du-jour`. Adresse de base du lien : `ESGI_ADRESSE_SITE`, sinon `https://hermes.tail8c471a.ts.net/esgi-entrainement/`. Lien : `<base>#/quiz-du-jour/<id>`.
- Message affiché après `OK : ` (une ligne, que l'agent recopie tel quel) : `🧠 Quiz du <matin|soir> prêt : <groupe> (<n> questions) → <lien>`.
- `node scripts/quiz-du-jour.js importer <fichier.json>` : pour les anciens quiz (§ 7). Il garde `creeLe` et `moment` donnés dans le fichier, met `importe: true` et n'affiche pas de message Telegram. La vérification est la même, avec deux exceptions *(choix du concepteur)* : une question peut avoir `chapitre: null` (chapitre impossible à retrouver ; pas de formules ni de lien « Revoir le cours »), et l'explication courte d'origine est acceptée telle quelle. On ne complète jamais un ancien quiz avec du contenu inventé : un quiz dont une question n'a pas 4 choix ou pas de bonne réponse lisible est laissé de côté et signalé.
- Bonne réponse : la forme seule ne prouve pas que `reponse` désigne le bon choix. Le prompt garde l'obligation de refaire chaque calcul et de relire chaque code avant d'écrire, et la vérification exige que l'explication contienne le texte du bon choix ou sa valeur. *(Choix du concepteur, mais pas cette exigence-là si elle refuse trop de quiz corrects pendant les essais : on garde alors seulement la relecture demandée dans le prompt.)* Si Antoine trouve une erreur, il l'écrit dans sa note perso. Un bouton « Signaler une erreur » va dans `TODO.md`.
- Clés des chapitres : la sortie de `esgi-quiz.py` donne déjà la clé `domaine/chapitre` de chaque chapitre tiré (`CHAPITRES : maths/01-…`, `===== COURS : rust/04-ownership — …`, `===== BONUS ANGLAIS (6e question) : anglais/10-sales — …`). L'agent recopie ces clés, et le tirage n'a pas besoin de changer.

### 3. Serveur

- Nouveau réglage `ESGI_QUIZ_DU_JOUR` (dossier), ajouté au service hermes. Sans ce réglage, `GET /api/quiz-du-jour` répond `{ active: false }` et le site cache tout ce qui concerne les quiz du jour. En local, sur Windows, on peut le définir pour faire des essais.
- `GET /api/quiz-du-jour` (garde `lecture`) : `{ active: true, quiz: [{ id, creeLe, moment, groupe, chapitres, nombreQuestions, importe }] }`, du plus récent au plus ancien. Un fichier illisible ou invalide est ignoré, pas d'erreur 500.
- `GET /api/quiz-du-jour/<id>` (garde `lecture`) : le quiz entier. Id vérifié par la regex du § 1 (aucun chemin construit à partir d'une saisie non vérifiée), 404 si le fichier est absent.
- Pas de route d'écriture : seul `scripts/quiz-du-jour.js` crée des fichiers.
- Petit cache de la liste, vidé par `fs.watch` sur le dossier (comme `contenu-code.js`), ou relecture à chaque appel si c'est plus simple : au choix du développeur, le dossier reste petit (2 fichiers par jour).

### 4. Progression

Deux nouvelles parties dans `PARTIES` (`js/fusion-progression.js`, `js/stockage.js`, export / import, remise à zéro) :

- `quizDuJour` : clé = id du quiz, valeur `{ score, total }`. Même validation et même fusion que `quiz` : on garde le meilleur rapport score / total, et la valeur est cumulée comme pour `exercices` et `quiz`. Elle est enregistrée à la fin d'une partie complète (pas en révision des questions ratées), comme aujourd'hui.
- `notesQuiz` : clé = id du quiz, valeur = texte de la note perso (chaîne de 1 à 20 000 caractères ; `null` ou une note vidée la supprime). La dernière modification gagne (fusion par date, déjà utilisée pour `saisies` et `codes`). Écriture regroupée toutes les 300 ms, comme le code des exercices.
- « Remettre ma progression à zéro » efface `quizDuJour`, mais **garde `notesQuiz`** *(choix du concepteur)* : une note perso est un texte écrit par Antoine qu'on ne peut pas recréer, alors qu'une note de quiz se refait, et la suppression sur hermes ne s'annule jamais. L'export JSON contient les notes perso, et un import les remplace comme les autres parties.
- La partie en cours d'un quiz du jour va dans `partiesQuiz`, avec la clé `jour/<id>`. Les clés de chapitre ont toujours un `/` entre domaine et chapitre, et aucun domaine ne s'appelle `jour` : pas de collision.
- `esgi-quiz.py` ne lit que `quiz` et `exercices` pour savoir ce qui est travaillé : les quiz du jour ne changent donc pas la rotation.

### 5. Site

**Encadré « Quiz du jour » sur la page « Choisis ta matière »** (`js/vues/accueil.js`), affiché seulement si l'API est active :

- le dernier quiz (date, matin ou soir, groupe) avec un bouton « Faire le quiz » ou sa note ;
- un badge avec le nombre de quiz à faire ;
- un lien « Voir tous les quiz du jour ».

**Liste `#/quiz-du-jour`** (nouvelle vue `js/vues/quiz-du-jour.js`) : une ligne par quiz, du plus récent au plus ancien.

```
Quiz du jour                                   3 à faire · [ ] Seulement à faire
───────────────────────────────────────────────────────────────────────────
sam. 28 nov. · matin   Rust + Rust avancé       Ownership, Macros     À faire
ven. 27 nov. · soir    Combinatoire             Recuit simulé      ✓ 5/6  📝
ven. 27 nov. · matin   Maths                    Ensembles…         ✓ 6/6
…
mer. 20 nov. · soir    Anglais (Telegram)       Sales                À faire
```

- État : « À faire » (ni note ni partie commencée), « En cours (2/6) » (partie commencée), « ✓ meilleure note ». Icône 📝 si une note perso existe. Petite mention « Telegram » pour les quiz importés.
- Case « Seulement à faire » : filtre côté page, son état n'est pas gardé.

**Un quiz `#/quiz-du-jour/<id>`** : la même mécanique que `js/vues/quiz.js`.

- La logique de quiz (mélange, partie en cours, correction, score, refaire les ratées, réinitialiser) est séparée de ce qui est propre aux chapitres, pour que les deux vues l'utilisent sans copier le code. Les fonctions pures déjà exportées et testées (`nouvellePartie`, `compterBonnes`…) restent les mêmes.
- Titre : « Quiz du <jour> · <matin|soir> » ; sous-titre : groupe, chapitres et parties tirées.
- Pour chaque question : formules si son `chapitre` est en `maths` ou `combinatoire`, coloration du code selon le langage du domaine, `lang="en"` pour l'anglais, badge « 🇬🇧 Bonus » si `bonus`. Après la correction, un lien « Revoir le cours » vers `#/cours/<chapitre>`.
- Fin du quiz : la note et le message habituels, « Refaire seulement les questions ratées », « Recommencer tout le quiz » et « Retour aux quiz du jour ».
- **Note perso**, toujours visible en bas de la page, sous la note du quiz : un champ « Ma note » (zone de texte qui grandit avec le contenu) avec un bouton « Aperçu » / « Modifier » qui affiche le Markdown rendu (mêmes formules et même coloration que le quiz). Elle s'enregistre toute seule pendant la frappe ; le petit texte « Enregistré » suit l'état de la synchro existante.
- Le menu latéral affiche une entrée « Quiz du jour » (avec le badge) quand l'API est active. Le logo ramène toujours à « Choisis ta matière ».
- Id inconnu ou fichier absent : « Ce quiz n'existe pas » et lien vers la liste.

### 6. Côté hermes (hors dépôt, modifié par SSH, avec des copies `.bak-2026-11-28` avant chaque changement)

- `esgi-quiz.py` : le tirage ne change pas. Il efface `~/.hermes/cache/esgi-quiz/quiz.json` à chaque tirage (au lieu de `quiz.md`).
- Prompt de la tâche `915afc525ffc` (mis à jour avec `action=update`, pas une nouvelle tâche) :
  - mêmes règles de questions (5 questions, 3/2 entre deux chapitres, bonus d'anglais en 6e si la section `BONUS ANGLAIS` existe, uniquement le texte de cours donné, pas de code inventé, varier, ne pas recopier le quiz du site) ;
  - nouveau format de sortie, le JSON du § 1, avec les explications « bête mais complet » complètes et le LaTeX permis pour les maths et la combinatoire ;
  - deux appels d'outils : `write_file` sur `/home/hermes/.hermes/cache/esgi-quiz/quiz.json`, puis le terminal, exactement `node /home/hermes/dev/esgi-entrainement/scripts/quiz-du-jour.js ajouter /home/hermes/.hermes/cache/esgi-quiz/quiz.json` ;
  - recopier les clés `domaine/chapitre` données par le tirage, et relire chaque bonne réponse (refaire les calculs, relire le code) avant d'écrire le fichier ;
  - si la sortie commence par `ERREUR`, l'agent relit le fichier, le corrige et relance la commande, deux fois au plus ;
  - réponse finale : après `OK : `, exactement le message affiché, livré par Telegram comme une réponse normale de tâche. Après un échec définitif : « ⚠️ Quiz ESGI non créé : <erreur> ».
- Réglages de la tâche : `attach_to_session` passe à `false` (plus de correction dans Telegram). `deliver: origin`, l'horaire et `enabled_toolsets: ["file","terminal"]` ne changent pas.
- `esgi-quiz-envoi.sh` et `esgi-quiz-envoi.py` ne servent plus : on les garde, mais ils ne sont plus appelés.
- Skill `study-revision-quizzes` (`SKILL.md`) et `references/esgi-quiz-setup.md` : on remplace la partie « Format the user approved (Telegram) » par le nouveau fonctionnement (le quiz va dans le site, Telegram reçoit seulement le lien), et on garde les pièges utiles (heredoc, `write_file`).

### 7. Reprise des anciens quiz

- Source : les messages `[Cron delivery: Quiz ESGI (8h / 20h)] …` de `~/.hermes/state.db` (table `messages`, lue en lecture seule). Chaque message contient les questions, puis les réponses avec leur explication (en spoiler `||…||` ou une par ligne). Environ 16 quiz entre le 20 et le 28/11/2026.
- Opération faite une seule fois, par Claude, pendant l'implémentation : lecture des messages, conversion en JSON du § 1 (choix A à D → `choix`, lettre → `reponse`, explication courte gardée telle quelle, `chapitre` déduit des titres de la ligne « Chapitres »), en enlevant les doublons (un quiz peut apparaître deux fois : réponse de l'agent et copie dans la session), puis `scripts/quiz-du-jour.js importer`. `moment` et `creeLe` viennent de l'heure du message. Les essais faits à la main (heure hors de 8 h et 20 h) sont gardés mais rangés selon leur heure.
- Ces quiz arrivent « à faire » : rien n'indique de façon sûre lesquels Antoine a faits dans Telegram.

### 8. Tests (`node:test`)

- Vérification d'un quiz : chaque règle du § 2, avec un message d'erreur qui donne le numéro de la question.
- `scripts/quiz-du-jour.js` : création (id, suffixe `-2`, moment selon l'heure de Paris, écriture atomique, ligne `OK :`), refus sans rien écrire, import.
- Serveur : routes actives ou non selon le réglage, liste triée, fichier invalide ignoré, id refusé (`..`, `/`, format), 404.
- Fusion de la progression : `quizDuJour` garde la meilleure note, `notesQuiz` garde la plus récente, suppression, validation des nouvelles parties.
- Vue : fonctions pures de la liste (état « à faire / en cours / note », filtre, icône de la note perso) et de la note perso.
- Côté hermes : essais à blanc du tirage avec `ESGI_QUIZ_ETAT` sur un fichier temporaire, puis une tâche d'essai lancée une seule fois (`deliver=local`) qui crée un vrai quiz dans un dossier d'essai (`ESGI_QUIZ_DU_JOUR`), avant de basculer la vraie tâche.

### 9. Mise en ligne

1. Fusion dans `main` (`/commit -merge`), puis `npm run deployer` : `installer.sh` crée le dossier `quiz-du-jour/` et le service reçoit `ESGI_QUIZ_DU_JOUR`.
2. Reprise des anciens quiz sur hermes (§ 7).
3. Changements côté hermes (§ 6), essai, puis bascule de la vraie tâche. Le prochain tirage (8 h ou 20 h) crée le premier quiz dans le site.
4. Documentation : `CLAUDE.md` (structure, réglages, quiz du jour), `CONTENU.md` (format d'un quiz du jour), `TODO.md`, et une ligne `Pourquoi :` dans `JOURNAL.md` (lien entre le site et Hermes Agent).

## Laissé au développeur

- Le découpage exact du code partagé entre `quiz.js` et la nouvelle vue.
- Le cache ou la relecture à chaque appel pour la liste (§ 3).
- Les détails visuels de la liste et de la note perso, dans le style actuel du site (couleurs en variables CSS, thème clair et sombre).
- Le format exact des messages d'erreur de la vérification, tant qu'ils donnent le numéro de la question et la règle non respectée.
