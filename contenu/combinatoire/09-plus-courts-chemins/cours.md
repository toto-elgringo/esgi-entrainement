# Plus courts chemins : Dijkstra, Bellman-Ford et A*

Sur une carte routière, chaque route a une **longueur**, un **temps** ou un **prix**. Chercher le meilleur trajet, c'est chercher un **plus court chemin** dans un graphe dont chaque arc porte un coût. Ce chapitre suit la partie « Graphes pondérés et plus courts chemins » du chapitre 3 du cours : le problème, l'algorithme de **Dijkstra**, le cas des **poids négatifs** (Bellman-Ford), l'algorithme **A*** et ses heuristiques, puis la planche 2 : **reconnaître** un algorithme aux cases qu'il explore. Le vocabulaire (arc, chemin, matrice d'adjacence, BFS) est celui du chapitre « Théorie des graphes ».

## 1. Graphes pondérés et problème du plus court chemin

### Graphe pondéré et matrice de coûts

Un **graphe pondéré** orienté (ou non orienté) est un graphe où chaque arc (ou chaque arête) porte une valeur, le **poids**, qui représente le **coût** pour aller d'un nœud à l'autre. On le décrit par une **matrice de coûts** : même principe que la matrice d'adjacence (ligne = origine, colonne = extrémité), mais la case $(i, j)$ contient le **poids** de l'arc $i \to j$. Dans le cours, une case à $0$ veut dire « pas d'arc ».

Le **coût d'un chemin** est la **somme** des poids des arcs empruntés.

**Exemple du cours :** quel est le chemin de moindre coût pour aller de $S_5$ à $S_2$ ?

$$\begin{array}{c|ccccccc} & S_1 & S_2 & S_3 & S_4 & S_5 & S_6 & S_7 \\ \hline S_1 & 0 & 8 & 0 & 0 & 0 & 0 & 0 \\ S_2 & 0 & 0 & 2 & 0 & 0 & 0 & 0 \\ S_3 & 0 & 4 & 0 & 5 & 0 & 0 & 14 \\ S_4 & 0 & 0 & 1 & 0 & 3 & 0 & 0 \\ S_5 & 11 & 0 & 0 & 0 & 0 & 2 & 0 \\ S_6 & 0 & 0 & 0 & 7 & 0 & 0 & 9 \\ S_7 & 0 & 6 & 0 & 0 & 0 & 0 & 0 \end{array}$$

Lecture pas à pas : la ligne $S_5$ contient $11$ en colonne $S_1$ et $2$ en colonne $S_6$, donc deux arcs partent de $S_5$ : $S_5 \to S_1$ (coût 11) et $S_5 \to S_6$ (coût 2). La ligne $S_3$ donne trois arcs : $S_3 \to S_2$ (4), $S_3 \to S_4$ (5), $S_3 \to S_7$ (14). En tout, 12 cases non nulles : **12 arcs**.

![Le graphe pondéré du cours : sept sommets S1 à S7, S5 en bleu (départ) et S2 en rose (arrivée), chaque flèche porte son coût](images/graphe-pondere-s5-s2.webp "Le graphe pondéré du cours, 12 arcs : on cherche le meilleur chemin de S5 à S2")

Le problème, écrit comme un problème d'optimisation :

| Variables | Objectif | Contraintes |
|---|---|---|
| les arcs empruntés (la suite de sommets du chemin) | **minimiser** la somme des poids des arcs empruntés | former un chemin **continu** du départ à l'arrivée, avec des arcs **existants** |

**Exemple résolu : quatre chemins candidats.** On additionne les poids arc par arc.

| Chemin | Calcul | Coût |
|---|---|---|
| $S_5 \to S_6 \to S_4 \to S_3 \to S_7 \to S_2$ | $2 + 7 + 1 + 14 + 6$ | 30 |
| $S_5 \to S_1 \to S_2$ | $11 + 8$ | 19 |
| $S_5 \to S_6 \to S_7 \to S_2$ | $2 + 9 + 6$ | 17 |
| $S_5 \to S_6 \to S_4 \to S_3 \to S_2$ | $2 + 7 + 1 + 4$ | **14** |

Le meilleur des quatre coûte 14. Mais rien ne prouve qu'un chemin **oublié** ne fait pas mieux.

**À retenir :** coût d'un chemin = somme des poids de ses arcs ; dans la matrice de coûts, la ligne est l'origine, la colonne l'extrémité, et 0 = pas d'arc.

### Pourquoi il faut un algorithme

- **Tout énumérer ?** Le nombre de chemins **explose** avec la taille du graphe : impossible dès que le graphe grandit.
- **Prendre à chaque pas l'arc le moins cher (glouton local) ?** Ce n'est pas optimal **en général** : un arc cher peut cacher une suite très bon marché.

**Exemple résolu : le glouton local se trompe.** Arcs $D \to B$ (1), $B \to T$ (10), $D \to C$ (3), $C \to T$ (1). On veut aller de $D$ à $T$.

1. Glouton : depuis $D$, l'arc le moins cher est $D \to B$ (1 contre 3). Depuis $B$, seul $B \to T$ (10). Total : $1 + 10 = 11$.
2. Autre chemin : $D \to C \to T$ coûte $3 + 1 = 4$.
3. Le glouton a choisi le meilleur **premier** pas, pas le meilleur **chemin** : $11 > 4$.

Sur le graphe du cours, le glouton tombe par chance sur l'optimum ($S_5 \to S_6$ (2), puis $S_6 \to S_4$ (7 contre 9), puis $S_4 \to S_3$ (1 contre 3), puis $S_3 \to S_2$ (4) : coût 14), mais rien ne le garantissait.

**À retenir :** ni l'énumération (trop longue) ni le glouton local (pas fiable) : il faut un algorithme qui **prouve** l'optimum.

## 2. L'algorithme de Dijkstra (1959)

**Hypothèse :** tous les poids sont **positifs ou nuls**.

L'idée : on donne à chaque nœud un **score** = coût du meilleur chemin connu depuis le départ. À chaque tour, on **choisit** le nœud non encore fixé de plus petit score, on le **fixe** (son score devient définitif) et on essaie d'améliorer les scores de ses successeurs.

```text
Dijkstra(G, départ, destination) :
  score(v) ← ∞ pour tout nœud v ; score(départ) ← 0
  L ← ensemble de tous les nœuds
  tant que L n'est pas vide :
    Nmin ← nœud de L de score le plus faible
    si score(Nmin) = ∞ : fin, la destination est inaccessible
    si Nmin = destination : fin, on remonte le chemin par les prédécesseurs
    pour chaque fils V de Nmin :
      si score(Nmin) + coût(Nmin → V) < score(V) :
        score(V) ← score(Nmin) + coût(Nmin → V) ; prédécesseur(V) ← Nmin
    retirer Nmin de L          (son score est définitif)
```

- Le test « $\text{score}(N_{min}) = \infty$ » n'est pas un détail : si le plus petit score restant est $\infty$, plus rien n'est atteignable. On répond « **pas de chemin** » au lieu de vider $L$ pour rien.
- **L'invariant** qui fait tout marcher : quand un nœud sort de $L$, son score est le coût **minimal** depuis le départ. Tout détour passerait par un nœud de score au moins aussi grand, et des poids **positifs ou nuls** ne peuvent qu'**augmenter** la facture.
- On s'arrête dès que la **destination** est choisie : des nœuds peuvent avoir reçu un score sans jamais être choisis.

### Déroulement complet sur l'exemple du cours (de $S_5$ à $S_2$)

Chaque ligne est une itération : le nœud choisi est fixé (✔, son score est définitif), puis on met à jour ses successeurs. Entre parenthèses : le **prédécesseur** (le nœud d'où l'on vient).

| Itération | $S_1$ | $S_2$ | $S_3$ | $S_4$ | $S_5$ | $S_6$ | $S_7$ |
|---|---|---|---|---|---|---|---|
| 0 : initialisation | ∞ | ∞ | ∞ | ∞ | 0 | ∞ | ∞ |
| 1 : choix $S_5$ (0) | 11 ($S_5$) | ∞ | ∞ | ∞ | ✔ 0 | 2 ($S_5$) | ∞ |
| 2 : choix $S_6$ (2) | 11 ($S_5$) | ∞ | ∞ | 9 ($S_6$) | ✔ 0 | ✔ 2 | 11 ($S_6$) |
| 3 : choix $S_4$ (9) | 11 ($S_5$) | ∞ | 10 ($S_4$) | ✔ 9 | ✔ 0 | ✔ 2 | 11 ($S_6$) |
| 4 : choix $S_3$ (10) | 11 ($S_5$) | 14 ($S_3$) | ✔ 10 | ✔ 9 | ✔ 0 | ✔ 2 | 11 ($S_6$) |
| 5 : choix $S_1$ (11) | ✔ 11 | 14 ($S_3$) | ✔ 10 | ✔ 9 | ✔ 0 | ✔ 2 | 11 ($S_6$) |
| 6 : choix $S_7$ (11) | ✔ 11 | 14 ($S_3$) | ✔ 10 | ✔ 9 | ✔ 0 | ✔ 2 | ✔ 11 |
| 7 : choix $S_2$ (14) = destination | ✔ 11 | ✔ 14 | ✔ 10 | ✔ 9 | ✔ 0 | ✔ 2 | ✔ 11 |

Le détail des mises à jour :

1. Depuis $S_5$ (0) : $S_1$ : $0 + 11 = 11$ ; $S_6$ : $0 + 2 = 2$.
2. Depuis $S_6$ (2) : $S_4$ : $2 + 7 = 9$ ; $S_7$ : $2 + 9 = 11$.
3. Depuis $S_4$ (9) : $S_3$ : $9 + 1 = 10$ ($S_5$ est déjà fixé, on n'y touche plus).
4. Depuis $S_3$ (10) : $S_2$ : $10 + 4 = 14$ ; $S_7$ : $10 + 14 = 24 > 11$, on ne change rien.
5. Depuis $S_1$ (11) : $S_2$ : $11 + 8 = 19 > 14$, on ne change rien.
6. Depuis $S_7$ (11) : $S_2$ : $11 + 6 = 17 > 14$, on ne change rien.
7. $S_2$ (14) est la destination : **fin**.

Aux itérations 5 et 6, $S_1$ et $S_7$ ont le même score (11) : à **égalité**, l'ordre de choix est libre. Il change l'ordre des lignes, pas le résultat.

**Remontée du chemin** par les prédécesseurs : $S_2 \leftarrow S_3 \leftarrow S_4 \leftarrow S_6 \leftarrow S_5$. Le plus court chemin est $S_5 \to S_6 \to S_4 \to S_3 \to S_2$, de coût $2 + 7 + 1 + 4 = \mathbf{14}$.

> [!tip] La leçon de l'itération 5
> Atteindre $S_1$ coûte déjà 11 ; finir par l'arc direct $S_1 \to S_2$ (8), pourtant tentant, ne donne qu'un chemin de coût 19. C'est le coût **accumulé** qui compte, pas le dernier arc : c'est exactement ce que le score mémorise.

### Mots à bien distinguer (planche 3)

- Un nœud est **atteint** quand il reçoit un score fini ; il est **exploré** quand l'algorithme le **choisit** (son score est alors définitif).
- Quand un score baisse, on dit qu'il est **amélioré** : à la main, on **barre** l'ancien sans l'effacer.
- Le **chemin trouvé** se lit en remontant les prédécesseurs depuis la destination.

**Exemple résolu : score amélioré.** Arcs $D \to X$ (1), $D \to Y$ (6), $X \to Y$ (2), $Y \to T$ (1), départ $D$, destination $T$.

1. Choix $D$ (0) : $X$ reçoit $0 + 1 = 1$, $Y$ reçoit $0 + 6 = 6$.
2. Choix $X$ (1) : $Y$ : $1 + 2 = 3 < 6$, le score de $Y$ est **amélioré** : on barre 6, on écrit 3 (prédécesseur $X$).
3. Choix $Y$ (3) : $T$ reçoit $3 + 1 = 4$.
4. Choix $T$ (4) : destination, fin. Chemin $D \to X \to Y \to T$, coût 4 ; nœuds explorés : $D, X, Y, T$.

**À retenir :** à chaque tour, choisir le plus petit score non fixé, le fixer, mettre à jour ses successeurs (score + coût de l'arc, garder le minimum et le prédécesseur) ; s'arrêter quand la destination est choisie, puis remonter les prédécesseurs.

## 3. Poids négatifs : quand Dijkstra se trompe

> [!warning] Dijkstra exige des poids positifs ou nuls
> Avec un arc **négatif**, l'invariant « un score fixé est définitif » peut être faux. Et si le graphe contient un **circuit de poids total négatif**, le problème n'a **plus de solution** : chaque tour de circuit en plus fait baisser le coût.

**Exemple résolu : le contre-exemple du cours.** Arcs $S \to A$ (2), $S \to B$ (4), $B \to A$ ($-3$), $A \to T$ (1).

![Quatre nœuds S, A, B, T : S vers A coûte 2, S vers B coûte 4, B vers A coûte moins 3, A vers T coûte 1](images/contre-exemple-arc-negatif.webp "Contre-exemple : l'arc négatif B → A casse l'invariant de Dijkstra")

1. Choix $S$ (0) : $A$ reçoit 2, $B$ reçoit 4.
2. Choix $A$ (2, le plus petit) : $A$ est **fixé** à 2 ; $T$ reçoit $2 + 1 = 3$.
3. Choix $T$ (3) : c'est la destination, Dijkstra répond **3**.
4. Or $S \to B \to A \to T$ coûte $4 - 3 + 1 = \mathbf{2}$. Le score « définitif » de $A$ (2) était faux : le vrai minimum est $4 - 3 = 1$, découvert trop tard.

### L'algorithme de Bellman-Ford (Ford 1956, Bellman 1958)

Sans circuit négatif mais avec des arcs négatifs, on utilise **Bellman-Ford**. Là où Dijkstra fixe un sommet à la fois et n'y revient jamais, Bellman-Ford ne choisit rien : il **relâche** tous les arcs, encore et encore. **Relâcher** l'arc $u \to v$, c'est le seul geste de l'algorithme : si passer par $u$ améliore $v$, on met à jour $v$.

```text
Bellman-Ford(G, départ) :
  score(v) ← ∞ pour tout v ; score(départ) ← 0
  répéter |X| − 1 fois :
    pour chaque arc (u → v) de G :
      si score(u) + coût(u → v) < score(v) :            (relâchement)
        score(v) ← score(u) + coût(u → v) ; prédécesseur(v) ← u
  détection : pour chaque arc (u → v) :
    si score(u) + coût(u → v) < score(v) :
      signaler « circuit de poids négatif », pas de solution
```

- **Pourquoi $\lvert X \rvert - 1$ tours ?** Un plus court chemin élémentaire a au plus $\lvert X \rvert - 1$ arcs, et le tour numéro $k$ rend juste tout chemin de $k$ arcs.
- **Coût :** $O(\lvert X \rvert \cdot \lvert U \rvert)$ ($\lvert X \rvert - 1$ tours, chacun regarde les $\lvert U \rvert$ arcs) : bien plus cher que Dijkstra, mais il accepte les poids négatifs et **détecte** les circuits négatifs. On paie la généralité.
- **Détection :** après les $\lvert X \rvert - 1$ tours, un tour de plus ne doit **plus rien** améliorer ; si un score baisse encore, il y a un circuit négatif.

**Exemple résolu : Bellman-Ford sur le contre-exemple.** $\lvert X \rvert = 4$, donc 3 tours ; arcs relâchés dans l'ordre $S \to A$, $S \to B$, $B \to A$, $A \to T$.

| Tour | $S \to A$ | $S \to B$ | $B \to A$ | $A \to T$ | Scores après le tour |
|---|---|---|---|---|---|
| 1 | $A = 0 + 2 = 2$ | $B = 0 + 4 = 4$ | $4 - 3 = 1 < 2$ : $A = 1$ | $T = 1 + 1 = 2$ | $S = 0, A = 1, B = 4, T = 2$ |
| 2 | $2 > 1$ : rien | $4 = 4$ : rien | $1 = 1$ : rien | $2 = 2$ : rien | inchangés |
| 3 | rien | rien | rien | rien | inchangés |

Détection : aucun arc n'améliore plus rien, donc pas de circuit négatif. Résultat : $T = 2$, par $S \to B \to A \to T$. Bellman-Ford trouve le bon coût là où Dijkstra répondait 3.

**Exemple résolu : un circuit négatif détecté.** Arcs $S \to A$ (1), $A \to B$ (1), $B \to A$ ($-3$). Le circuit $A \to B \to A$ pèse $1 - 3 = -2$. $\lvert X \rvert = 3$, donc 2 tours.

1. Tour 1 : $A = 1$ ; $B = 1 + 1 = 2$ ; $B \to A$ : $2 - 3 = -1 < 1$, donc $A = -1$.
2. Tour 2 : $S \to A$ : $1 > -1$, rien ; $A \to B$ : $-1 + 1 = 0 < 2$, donc $B = 0$ ; $B \to A$ : $0 - 3 = -3 < -1$, donc $A = -3$.
3. Détection : $A \to B$ : $-3 + 1 = -2 < 0$ : un score baisse encore, on signale un **circuit négatif**. Normal : chaque tour de $A \to B \to A$ retire 2, il n'y a pas de minimum.

**À retenir :** arcs négatifs → Bellman-Ford ($\lvert X \rvert - 1$ tours de relâchement de tous les arcs, $O(\lvert X \rvert \cdot \lvert U \rvert)$, un tour de plus pour détecter un circuit négatif) ; circuit négatif → pas de plus court chemin.

## 4. L'algorithme A* (Hart, Nilsson et Raphael, 1968)

Dijkstra explore **dans toutes les directions**, sans rien savoir de la position de l'arrivée : il est **trop long** dans beaucoup de cas concrets (pour aller de Paris à Lyon, il explore aussi vers Lille). **A\* = Dijkstra + heuristique.**

- Une **heuristique** $h$ est une **estimation** du coût restant jusqu'à la destination, tirée de ce qu'on sait du graphe. Deux exemples du cours, pour aller d'une case $(x, y)$ à l'arrivée $(x_A, y_A)$ :
  - **distance de Manhattan** (déplacements horizontaux et verticaux seulement) : $h = \lvert x - x_A \rvert + \lvert y - y_A \rvert$ ;
  - **distance à vol d'oiseau** (euclidienne) : $h = \sqrt{(x - x_A)^2 + (y - y_A)^2}$.
- A* reprend **la même boucle** que Dijkstra, mais choisit dans $L$ le nœud où
$$f(n) = \text{score}(n) + h(n)$$
est le plus faible. Le score est le **coût réel** déjà payé depuis le départ (noté $g$, ou R dans la planche 3) ; $h$ est le **coût estimé** jusqu'à l'arrivée (E dans la planche 3) ; $f$ est le **coût total**.
- Avec $h = 0$ partout, A* **redevient Dijkstra** (il trie sur le score seul).

### Une grille est un graphe

Une grille $4 \times 4$ est un graphe à **16 sommets** (les cases), avec une arête entre deux cases voisines, donc une matrice d'adjacence $16 \times 16$. Rien de nouveau : seulement un dessin plus lisible. Départ D en bas à gauche (ligne 3, colonne 0), arrivée A en ligne 1, colonne 2 ; chaque pas coûte 1.

![Grille 4 × 4 : chaque case porte son score de Dijkstra depuis D ; les deux coins orange (en haut à gauche et en bas à droite) ont le score 3](images/grille-dijkstra.webp "Dijkstra depuis D : la tache d'huile atteint A (score 4) mais fixe aussi les coins orange, qui éloignent de A")

![Grille 4 × 4 : chaque case porte sa distance de Manhattan jusqu'à A ; le rectangle entre D et A est teinté en bleu](images/grille-a-etoile.webp "L'heuristique h = distance de Manhattan jusqu'à A ; A* n'explore que le rectangle teinté entre D et A")

**Exemple résolu : f de quelques cases.** On note une case (ligne, colonne) ; D = (3, 0), A = (1, 2).

| Case | $g$ (pas depuis D) | $h = \lvert l - 1 \rvert + \lvert c - 2 \rvert$ | $f = g + h$ |
|---|---|---|---|
| D = (3, 0) | 0 | $2 + 2 = 4$ | 4 |
| (2, 1) | $1 + 1 = 2$ | $1 + 1 = 2$ | 4 |
| (3, 2) | 2 | $2 + 0 = 2$ | 4 |
| (1, 0) | 2 | $0 + 2 = 2$ | 4 |
| (2, 3) | $1 + 3 = 4$ | $1 + 1 = 2$ | 6 |

1. Dans le rectangle D ↔ A, chaque pas **rapproche** de A : $g$ gagne 1 et $h$ perd 1, donc $f$ reste à **4** (le coût optimal).
2. Une case hors du rectangle demande un détour : $f \ge 6$ (s'écarter d'un pas coûte deux pas, un pour s'écarter, un pour revenir).
3. A* sort toujours le plus petit $f$ : il atteint A avec $f = 4$ avant de toucher une case de $f = 6$. Dijkstra, lui, trie sur $g$ seul : il fixe les coins à $g = 3$ avant A ($g = 4$).

L'heuristique ne change pas le **résultat** (le chemin et son coût), elle change l'**ordre d'exploration**.

**À retenir :** A* choisit le plus petit $f = g + h$ ; $h = 0$ donne Dijkstra ; sur une grille sans diagonales, $h$ = Manhattan.

### Heuristique admissible, heuristique cohérente

- $h$ est **admissible** si elle ne **surestime jamais** le coût restant : $h(u) \le$ coût réel de $u$ jusqu'à l'objectif.
- $h$ est **cohérente** (ou **monotone**) si, pour tout arc $u \to v$ :
$$h(u) \le \text{coût}(u \to v) + h(v)$$
(une inégalité triangulaire : l'estimation ne baisse jamais plus vite que le coût payé).
- Toute heuristique cohérente avec $h(\text{objectif}) = 0$ est **admissible** ; la **réciproque est fausse**.
- La distance à vol d'oiseau, et la distance de Manhattan sur une grille **sans diagonales**, sont cohérentes. Une distance « en spirale » n'est même pas admissible.

L'admissibilité et la cohérence sont des propriétés de l'**heuristique**, pas de l'algorithme. Et pour la version écrite ici (un nœud sorti de $L$ n'y revient **jamais**), l'admissibilité **ne suffit pas**.

**Exemple résolu : admissible mais pas cohérente.** Arcs $S \to A$ (1), $A \to B$ (1), $B \to G$ (4), $S \to B$ (3) ; $h(A) = 4$, $h(B) = 1$, $h(G) = 0$ (et $h(S)$ sans importance, $S$ est choisi en premier).

1. **Admissible ?** Coût réel jusqu'à $G$ : depuis $A$, $1 + 4 = 5 \ge 4$ ; depuis $B$, $4 \ge 1$. Jamais surestimé : oui.
2. **Cohérente ?** Arc $A \to B$ : $h(A) = 4$ et $\text{coût}(A \to B) + h(B) = 1 + 1 = 2$. Or $4 > 2$ : **non**.
3. Déroulé : depuis $S$, $A$ reçoit $g = 1$ ($f = 1 + 4 = 5$) et $B$ reçoit $g = 3$ ($f = 3 + 1 = 4$). A* sort $B$ ($f = 4$) et le **fixe** à 3 ; $G$ reçoit $3 + 4 = 7$ ($f = 7$).
4. A* sort $A$ ($f = 5$) et découvre que $B$ ne coûte que $1 + 1 = 2$ par $A$… mais $B$ est déjà fermé, il n'est pas rouvert.
5. A* sort $G$ avec **7**, alors que $S \to A \to B \to G$ coûte $1 + 1 + 4 = \mathbf{6}$.

Deux parades, il faut en choisir une : exiger une heuristique **cohérente** (c'est le cas de toutes celles utilisées en pratique), ou **rouvrir** un nœud fermé dont le score baisse.

> [!info] Pourquoi la cohérence suffit
> Avec $h$ cohérente, $f = g + h$ ne **diminue jamais** le long d'un chemin : quand un nœud sort de $L$, son score est déjà minimal, exactement comme chez Dijkstra. Et comme $h$ ne surestime jamais, $g(n) + h(n)$ **minore** le coût de toute solution qui passe par $n$ : quand l'objectif est choisi, aucune piste encore dans $L$ ne peut cacher un meilleur chemin.

**À retenir :** admissible = ne surestime jamais ; cohérente = $h(u) \le \text{coût}(u \to v) + h(v)$ ; cohérente ⇒ admissible (pas l'inverse) ; sans réouverture, A* n'est sûr d'être optimal qu'avec une heuristique cohérente.

## 5. Reconnaître un algorithme à son exploration (planche 2)

Sur une grille, on dessine les cases **explorées** (choisies dans la liste, coût définitif) et le chemin trouvé. On peut alors dire quel algorithme a pu produire le dessin. On note $C$ le coût du plus court chemin.

- **Dijkstra** choisit toujours le plus petit **coût réel** : avant de choisir l'arrivée (coût $C$), il a exploré **toutes** les cases de coût réel **inférieur à $C$**, et aucune au-delà. Sans diagonales, cela dessine un **losange** (une tache d'huile) autour de D.
- **A\*** choisit le plus petit **coût total** $f$ : il explore toutes les cases de $f$ **inférieur à $C$**, et aucune de $f$ supérieur à $C$. Il reste près du trajet.
- Dans les deux cas, les cases de coût **exactement $C$** sont explorées ou non selon l'ordre choisi entre égalités (cet ordre est libre).
- Une **recherche gloutonne** (meilleur d'abord) choisit la case de plus petite **estimation** $h$, sans tenir compte du coût déjà payé : elle va droit vers A, contourne un mur au plus juste, explore peu de cases… mais **rien ne garantit** que son chemin soit le plus court.
- Un **parcours en profondeur** (DFS) avance tant qu'il peut sans regarder les coûts : il trouve **un** chemin, souvent tordu, pas le plus court.
- **Avec diagonales**, un pas en diagonale coûte $\sqrt{2} \approx 1{,}41$, et l'heuristique d'A* est la distance **à vol d'oiseau** ; l'exploration de Dijkstra dessine alors un **octogone**.

![Grille avec D au centre et A sept cases plus haut : presque un losange entier de cases orange autour de D, le chemin bleu monte tout droit](images/exploration-dijkstra.webp "Exploration 1 de la planche 2 : toutes les cases de coût réel inférieur à 7, en losange autour de D : c'est Dijkstra")

![Même grille : seules les cases de la colonne entre D et A sont orange, le chemin bleu monte tout droit](images/exploration-a-etoile.webp "Exploration 2 : seule la colonne de coût total 7 est explorée : c'est A*")

![Grille avec un mur vertical sombre entre D (à gauche) et A (à droite) : les cases explorées s'élargissent contre le mur puis longent le bas jusqu'à A](images/exploration-gloutonne.webp "Exploration 5 : droit vers A, élargie juste assez pour contourner le mur : une recherche gloutonne, ni Dijkstra ni A*")

**Exemple résolu : pourquoi l'exploration 1 est celle de Dijkstra.** D au centre d'une grande grille, A sept cases plus haut, sans obstacle.

1. Le chemin monte tout droit : $C = 7$ (on ne peut pas faire moins que la distance de Manhattan).
2. Cases de coût réel inférieur à 7 : à distance 0, 1 case ; à distance $d \ge 1$, $4d$ cases. Total : $1 + 4 \times (1 + 2 + 3 + 4 + 5 + 6) = 1 + 4 \times 21 = 85$. Le dessin les contient toutes : Dijkstra a pu le produire.
3. Pour A*, $f = 7$ sur la colonne D ↔ A et $f \ge 9$ partout ailleurs : A* n'aurait exploré que la colonne. Le dessin explore bien plus : ce n'est **pas** A*.

> [!tip] La méthode en trois questions
> 1. Le chemin tracé coûte-t-il $C$ ? Sinon : **ni l'un ni l'autre** (les deux trouvent toujours un plus court chemin, A* avec une heuristique cohérente).
> 2. Les cases explorées sont-elles toutes celles de **coût réel** $< C$ (et aucune $> C$) ? Alors **Dijkstra** a pu le produire.
> 3. Même question avec le **coût total** $g + h$ : alors **A\*** a pu le produire.
>
> Deux « oui » : les deux (par exemple dans un couloir où l'on ne peut qu'avancer). Deux « non » : ni l'un ni l'autre.

**À retenir :** Dijkstra = tache d'huile (tout coût réel $< C$) ; A* = autour du trajet (tout $f < C$) ; glouton = droit vers le but sans garantie ; DFS = chemin tordu.

## 6. Ce qui fait marcher Dijkstra et A* : la sous-structure optimale

Dijkstra comme A* utilisent le fait qu'un plus court chemin est fait de **morceaux** eux-mêmes plus courts : si $S_5 \to S_6 \to S_4 \to S_3 \to S_2$ est optimal, alors $S_5 \to S_6 \to S_4$ est aussi le meilleur chemin de $S_5$ à $S_4$ (sinon on remplacerait ce morceau par un meilleur, et le chemin entier serait moins cher). Cette propriété s'appelle la **sous-structure optimale** : la solution optimale du problème global est composée de solutions optimales à des sous-problèmes. Elle est essentielle pour les algorithmes de **programmation dynamique**.

**Exemple résolu :** dans le déroulé de la section 2, le score définitif de $S_4$ (9) est réutilisé tel quel pour calculer celui de $S_3$ ($9 + 1 = 10$), puis celui de $S_2$ ($10 + 4 = 14$) : chaque score définitif est la solution d'un sous-problème (« meilleur chemin de $S_5$ à ce nœud »), et on construit la suite par-dessus.

**À retenir :** un morceau d'un plus court chemin est un plus court chemin : c'est la sous-structure optimale, base de la programmation dynamique.

## À retenir

- Graphe pondéré : un coût par arc ; matrice de coûts (ligne = origine) ; coût d'un chemin = somme des poids. Énumérer explose, le glouton local n'est pas fiable.
- **Dijkstra** (poids $\ge 0$) : choisir le plus petit score non fixé, le fixer, mettre à jour les successeurs (score + coût, garder le minimum et le prédécesseur), arrêt quand la destination est choisie ($\infty$ = inaccessible), remontée des prédécesseurs.
- Arc négatif : Dijkstra peut se tromper ; circuit négatif : pas de solution. **Bellman-Ford** : $\lvert X \rvert - 1$ tours de relâchement, $O(\lvert X \rvert \cdot \lvert U \rvert)$, un tour de plus détecte un circuit négatif.
- **A\*** = Dijkstra + heuristique : choisir le plus petit $f = g + h$ ; Manhattan (grille sans diagonales), vol d'oiseau ; $h = 0$ donne Dijkstra.
- Admissible : $h$ ne surestime jamais. Cohérente : $h(u) \le \text{coût}(u \to v) + h(v)$ ; cohérente ⇒ admissible ; sans réouverture, il faut la cohérence.
- Reconnaître : Dijkstra explore tout coût réel $< C$, A* tout $f < C$ ; chemin plus long que $C$ = ni l'un ni l'autre (glouton, DFS).
- Sous-structure optimale : un morceau d'un plus court chemin est un plus court chemin (programmation dynamique).
