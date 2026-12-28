# ESGI Entraînement

Site d'entraînement pour les cours de l'ESGI : cours résumé, quiz et exercices corrigés automatiquement par chapitre. **Dépôt public, partagé avec la classe** : aucune information personnelle, aucun chemin de PC, aucun support de prof entier, rien sur l'organisation du serveur. Les notes privées vont dans le dépôt privé `hermes-memoire`.

## Commandes

| Commande | Rôle |
|---|---|
| `npm start` | site local (http://localhost:3001) |
| `npm run test:rapide` | tests sans compilation, format du contenu et parcours Chrome compris |
| `npm test` | tous les tests |
| `npm run types` | noms cassés ou inutiles |
| `npm run sommaire` | après toute modification du contenu de code |
| `npm run verifier-contenu [-- --format] [-- <domaine>[/<chapitre>[/<exercice>]]]` | contrôle du contenu ; sans `--format`, lance chaque solution |
| `npm run deployer` | met le serveur à jour (depuis `main`, poussé et propre) |

Compteurs (chapitres, exercices) : dernière ligne de `npm run verifier-contenu -- --format`.

## Où trouver quoi

| Sujet | Fichier |
|---|---|
| Format exact du contenu, style des explications, vidéos, fiches | `CONTENU.md` |
| Page, serveur, API, animations, tests, bibliothèques | `docs/architecture.md` |
| Progression, synchronisation, copies de secours | `docs/progression.md` |
| Examens blancs et chrono | `docs/examens-blancs.md` |
| Quiz du jour | `docs/quiz-du-jour.md` |
| Déploiement | `docs/deploiement.md` |
| Synchros MyGES et Schooding | `docs/myges-api.md`, `docs/schooding.md` |
| Réglages (variables d'environnement) | `README.md` |
| Tâches à faire | `TODO.md` |

## Structure

```
index.html, css/       page et styles (un fichier par partie, ordre fixé par index.html)
js/                    app.js (assemblage), routeur.js, stockage.js, synchro-progression.js…
  reponses/            exercices à réponses, tous domaines
  code/                exercices de code (éditeur, résultat, exemples « Essayer »)
  animations/          animations des cours, par famille
  vues/                une vue par page
serveur/               serveur Node sans dépendance ; rust.js, python.js, c.js ; synchros
contenu/<domaine>/     chapitres
scripts/               contrôle du contenu, vidéos, quiz du jour, déploiement
vendor/                bibliothèques embarquées, suivies dans versions.json
tests/                 node:test
```

Domaines de code : `rust`, `rust-avance`, `python`, `c`. Domaines à réponses : `maths`, `combinatoire`, `anglais`, `electif`. Déclarés dans `js/domaines.js`.

## Conventions

- Code, noms et textes en français, sans commentaire dans le code. Aucune dépendance npm, pas de build.
- Un test pour chaque changement de comportement.
- Explications « bêtes mais complètes », pas à pas, finies par « À retenir » (`CONTENU.md`).
- Solutions sans aucun avertissement (cargo, clippy, gcc `-Wall -Wextra`). LaTeX des JSON avec `\` doublés.
- Un nouveau chapitre a sa `fiche.md`, sauf entraînements et examens blancs.
- Textes insérés dans la page : toujours `echapper()`.

## Pièges

- La progression est rangée par adresse, port compris : ne pas changer le port par défaut (3001) sans prévenir.
- Règles de fusion partagées entre la page et le serveur (`js/fusion-progression.js`) : un changement touche les deux, et ne doit jamais faire perdre de progression.
- Formules KaTeX seulement pour `maths` et `combinatoire` (l'anglais contient des prix en `$`).
- `index.html` liste les modules à précharger : un import ajouté au démarrage doit y être aussi (un test le dit).
- Smart App Control (Windows) bloque parfois un programme compilé (« spawn UNKNOWN », os error 4551) : relancer, le contenu n'est pas en cause.
- Pendant une synchro, Claude ne peut modifier que `contenu/` et les notes, et ne lance que les commandes de `OUTILS_AUTORISES_CLAUDE` (`serveur/synchro.js`).
