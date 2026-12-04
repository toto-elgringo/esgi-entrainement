# Les algorithmes génétiques

## Définitions

- **Algorithme génétique (AG)** : fait évoluer une **population** de solutions (sélection naturelle, Darwin 1859). Recuit = **une** solution ; AG = une meute.
- **Individu** : une solution candidate. **Population** : les individus traités ensemble. **Génération** : un tour de boucle.
- **Gènes** (chromosome) : le codage de la solution.
- **Fitness** : qualité d'un individu, **à maximiser**.
- **Sélection** : choisir les parents en favorisant les meilleurs. **Pression de sélection** : à quel point on favorise les meilleurs.
- **Croisement** (*crossover*) : combiner **deux** parents en un ou deux enfants (fréquent, $p_c \approx 0{,}8$).
- **Mutation** : perturbation **rare** d'**un** individu ($p_m \approx 0{,}01$) ; rôle : **maintenir la diversité**, réintroduire des gènes perdus ; aveugle.
- **Permutation** : chaque élément exactement une fois.
- **Dérive génétique** : perte de diversité due au hasard, surtout en **petite** population.
- **Convergence prématurée** : sélection **trop dure** (troncature « N % meilleurs ») → armée de clones (équivalent d'un minimum local).
- **Élitisme** : recopier d'office **quelques** meilleurs dans la génération suivante.
- **Algorithme mémétique** : AG terminé par une recherche locale.

## Formules

| Notion | Formule |
|---|---|
| Fitness depuis un coût $c$ | $f = \dfrac{1}{c}$ (ou $\dfrac{k}{c}$) ; $f = c_{\max} - c$ (le pire a fitness 0) |
| Roulette | $P(i) = \dfrac{f_i}{\sum_j f_j}$ |
| Tournoi ($k$ tirages avec remise, $N$ individus) | $P(\text{le meilleur gagne}) = 1 - \left(\dfrac{N-1}{N}\right)^k$ |
| Nombre moyen de mutants | taille de la population × $p_m$ |

| Codage | Problèmes |
|---|---|
| vecteur binaire (0/1) | sac à dos, sélection de variables |
| permutation | voyageur de commerce, ordonnancement |
| vecteur d'entiers | PLNE |

## Méthodes

- **Cycle** : initialisation (une fois) → évaluation → sélection (roulette ou tournoi) → croisement → mutation → remplacement → … jusqu'à l'arrêt (générations, stagnation, temps).
- **Contraintes** : **pénaliser** (baisser la fitness selon la violation), **réparer** (ex. retirer des objets), ou **coder** pour que l'interdit n'existe pas (permutation : chaque ville une fois automatiquement).
- **Sac à dos binaire** : lire les bits dans l'ordre des objets, sommer poids et valeurs, comparer à la capacité (≤), puis pénalité sur les kg en trop ou réparation.
- **Tournoi** : $k = 1$ = tirage uniforme (aucune pression) ; $k$ grand = le meilleur gagne presque toujours ; $k = 2$ ou 3 = compromis.
- **Croisement un point** : même coupure pour les deux parents, échange des fins (binaire seulement).
- **Croisement OX** (permutations) : (1) recopier le segment du parent 1 à sa place ; (2) lire le parent 2 depuis le début en sautant les villes déjà placées ; (3) remplir **à partir de la case qui suit le segment**, puis revenir au début.
- **Mutations** : inverser un bit ; échanger deux villes.
- **Diagnostic** : sélection trop dure ? → convergence prématurée (adoucir : roulette, tournoi) ; sinon petite population ? → dérive génétique (agrandir la population).
- **Réglages** : population 50 à 200, $p_c \approx 0{,}8$, $p_m \approx 0{,}01$, élitisme, recherche locale finale.

| Opérateur | Effet sur la diversité |
|---|---|
| garder les « N % meilleurs » | la détruit |
| roulette | les meilleurs dominent, les autres survivent un peu |
| tournoi | pression réglable par $k$ |
| croisement | explore en réutilisant de grands blocs |
| mutation | réinjecte de la diversité |

## Pièges

- Roulette : diviser par la **somme des fitness**, pas par le nombre d'individus ni la somme des longueurs ; pas $1/N$ pour chacun.
- Tournoi : pas $k/N$ (c'est sans remise) ; $\left(\frac{N-1}{N}\right)^k$ est la probabilité de **ne pas** tirer le meilleur.
- Croisement naïf sur des permutations → doublons (une ville deux fois, une autre absente).
- OX : ne pas remplir depuis la position 1.
- Une fitness plus dure ($10^4 / L^2$ au lieu de $1000/L$) **augmente** la pression de sélection.
- Une grande population ne protège pas d'une troncature.
- Élitisme ≠ recopier le meilleur partout (ça, c'est la convergence prématurée).
- Poids exactement égal à la capacité = réalisable.
