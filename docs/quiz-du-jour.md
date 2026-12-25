# Quiz du jour

- Actifs seulement si `ESGI_QUIZ_DU_JOUR` donne un dossier (un fichier `<id>.json` par quiz, hors git). Format et règles : `CONTENU.md`, « Quiz du jour ».
- `node scripts/quiz-du-jour.js ajouter|importer <fichier.json>` vérifie le quiz, l’écrit et affiche `OK : …` ou `ERREUR : …` (code 1, rien d’écrit).
- `GET /api/quiz-du-jour` (liste, `{ active: false }` sans la variable) et `GET /api/quiz-du-jour/<id>` (404 si absent). Une panne est annoncée comme une panne, avec un bouton « Réessayer ».
- Progression : `quizDuJour` (meilleure note), `notesQuiz` (note perso, 20 000 caractères au plus), partie en cours sous `jour/<id>` dans `partiesQuiz`.
