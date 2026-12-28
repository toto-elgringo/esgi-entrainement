# TODO

## Contenu

- [ ] Rust : ajouter les nouveaux chapitres du cours ESGI au fil de l'eau (passer leur `source` à `"cours"`)
- [x] Rust avancé : pointeurs intelligents, concurrence, async, macros, unsafe, Loco (matière `rust-avance`)
- [ ] Rust avancé : exercices avec tokio / rayon si les dépendances externes sont un jour acceptées
- [x] Maths : séances 6 à 9 (sigmoïde, critères de convergence, PCA / SVD, synthèse, entraînement type examen, flashs CC1), faites le 30/11/2026
- [ ] Maths : nouvelles séances du trimestre 2 quand les supports arrivent
- [x] Examens blancs : matière avec chrono, feuille d’entraînement aux examens finaux (4 sujets, 21 exercices) le 03/12/2026
- [ ] Examens blancs : ajouter les prochains sujets d’entraînement (et ceux des autres matières), vidéos complémentaires des sujets 17 à 20
- [x] Examens blancs : sujets des domaines de code (Rust, Python, C) : leur matière est fixée dans `DOMAINES_CODE`, il faudra lire `matieres` dans leur `chapitre.json`
- [x] Combinatoire : chapitre 3 (théorie des graphes) en deux chapitres, 08 théorie des graphes et 09 plus courts chemins (09/12/2026)
- [ ] Combinatoire : trimestre 2 (programmation linéaire, simplexe, PLNE) quand les supports arrivent
- [ ] Combinatoire : transformer en exercices Rust le code de la descente, du recuit et de l'algorithme génétique quand il sera distribué
- [x] Combinatoire : petites animations (recuit, roulette, tournoi) comme dans les slides
- [ ] Animations : en ajouter aux chapitres qui n'en ont pas (maths séries / Lagrange / PCA, Rust structs / enums / collections, Python chaînes, anglais 01-03)
- [ ] Algorithmique avancée : nouvelles séances (arbres, tables de hachage…) au fil du cours (complexité, tableaux, tris, tas, piles et files faits le 18/11/2026)
- [ ] Scripting Python : nouveaux diaporamas et séances Schooding au fil du cours
- [ ] Scripting Python : chapitre « fondamentaux » sur les scripts système (`sys.argv`, `pathlib`, `re`, `subprocess`) ; `csv`, `json` et le parcours de dossiers avec `os` sont dans le chapitre 06
- [ ] Algorithmique avancée : listes doublement chaînées et circulaires
- [x] Fiches de révision : une `fiche.md` par cours (toutes les matières, sauf entraînements et examens blancs), le 04/12/2026
- [ ] Fiches de révision : en écrire une à chaque nouveau chapitre (ajouter la consigne au skill `/obsidian -esgi`)
- [ ] Anglais 05 : le cours annonce l'industrie, la logistique et le droit sans les tableaux de vocabulaire, alors que les exercices utilisent *fleet*, *subcontractor*, *refurbish*, *liability*… : compléter `cours.md` puis `fiche.md`
- [ ] Fiches de révision : bouton « Imprimer » (mise en page papier d'une fiche ou de toute une matière)
- [x] Schooding : transcriptions YouTube des séances (Algo 04 à 09, vidéo Python « listes en compréhension ») relues et intégrées le 18/11/2026 (récupérées avec `py -m yt_dlp --skip-download --write-auto-subs --sub-langs fr`)
- [ ] Anglais : séances 2 et 4 du semestre (absentes des sources), partie écoute du TOEIC et du mini test Sales (audios non fournis)
- [x] Vidéos YouTube complémentaires en bas des cours MyGES (maths, combinatoire, électif : 110 vidéos, 30/11/2026) ; la synchro `/obsidian -esgi` en ajoute aux nouveaux chapitres
- [ ] Cours électif : Géoportail ferme en septembre 2026, remplacé par cartes.gouv.fr (chapitre 02 à mettre à jour)
- [x] Vidéos refaites le 01/12/2026 : 218 vidéos vérifiées par transcription, une notion = une vidéo ou un extrait (`debut` / `fin`)
- [ ] Vidéos : notions encore sans vidéo (recuit : loi linéaire, T0 = −ΔE/ln P0, Hajek ; maths : tan, det = 0 ⇔ valeur propre 0, détection d'anomalies ; combinatoire : comparaison de méthodes sur 30 lancements, Ladner ; électif : thèmes de la BD TOPO, Géoportail sans sous-titres), à compléter si de bonnes vidéos sortent
- [ ] Cours : réécrire chaque cours dans le style du recuit simulé (comparé section par section aux diapos et supports du prof), après validation du recuit
- [x] Cours électif : cours d'introduction aux SIG, fiche de rappel du partiel et 3 TP guidés intégrés le 09/12/2026 (chapitres 01, 02, 03, 05, 07 complétés ; 08 à 10 = exercices 1 à 3)
- [ ] Cours électif : vérifier les noms des champs BD TOPO et des extensions QGIS (chapitres 02 à 07 faits d'après le chat)
- [x] Explications « bêtes mais complètes » partout (23/11/2026) : `explication` dans chaque question d'exercice, explications de quiz et cours réécrits pas à pas avec « À retenir » (règle dans `CONTENU.md`, « Style des explications »)
- [ ] Rust 06 (enums) : plusieurs anciens blocs du cours sont des extraits qui ne compilent pas seuls avec « Essayer » (et l'inventaire du §5 donne des avertissements)
- [ ] Anglais : réponses acceptées discutables à revoir (`hereunder` au lieu de *hereinafter* dans `02/contrat-vocabulaire`, *in behalf of* dans `03/vocabulaire-mini-test`, *recorded* dans `04/le-courrier`, *up to* pour « jusqu'à » dans `01/vocabulary-review-2`)
- [ ] Rust Advent of Code : ajouter d'autres énigmes (PGCD/PPCM 2023 J8, Dijkstra avec contraintes 2023 J17, formule du lacet 2023 J18, graphes 2024 J23…)

## Site

- [ ] Hermes (relecture du 25/11/2026) : supprimer le dossier `esgi-entrainement-sondes-*` à l'arrêt ; `exit(139)` sous bwrap affiché comme une erreur de segmentation ; vérifier dans `installer.sh` que 3000 n'écoute que sur 127.0.0.1
- [x] Linux : les tests « archives » / « téléchargement » de la synchro MyGES échouent (le tar GNU n'ouvre pas les .zip) et « arrête tout l'arbre de processus » échoue sans bwrap (seul le processus est tué). Sans effet sur hermes (synchro désactivée, programmes enfermés par bwrap qui tue tout l'arbre)
- [x] Progression enregistrée sur hermes (`ESGI_PROGRESSION`, `/api/progression`, synchronisation de la page, 25/11/2026)
- [x] Quiz de Hermes branchés sur ~/.local/share/esgi-entrainement/progression.json (25/11/2026, anciens exports à la corbeille)
- [x] Hermes : première mise en ligne sur http://hermes/esgi-entrainement/ (Rust installé, essai enfermé, fusion dans main), puis import de l'avancement
- [ ] Bouton « Signaler une erreur » sur une question du quiz du jour
- [ ] Utiliser les notes des quiz du jour pour orienter les tirages
- [ ] Supports : ajouter ceux des nouveaux chapitres dans `chapitre.json` (`supports`) au fil du cours

- [x] Exporter / importer sa progression (pour changer d'ordinateur)
- [x] Héberger CodeMirror, KaTeX, marked et highlight.js dans le dépôt (`vendor/`, 19/11/2026)
- [ ] Synchro : essayer une vraie intégration avec la nouvelle liste d'outils de Claude (`OUTILS_AUTORISES_CLAUDE`) et l'ajuster si un outil manque
- [ ] Retirer les `sommaire.json` du dépôt et `npm run sommaire` (le serveur calcule le sommaire) en adaptant `verifier-contenu` et `/obsidian -esgi`
- [ ] Animations : un fichier par animation (`code.js`, `combinatoire.js`), après avoir ajouté des tests du dessin
- [ ] Rust : signer aussi le bilan des tests avec un marqueur (aujourd'hui lu dans la sortie de `cargo test`)
- [ ] Clavier de symboles pour les maths sur téléphone (`^`, `√`, `π`)
- [ ] Anglais : partie écoute avec la synthèse vocale du navigateur (avant le CC Listening du 9/11)
- [ ] Anglais : mode « TOEIC blanc » chronométré qui pioche dans tous les chapitres
- [ ] Anglais : cartes de vocabulaire avec révision espacée pour les 397 mots
- [ ] Bouton « Essayer » du cours : permettre de taper une entrée (`input()`, `scanf`) ; aujourd'hui les exemples Python simulent la saisie avec `io.StringIO`
- [ ] Mélanger l'ordre des choix dans les exercices (aujourd'hui seulement dans les quiz)
- [ ] C : `VERIFIER_LISTE` pour comparer deux tableaux et afficher les valeurs (aujourd'hui `aide_egale` n'affiche que la condition)
- [ ] C : transformer les `VERIFIER` avec `&&` en plusieurs `VERIFIER_EGAL` pour avoir les valeurs de chaque côté
- [ ] MyGES / Schooding : `~/.claude/scripts/esgi-sources.mjs` et le skill `/obsidian` visent encore l'ancien dossier du projet : corriger `FICHIER_SUIVI`, puis lancer `enregistrer` (`synchro-obsidian.json` perdu avec l'ancien PC, toutes les matières apparaissent comme nouvelles ; Schooding est entièrement intégré au 22/12/2026)
- [ ] Synchro : une nouvelle matière demande de modifier `js/domaines.js`, que Claude ne peut plus toucher pendant une synchro ; le faire dans une session normale. Les `.docx` ne sont plus lisibles pendant une synchro (Python interdit)
- [ ] MyGES : retélécharger un support remplacé par le prof (aujourd'hui seul un nouvel identifiant MyGES est vu comme nouveau)
- [ ] MyGES / Schooding : créer `.env.exemple` (bloqué par les réglages de Claude Code : `MYGES_IDENTIFIANT=`, `MYGES_MOT_DE_PASSE=`, `SCHOODING_IDENTIFIANT=` et `SCHOODING_MOT_DE_PASSE=`)
- [x] Schooding : installer `yt-dlp` (`py -m pip install --user "yt-dlp[default]"`, installé le 17/11/2026) pour télécharger les vidéos YouTube des séances
- [ ] Schooding : installer `ffmpeg` (`scoop install ffmpeg`) pour avoir les vidéos en 720p au lieu de 360p
- [ ] Schooding : retélécharger un document modifié par le prof (aujourd'hui un document n'est lu qu'une fois)

- Captures : Algo C sans schéma hors listes chaînées (seulement des vidéos .mp4) : à reprendre si de nouveaux supports arrivent. Électif : captures du cours d'introduction aux SIG dans 01 et 07 (09/12/2026).
- Captures anglais : vérifier les phrases de la partie 1 inventées (02-the-workplace) et les réponses déduites des mini tests Sales (11) et Technology (14, sans corrigé).
