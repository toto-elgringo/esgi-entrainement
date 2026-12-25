# Examens blancs

- Matière `examens-blancs` (`MATIERES_AVEC_CHRONO`, `MATIERES_PAR_SECTION` dans `js/domaines.js`). Un chapitre y entre avec `matieres`, `duree` (minutes) et `examen` (ex. « Partiel 1 ») dans son `chapitre.json`, quel que soit son domaine.
- Sujets rangés par grande matière, puis par examen (`js/parcours.js`).
- Chrono libre par sujet, dans la partie `chronos` de la progression : `{ cumul, demarreLe, essais: [{ finiLe, duree, reussis, total }] }`, 30 essais gardés. Logique dans `js/chrono.js`, affichage dans `js/vues/chrono.js`.
- Le temps est calculé depuis `demarreLe` : il continue si la page est fermée, jusqu’à « Pause » ou « Terminer ».
- Meilleur essai : la plus grande part d’exercices réussis, puis le temps le plus court. Un essai peut être supprimé de l’historique.
