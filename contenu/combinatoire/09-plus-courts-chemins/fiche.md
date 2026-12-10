# Plus courts chemins

## Définitions

- **Graphe pondéré** : chaque arc (arête) porte un **poids** = coût pour aller d'un nœud à l'autre.
- **Matrice de coûts** : case $(i, j)$ = poids de l'arc $i \to j$ (ligne = origine, colonne = extrémité) ; $0$ = pas d'arc.
- **Coût d'un chemin** : somme des poids de ses arcs. **Plus court chemin** : chemin de coût minimal.
- **Score** : coût du meilleur chemin connu depuis le départ ; **prédécesseur** : nœud d'où l'on vient.
- **Atteint** : a reçu un score fini. **Exploré** : choisi par l'algorithme (score définitif). **Amélioré** : score qui baisse (on barre l'ancien).
- **Relâcher** l'arc $u \to v$ : si $\text{score}(u) + \text{coût}(u \to v) < \text{score}(v)$, mettre à jour $v$.
- **Circuit négatif** : circuit de poids total $< 0$ → plus de plus court chemin.
- **Heuristique** $h$ : estimation du coût restant jusqu'à l'objectif. $g$ = coût réel déjà payé (R), $h$ = coût estimé (E), $f = g + h$ = coût total.
- **Admissible** : $h(u) \le$ coût réel de $u$ à l'objectif (ne surestime jamais).
- **Cohérente** (monotone) : $h(u) \le \text{coût}(u \to v) + h(v)$ pour tout arc.
- **Recherche gloutonne** : choisit le plus petit $h$ seul, sans garantie.
- **Sous-structure optimale** : un morceau d'un plus court chemin est un plus court chemin (base de la programmation dynamique).

## Formules

| Notion | Formule |
|---|---|
| Mise à jour | $\text{score}(v) \leftarrow \min(\text{score}(v),\ \text{score}(u) + \text{coût}(u \to v))$ |
| A* | choisir le plus petit $f(n) = g(n) + h(n)$ |
| Manhattan (sans diagonales) | $h = \lvert x - x_A \rvert + \lvert y - y_A \rvert$ |
| Vol d'oiseau (avec diagonales) | $h = \sqrt{(x - x_A)^2 + (y - y_A)^2}$ ; pas diagonal $\sqrt{2} \approx 1{,}41$ |
| Bellman-Ford | $\lvert X \rvert - 1$ tours + 1 tour de détection ; $O(\lvert X \rvert \cdot \lvert U \rvert)$ |
| Grille vide, cases de coût réel $< C$ | $1 + 4(1 + 2 + \dots + (C-1))$ |
| Grille vide, rectangle entre D et A | $f = $ coût optimal ; un pas hors du rectangle : $f + 2$ |

## Algorithmes

| Algorithme | Choisit | Poids | Garantie |
|---|---|---|---|
| Dijkstra (1959) | plus petit score $g$ | $\ge 0$ | optimal |
| Bellman-Ford (1956, 1958) | rien : relâche tous les arcs | négatifs permis | optimal, détecte les circuits négatifs |
| A* (1968) | plus petit $f = g + h$ | $\ge 0$ | optimal si $h$ cohérente (sans réouverture) |
| Glouton (meilleur d'abord) | plus petit $h$ | | aucune |
| Glouton local | arc le moins cher à chaque pas | | aucune |
| DFS | premier voisin non vu | | un chemin, pas le plus court |

## Méthodes

- **Dijkstra à la main** : tableau une ligne par itération ; choisir le plus petit score non fixé (✔), mettre à jour ses successeurs (score + prédécesseur), barrer les scores améliorés ; arrêt quand la destination est choisie ; plus petit score $= \infty$ → inaccessible.
- **Remonter le chemin** : prédécesseurs depuis la destination.
- **Égalités** : ordre de choix libre, le coût final ne change pas.
- **Bellman-Ford à la main** : à chaque tour, relâcher les arcs dans l'ordre donné ; un tour sans changement → fini.
- **A* sur grille** : $g$ = pas depuis D, $h$ = Manhattan jusqu'à A, $f = g + h$.
- **Cohérence** : vérifier l'inégalité **arc par arc**. Admissibilité : comparer $h$ au vrai coût restant.
- **Reconnaître une exploration** : (1) chemin de coût $C$ ? sinon ni l'un ni l'autre ; (2) tout coût réel $< C$ exploré → Dijkstra ; (3) tout $f < C$ exploré → A* ; deux oui → les deux (couloir).
- Formes : losange (sans diagonales) ou octogone (avec) = Dijkstra ; collé au trajet = A* ; droit au but sans optimum = glouton ; tordu = DFS.

## Pièges

- C'est le coût **accumulé** qui compte, pas le dernier arc.
- Arc négatif : Dijkstra peut se tromper sans prévenir (un nœud fixé n'est jamais revu).
- Le nombre de tours de Bellman-Ford est $\lvert X \rvert - 1$, pas $\lvert X \rvert$ ni $\lvert U \rvert$.
- Cohérente ⇒ admissible, **pas** l'inverse. Ce sont des propriétés de l'heuristique, pas de l'algorithme.
- $h = 0$ redonne Dijkstra ; l'heuristique change l'ordre d'exploration, pas le résultat.
- Une heuristique qui ignore un mur fait explorer des culs-de-sac sans fausser le coût.
- Le chemin le moins cher n'a pas forcément le moins d'arcs.
- Atteint ≠ exploré : un nœud peut avoir un score sans être choisi.
