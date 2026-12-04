# Métaheuristiques et recherche locale

## Définitions

- **Heuristique** : méthode astucieuse qui donne vite une solution correcte, sans promettre la meilleure.
- **Métaheuristique** : méthode d'optimisation **générique**, souvent **stochastique** (hasard), **sans garantie d'optimalité**. « Méta » = au-dessus : elle **pilote** une heuristique de bas niveau (le voisinage).
- **Recette commune** : un **codage** des solutions + une **fonction de coût** (ou *fitness*) + des **mouvements élémentaires**.
- **Voisinage** $V(s)$ : solutions atteignables depuis $s$ en **un** mouvement.
- **Optimum local** : aucun voisin **strictement** meilleur : $c(s') \ge c(s)$ pour tout $s' \in V(s)$. **Optimum global** : le meilleur de tous (aussi local ; l'inverse est faux).
- **Descente** : passer à un voisin qui n'aggrave pas le coût ; version **stricte** : seulement améliorant, s'arrête seule sur un optimum local.
- **Plateau** : zone où le coût ne bouge pas.
- **Multi-start** : relancer la descente depuis plusieurs états initiaux au hasard, garder la meilleure (sans garantie).
- **Glouton** : à chaque étape le meilleur choix du moment, sans retour en arrière.
- **Construction** (crée une solution, ex. plus proche voisin) / **amélioration** (répare, ex. 2-opt) / **métaheuristique** (pilote ces briques).
- **2-optimale** : aucun échange 2-opt ne raccourcit = optimum local pour le 2-opt. **k-opt** : retire $k$ arêtes (Lin et Kernighan : $k$ variable).

| | Méthodes exactes | Métaheuristiques |
|---|---|---|
| Résultat | optimum global prouvé | bonne solution, sans preuve |
| Temps | peut exploser | contrôlé par le critère d'arrêt |
| Taille | petites et moyennes instances | grandes instances |

## Formules

| Notion | Formule |
|---|---|
| Erreur des cubes ($y_i$ = ligne du cube $i$) | $E = \sum_{i \neq j \text{ de même couleur}} \lvert y_i - y_j \rvert$ (chaque paire dans les deux sens) |
| Échanges horizontaux | lignes × (cubes par ligne − 1) |
| Échanges verticaux | (lignes − 1) × colonnes |
| États : objets tous différents | $n!$ ; diviser par $k!$ par groupe de $k$ objets indiscernables : $\dfrac{27!}{(9!)^3}$ |
| Coloriages libres | couleurs$^{\text{positions}}$ ($3^{27}$, contient des états impossibles) |
| Multi-start : au moins un succès en $k$ lancements | $1 - (1-p)^k$ |
| Nombre de lancements pour atteindre $q$ | $k \ge \dfrac{\ln(1-q)}{\ln(1-p)}$, arrondi **au-dessus** |
| Tournées distinctes | $\dfrac{(n-1)!}{2}$ |
| Voisins 2-opt | $\dfrac{n(n-3)}{2}$ |
| 2-opt améliorant | $d(a,c) + d(b,d) < d(a,b) + d(c,d)$ |
| Gain 2-opt | $\big(d(a,b) + d(c,d)\big) - \big(d(a,c) + d(b,d)\big)$ ; nouvelle longueur = ancienne − gain |

Cubes 3 × 9 : 24 horizontaux + 18 verticaux = 42 mouvements ; état résolu = 0 ; un échange vertical depuis l'état résolu = $2 \times 8 \times 2 = 32$.

## Méthodes

- **Recherche locale naïve** : permutation au hasard → évaluer → défaire si l'erreur augmente → recommencer. Arrêt : temps, nombre de permutations, erreur = 0.
- **Première amélioration** : premier voisin améliorant trouvé. **Meilleure amélioration** : tout le voisinage, on prend le meilleur (plus cher par pas, moins de pas).
- **Minima locaux sur un paysage** : comparer chaque coût à ceux des voisines ; minimum local si aucune n'est strictement plus basse.
- **Plus proche voisin** : depuis la ville courante, la plus proche **non visitée** ; à la fin, retour au départ.
- **Pas 2-opt** : inverser un segment ; on retire l'arête qui **entre** dans le segment et celle qui en **sort** ; les arêtes intérieures restent (parcourues à l'envers).

## Pièges

- Échange horizontal : erreur inchangée (plateau).
- Modélisation « coloriages libres » rejetée : les couleurs sont **données**, on déplace, on ne repeint pas.
- Probabilités : jamais $k \times p$ ; $(1-p)^k$ est la probabilité d'**échec**.
- Gain = retirées − ajoutées (pas l'inverse) ; on **retire** le gain de la longueur.
- Le pas suivant repart de la tournée **courante**.
- Oublier l'arête de retour au départ.
- Une tournée lue à l'envers est la **même** tournée.
- Le résultat de la descente dépend du départ et de la variante ; minimum local ≠ global.
