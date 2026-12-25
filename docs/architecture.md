# Architecture

## Page

- HTML, CSS et modules JavaScript, sans build ni dépendance npm. `index.html` précharge exactement les modules utiles au démarrage (`tests/prechargement.test.js`) ; les vues lourdes, CodeMirror, KaTeX, highlight.js et les animations arrivent à la demande.
- `js/app.js` assemble : `js/routeur.js` (adresses, titres, « cette page est-elle concernée par ce changement ? »), `js/entete.js` (thème, menu), `js/controleur-chrono.js`, `js/panneau-fiches.js`, `js/synchro-progression.js`.
- Adresses : `#/` (choix de la matière), `#/matiere/<id>`, `#/cours|quiz|supports|fiche/<domaine>/<chapitre>`, `#/exercice/<domaine>/<chapitre>/<id>`, `#/quiz-du-jour[/<id>]`. La matière choisie est propre à chaque onglet et reste celle d’un chapitre commun à plusieurs matières.
- Après une navigation, le titre de la page reçoit le focus. Un changement venu d’un autre appareil ne redessine que la page concernée, jamais un cours.
- `js/commun.js` : petites fonctions partagées avec le serveur. `js/domaines.js` : domaines, langages, `optionsRendu(domaine)` (formules, langue, coloration).
- Exercices à réponses (tous domaines) dans `js/reponses/`, exercices de code dans `js/code/`, lecture des expressions de maths dans `js/maths/expression.js`.
- Styles : un fichier par partie dans `css/`, chargés dans l’ordre de `index.html`. Texte posé sur une couleur de matière : `--texte-sur-accent` (contraste vérifié par `tests/couleurs.test.js`). La classe `contenu-etroit` suit la place réellement disponible.

## Animations des cours

Un registre par famille dans `js/animations/index.js` : `maths`, `combinatoire`, `code`, `tris`, `anglais`, `sig`. Chaque famille annonce ses noms : seules les familles citées par le cours sont chargées. Une nouvelle animation s’ajoute dans son fichier et dans la liste `noms` de sa famille. `lecteur.js` sert aux pas à pas, `outils.js` donne le dessin SVG, `cliquable` et `glisser` (utilisables au clavier).

## Serveur

- `serveur/index.js` lit les réglages (`serveur/reglages.js`, une valeur inconnue arrête le démarrage) et lance `serveur/serveur.js` (table de routes). `gardes.js` : hôte, origine, jeton. `fichiers.js` : liste blanche, réponses « inchangé » (304), plages, CSP. `executeurs.js` : Rust, Python, C.
- Sommaires (`serveur/contenu-code.js`) : titres et compteurs seulement, calculés au démarrage, gardés en mémoire et recalculés pour le domaine modifié. Énoncés, corrections et vidéos sont lus à l’ouverture d’un exercice ou d’un cours. Un chapitre illisible est écrit dans le journal et signalé sur l’accueil ; les autres restent accessibles.
- API : `GET /api/etat`, `POST /api/etat/rafraichir`, `GET /api/sommaire/<domaine>`, `POST /api/<langage>/executer|verifier`, `GET|POST /api/progression`, `GET /api/quiz-du-jour[/<id>]`, `/api/<synchro>/…`. Mauvaise méthode : 405.
- Chaque POST demande une origine permise, du JSON et le jeton de session. Les lectures venues d’un autre site sont refusées.
- Exécution : 10 s au plus, tous les programmes lancés sont arrêtés, même ceux laissés en arrière-plan. Un exercice sans test répond « Vérification impossible », jamais « Réussi ».

## Tests

`npm run test:rapide` comprend le format de tout le contenu, les noms d’animation, les empreintes de `vendor/` et des parcours dans Chrome sans fenêtre (sautés si Chrome est absent ; autre navigateur : `ESGI_NAVIGATEUR=<chemin>`). `npm run types` signale les noms cassés ou inutiles.

Bibliothèque de `vendor/` à mettre à jour : remplacer ses fichiers, changer sa version dans `vendor/versions.json`, lancer `node scripts/empreintes-vendor.js`, puis les tests.
