# Théorie des graphes

## Définitions

- **Graphe orienté** $G = (X, U)$ : sommets $X$, **arcs** = couples $(u, v)$, parcourus de $u$ vers $v$ seulement.
- **Graphe non orienté** : **arêtes** = paires $\{u, v\}$, sans direction. **Multigraphe** : plusieurs arêtes possibles entre deux sommets.
- **Chemin** (orienté) / **chaîne** (non orienté) : suite de sommets reliés de proche en proche. Refermé : **circuit** / **cycle**. **Boucle** : arc d'un sommet vers lui-même.
- **Élémentaire** : pas deux fois le même **sommet**. **Simple** : pas deux fois le même **arc**.
- **Hamiltonien** : chaque **sommet** une fois. **Eulérien** : chaque **arc / arête** une fois.
- **Ordre** : nombre de sommets.
- **Degré** $\delta(v)$ : arêtes qui touchent $v$. En orienté : $\delta^+$ (arcs qui **partent**), $\delta^-$ (arcs qui **arrivent**), $\delta = \delta^+ + \delta^-$ ; une boucle compte 2.
- **Connexe** : une chaîne entre tout couple. **Composante connexe** : morceau d'un seul tenant (un sommet isolé en est une).
- **Fortement connexe** (orienté) : un chemin de $u$ vers $v$ **et** de $v$ vers $u$, pour tout couple.
- **Complet** : chaque sommet relié à tous les autres ($K_n$).
- **Matrice d'adjacence** : $A[i, j] = 1$ s'il y a un arc de $i$ vers $j$ (ligne = origine, colonne = extrémité) ; symétrique en non orienté.
- **Liste d'adjacence** : pour chaque sommet, ses voisins (successeurs). **Matrice d'incidence** : sommets × arêtes.
- **DAG** : graphe orienté sans circuit. **Tri topologique** : ordre où tous les arcs vont de gauche à droite.
- **Coloration** : deux sommets reliés ont des couleurs différentes. **Nombre chromatique** $\chi$ : minimum de couleurs.
- **Clique** : sommets tous reliés deux à deux ; $\omega$ = taille de la plus grande. $\Delta$ = degré maximal.
- **Biparti** : deux groupes sans arête à l'intérieur d'un groupe. **Roue** $W_n$ : cycle $C_n$ (jante) + un moyeu relié à toute la jante.

## Formules

| Notion | Formule |
|---|---|
| Poignées de main | $\sum_v \delta(v) = 2\,\lvert U \rvert$ |
| Orienté | $\sum \delta^+ = \sum \delta^- = \lvert U \rvert$ |
| Complet non orienté | $\dfrac{N(N-1)}{2}$ arêtes, chaque degré $N - 1$ |
| Complet orienté | $N(N-1)$ arcs ; $N^2$ avec les boucles |
| Matrice orientée | ligne → $\delta^+$ ; colonne → $\delta^-$ ; trace → boucles ; total → arcs |
| Matrice non orientée | ligne → $\delta$ ; total = $2 \times$ arêtes |
| Mémoire | matrice $N^2$ ; listes $N + \lvert U \rvert$ (orienté), $N + 2\lvert U \rvert$ (non orienté) |
| BFS, DFS | $O(\lvert X \rvert + \lvert U \rvert)$ ; Hierholzer $O(\lvert U \rvert)$ |
| Encadrement | $\omega \le \chi \le \Delta + 1$ |
| $\chi$ classiques | chaîne, arbre, cycle pair : 2 ; cycle impair : 3 ; $K_n$ : $n$ ; roue $W_n$ : 3 si $n$ pair, 4 si $n$ impair |

## Théorèmes

- **Parité** : le nombre de sommets de degré impair est toujours **pair**.
- **Euler** (graphe **connexe**) : 0 sommet impair → **cycle** eulérien ; 2 sommets impairs → **chaîne** eulérienne entre ces deux sommets ; 4 ou plus → rien.
- Orienté : chemin eulérien seulement si $\delta^+ = \delta^-$ partout, sauf $+1$ au départ et $-1$ à l'arrivée.
- **BFS** : visite par distance croissante ; profondeur dans l'arbre BFS = distance en arêtes.
- Tri topologique ⟺ pas de circuit (DAG). Plusieurs tris possibles.
- **Biparti** ⟺ aucun cycle impair ⟺ $\chi \le 2$. **Quatre couleurs** (Appel et Haken, 1976) : graphe planaire → $\chi \le 4$.
- Décider $\chi \le k$ : NP-difficile dès $k \ge 3$. Hamiltonien : NP-difficile ; eulérien : linéaire.

## Méthodes

- **Degrés** : tableau sommet / arêtes qui le touchent (en orienté : sortants / entrants) ; vérifier avec la somme = $2 \lvert U \rvert$.
- **Matrice** : chaque 1 en ligne $i$, colonne $j$ = arc $i \to j$ ; lire les arcs ligne par ligne.
- **Composantes** : partir d'un sommet, marquer tout ce qu'on atteint, recommencer depuis un sommet non marqué.
- **Chemins hamiltoniens** : lister les successeurs, explorer chaque départ comme un arbre de choix ; un sommet de degré 1 est une extrémité ; plus de deux sommets de degré 1 → aucun.
- **Chaînes eulériennes** : compter les sommets impairs ; partir de l'un, énumérer, puis doubler pour l'autre sens.
- **Rendre un graphe eulérien** : chaque arête ajoutée change la parité de ses deux bouts ; minimum = (sommets impairs) / 2.
- **BFS** : file, marquer en enfilant. **DFS** : pile / récursivité, descendre dans le premier voisin non vu.
- **Tri topologique** : DFS, noter chaque sommet quand il est **fini**, lire la liste à l'envers.
- **Glouton** : sommets dans un ordre donné, plus petite couleur absente chez les voisins **déjà coloriés**.
- **Trouver $\chi$** : une clique (borne inférieure) + une coloration qui l'atteint.
- **Modéliser une coloration** : sommet = cours / émetteur, arête = conflit, couleur = créneau / fréquence.

## Pièges

- Hamiltonien (sommets) ≠ eulérien (arêtes).
- En orienté, le sens compte : $(2, 1)$ n'est pas $(1, 2)$ ; le degré compte entrants **et** sortants.
- Lignes = sortants, colonnes = entrants (pas l'inverse) ; ne pas oublier la boucle sur la diagonale.
- Matrice non orientée : total = $2 \times$ arêtes.
- Mêmes degrés ne veut pas dire même graphe.
- Une chaîne et son inverse comptent pour deux quand on compte des suites de sommets.
- Pas connexe → ni hamiltonien ni eulérien. Un sommet isolé est une composante.
- L'arbre DFS ne donne pas les distances.
- Tri topologique = ordre de fin **à l'envers**.
- Le glouton dépend de l'ordre : $\le \Delta + 1$, pas forcément $\chi$. La borne $\omega$ n'est pas toujours atteinte ($W_5$ : $\omega = 3$, $\chi = 4$).
- Même créneau possible ⟺ pas d'arête directe (un voisin commun ne compte pas).
