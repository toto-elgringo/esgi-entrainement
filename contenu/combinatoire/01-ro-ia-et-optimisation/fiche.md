# RO, IA et optimisation combinatoire

## Définitions

- **Recherche opérationnelle (RO)** ou **aide à la décision** : méthodes rationnelles pour trouver **la meilleure** décision selon un objectif chiffré (coût, distance, délai).
- **IA (Minsky)** : programmes qui font des tâches que **les humains font encore mieux** que les machines. Référence = l'humain ; solution **satisfaisante**, optimalité souvent pas recherchée.
- **Métaheuristiques** : à la frontière RO / IA, méthodes génériques pour des problèmes de RO, sans garantie d'optimum.
- **Problème d'optimisation** : **variables de décision** (ce que je choisis) + **fonction objectif** (un nombre à minimiser ou maximiser) + **contraintes** (conditions à respecter).
- **Données** (paramètres) : nombres imposés par l'énoncé (capacité, distances, nombre de véhicules) ; servent à écrire les contraintes, ce ne sont **pas** des variables.
- **Réalisable** : respecte toutes les contraintes. **Optimale** : la meilleure des réalisables.
- **Problème de décision** : réponse oui / non (« existe-t-il… ? », « suffit-il… ? », « peut-on… ? »).
- **Version décision** d'une optimisation : mêmes contraintes + seuil $K$ : valeur **au plus** $K$ (si on minimise), **au moins** $K$ (si on maximise).
- **Optimisation combinatoire** : choisir la meilleure solution parmi un ensemble **fini** (souvent astronomique) de candidats **discrets** (ordres, sous-ensembles, affectations), selon un critère, sous contraintes.
- **PLNE** : programmation linéaire en nombres entiers (variables entières).

## Formules

| Ce qu'on choisit | Nombre de candidats |
|---|---|
| un ordre de $n$ éléments (permutation) | $n! = 1 \times 2 \times \dots \times n$ |
| un sous-ensemble de $n$ éléments | $2^n$ |
| une affectation de $n$ éléments à $k$ choix | $k^n$ |
| TSP : ordres de visite | $n!$ |
| TSP : départ fixé | $(n-1)!$ |
| TSP : tournées distinctes (départ fixé, sens ignoré) | $\dfrac{(n-1)!}{2}$ |

## Les quatre problèmes fondateurs

| Problème | Variables | Objectif | Contraintes |
|---|---|---|---|
| **Voyageur de commerce (TSP)** | ordre de visite des $n$ villes | min. distance totale | chaque ville une fois, retour au départ |
| **Sac à dos** | $x_i \in \{0, 1\}$ | max. $\sum_i v_i x_i$ | $\sum_i p_i x_i \le C$ |
| **Coloration de graphe** | couleur de chaque sommet | min. nombre de couleurs | sommets reliés → couleurs différentes |
| **Ordonnancement** | machine et date de début de chaque tâche | min. **makespan** (fin de la dernière tâche) | une tâche à la fois par machine, précédences |

- **VRP** (*Vehicle Routing Problem*) : tournées de plusieurs véhicules depuis un dépôt (charge max, chaque client servi une fois).
- **Planning d'examens** : sommets = examens, arête = un étudiant passe les deux, couleurs = créneaux.
- **Postier chinois** : parcourir chaque **arête** (rue) au moins une fois → polynomial. Visiter chaque **sommet** (adresse) une fois → TSP, difficile.

## Méthodes

- **Modéliser** : pour chaque élément de l'énoncé : je le choisis ? (variable) ; je l'optimise ? (objectif) ; condition ? (contrainte) ; sinon donnée.
- **Reconnaître du combinatoire** : solutions qui se comptent (pas une grandeur continue) **et** un critère à optimiser.
- **Sac à dos à la main** : pour chaque sous-ensemble, poids d'abord (réalisable ?), puis valeur ; garder la meilleure valeur **parmi les réalisables**.
- **Nombre minimum de couleurs** : $k$ sommets tous reliés deux à deux (un triangle = 3) ⇒ au moins $k$ couleurs ; une coloration vérifiée arête par arête avec $k$ couleurs ⇒ $k$ suffisent.
- **Heuristique de liste** : tâches dans l'ordre donné, chacune sur la machine **la moins chargée** (rapide, pas toujours optimal).
- **Borne inférieure du makespan** : $\dfrac{\text{durée totale}}{m}$ ($m$ machines identiques) ; un planning qui l'atteint est optimal.

## Pièges

- TSP : répondre $n!$ ou $(n-1)!$ au lieu de $\dfrac{(n-1)!}{2}$ tournées distinctes.
- Sac à dos : on maximise la **valeur**, c'est le **poids** qui est limité ; « le meilleur objet d'abord » ne suffit pas ; une solution non réalisable ne compte pas.
- Nombre de couleurs ≠ nombre de sommets : deux sommets non reliés peuvent partager une couleur.
- Makespan ≠ somme des durées : c'est la fin de la machine la plus chargée.
- « Ne pas dépasser le budget » est une contrainte, pas l'objectif.
- Combinatoire ne veut pas dire « combiner des ordinateurs » : ce sont les **combinaisons** possibles (ordres, choix, affectations).
