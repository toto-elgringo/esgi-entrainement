# Un PLNE et la comparaison des méthodes

## Définitions

- **PLNE** (programme linéaire en nombres entiers) : objectif et contraintes **linéaires** (sommes de « nombre × variable », pas de $x^2$, $xy$, $1/x$) + variables **entières** (intégrité).
- **Relaxation continue** : le même problème sans l'obligation d'être entier.
- **Contrainte serrée** : atteinte avec égalité (toujours respectée, le signe est $\le$).
- **Branch & bound** (séparer et évaluer) : méthode **exacte** qui trouve l'optimum entier **et le prouve**.
- **Optimum local** : aucun voisin réalisable meilleur ; **optimum global** : le meilleur de tous.
- **Référence** (*baseline*) : descente **multi-start** (10 à 100 redémarrages), étalon des méthodes plus compliquées.
- **Moyenne** : somme des résultats ÷ nombre de lancements. **Étendue** (dispersion) : plus grand − plus petit. **Régulière** : petite étendue.
- **Gel** : en fin de recuit, $T$ si petite que plus rien n'est accepté (simple descente). **Parallélisable** : travail réparti sur plusieurs processeurs.

## Formules

| Notion | Règle |
|---|---|
| Atelier | $\max z = 6x + 9y$ sous $2x + 5y \le 22$, $x + y \le 6$, $x, y \in \mathbb{N}$ |
| Relaxation de l'atelier | $(\frac{8}{3} ; \frac{10}{3})$, $z = 46$ ; optimum entier $(3, 3)$, $z = 45$ |
| Borne de la relaxation | max → **borne supérieure** de l'optimum entier ; min → borne inférieure |
| Recuit en maximisation | baisse = profit actuel − profit du voisin ($> 0$) ; acceptée avec $e^{-\text{baisse}/T}$ |
| Croisement de $(x_1, y_1)$ et $(x_2, y_2)$ | enfants $(x_1, y_2)$ et $(x_2, y_1)$ |

## Méthodes

- **Lire un point** $(x, y)$ : objectif avec ses coefficients ; chaque contrainte avec **ses** coefficients ; vérifier $\le$ une par une. Une seule violée = irréalisable.
- **Relaxation** : résoudre le système des deux contraintes serrées (substitution), vérifier, comparer le profit aux autres coins.
- **Énumération** : pour chaque $y$, chaque contrainte donne une limite sur $x$ ; garder la **plus petite**, arrondie vers le bas ; garder le $y$ au meilleur profit.
- **Branch & bound** : (1) évaluer : relaxation ; (2) séparer sur une variable à virgule ($y = 1{,}5$ → $y \le 1$ et $y \ge 2$) ; (3) couper une branche dont la borne est **plus petite** que la meilleure solution entière connue ; (4) toutes les branches résolues ou coupées → optimum prouvé.
- **Métaheuristique sur l'atelier** : codage $(x, y)$, coût = profit (points irréalisables rejetés), voisinage $\pm 1$ sur une coordonnée.
- **Descente en meilleure amélioration** : lister tous les voisins, rayer les irréalisables, prendre le meilleur s'il améliore, sinon arrêt (atelier : bloquée en $(1, 4)$ à 42).
- **Sortir du piège** : recuit (accepter $(1,4) \to (1,3)$) ; AG (croiser $(2,3)$ et $(3,2)$ → $(3,3)$) : le croisement **saute** sans passer par les points moins bons.
- **Comparer des méthodes aléatoires** : plusieurs lancements (**30** standard), mêmes instances, même budget ; rapporter moyenne **et** dispersion.
- **Arrêt réaliste** : temps, itérations sans amélioration, erreur nulle si atteignable ; jamais l'espoir d'une preuve.

| | Recherche locale | Recuit simulé | Algorithme génétique |
|---|---|---|---|
| Solutions | une | une | une population |
| Contre les minima locaux | rien (multi-start) | acceptation $e^{-\Delta E/T}$ | diversité, croisements, mutations |
| Paramètres clés | voisinage, redémarrages | $T_0$, loi de refroidissement, itérations par palier | taille, $p_c$, $p_m$, opérateurs |
| Force | simple, rapide, référence | simple, efficace sur grandes instances | exploration large, parallélisable |
| Faiblesse | minima locaux | réglage de $T$, gel | beaucoup de paramètres, perte de diversité |

Indices : température → recuit ; population, croisement, mutation → AG ; seulement des redémarrages → recherche locale.

## Pièges

- Arrondir la solution continue : irréalisable (vers le haut) ou pas optimal (vers le bas) ; aucune règle d'arrondi fiable.
- Énumération : ne regarder qu'une contrainte.
- Une branche n'a pas besoin d'être explorée jusqu'au bout si sa borne est trop faible.
- Bloqué ≠ hors contraintes : un optimum local est réalisable.
- Recuit : donner l'exposant au lieu de la probabilité ; oublier de diviser par $T$.
- Un seul lancement peut tromper ; étendue = max − min (pas entre deux lancements voisins).
