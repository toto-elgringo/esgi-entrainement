# Théorie des graphes : vocabulaire, Euler, parcours et coloration

Un **graphe**, c'est des **objets** (les sommets) et des **relations** entre ces objets (les arcs ou les arêtes). Plan de métro, réseau routier, réseau social, web, circuit électronique, tournoi, arbre généalogique : derrière ces habits très différents, c'est toujours le même objet mathématique. La théorie des graphes donne le **vocabulaire** pour les décrire et les **algorithmes** pour les exploiter. Ce chapitre couvre le vocabulaire, les représentations en machine, le théorème d'Euler, les parcours (BFS et DFS) et la coloration. Les plus courts chemins (Dijkstra, A*) sont au chapitre suivant.

## 1. Pourquoi les graphes ? Modéliser, c'est déjà résoudre

Première vertu d'un graphe : il fait **voir** le problème. Souvent, le dessin suffit à répondre.

**Exemple résolu 1 : le voyage intersidéral.** En 3002, des navires relient les planètes deux à deux : Pluton–Vénus, Uranus–Neptune, Terre–Mercure, Jupiter–Mars, Mercure–Vénus, Saturne–Neptune, Terre–Pluton, Saturne–Jupiter, Uranus–Mars, Pluton–Mercure. Peut-on aller de la Terre à Mars ?

1. On modélise : une planète = un **sommet**, une liaison = une **arête** (un trait entre deux sommets).
2. On part de la Terre et on note tout ce qu'on peut atteindre : Terre → Mercure et Pluton ; depuis Mercure → Vénus et Pluton ; depuis Pluton → Vénus. Plus rien de nouveau : {Terre, Mercure, Pluton, Vénus}.
3. Mars n'est pas dans cette liste. Mars est relié à Jupiter et Uranus, eux-mêmes à Saturne et Neptune : {Mars, Jupiter, Saturne, Uranus, Neptune}.
4. Aucune liaison ne relie les deux groupes : le voyage est **impossible**.

![Deux groupes de planètes sans aucun trait entre eux : Terre, Mercure, Pluton, Vénus à gauche ; Mars, Jupiter, Saturne, Uranus, Neptune à droite](images/voyage-intersideral.webp "Le graphe des liaisons : deux morceaux séparés, la Terre et Mars ne sont pas dans le même")

Ces deux « morceaux » s'appellent des **composantes connexes** (section 3).

**Exemple résolu 2 : la chèvre, le loup, le chou et le passeur.** Le passeur ne peut emporter qu'un passager à la fois ; il ne peut laisser seuls ni le loup avec la chèvre, ni la chèvre avec le chou. Comment tout faire traverser ?

1. Ici, un sommet n'est pas un lieu mais un **état** : qui est encore sur la rive de départ ? On écrit p (passeur), c (chèvre), l (loup), x (chou). État initial : « pclx » (tout le monde au départ), état final : « ∅ » (personne).
2. On ne garde que les états **sûrs** (personne ne se fait manger), et on relie deux états si **une traversée** fait passer de l'un à l'autre.
3. Résoudre l'énigme = trouver une **chaîne** (une suite d'arêtes) de « pclx » à « ∅ ».

![Les états sûrs reliés par les traversées : pclx, lx, plx, puis deux branches (x, pcx) et (l, pcl), qui se rejoignent en c, pc, puis l'état vide](images/chevre-loup-chou-etats.webp "Le graphe des configurations sûres : lettres présentes sur la rive de départ")

Sur le dessin, on lit une solution en **sept traversées** : chèvre → retour seul → loup → on ramène la chèvre → chou → retour seul → chèvre.

> [!info] Un dessin n'est pas le graphe
> Deux dessins très différents peuvent représenter le **même** graphe. On dit que deux graphes sont **isomorphes** si on peut **renommer** les sommets de l'un pour obtenir exactement l'autre. Seule compte la **structure** (qui est relié à qui), pas la forme du dessin. Exemple du cours : deux dessins avec les arêtes {1, 4}, {1, 5}, {2, 4}, {2, 5}, {3, 4}, {3, 5} ; dans les deux, 4 et 5 sont chacun reliés à 1, 2 et 3 : c'est le même graphe.

**À retenir :** pour modéliser, demande-toi « qu'est-ce qu'un sommet ? » (un lieu, une personne, un état…) et « quand deux sommets sont-ils reliés ? ». La question posée devient souvent « existe-t-il un chemin ? ».

## 2. Graphes orientés : définitions et vocabulaire

Un **graphe orienté** est un couple $G = (X, U)$ :

- $X$ est l'ensemble des **sommets** (ou **nœuds**) ;
- $U$ est l'ensemble des **arcs** : chaque arc est un **couple ordonné** $(u, v)$, une flèche qu'on parcourt **de $u$ vers $v$** seulement.

**Exemple :** $X = \{1, 2, 3, 4, 5\}$ et $U = \{(1,2), (2,3), (3,4), (4,5), (5,1)\}$ : cinq sommets en anneau, chaque flèche pointe vers le suivant.

### Chemins, circuits, boucles

- Un **chemin** est une liste de sommets telle qu'il existe un arc de chaque sommet vers le suivant. Ici, $\{1, 2, 3\}$ ou $\{4, 5, 1\}$ sont des chemins.
- Un **circuit** est un chemin qui revient à son sommet de départ : $\{1, 2, 3, 4, 5, 1\}$ (lu à partir de 4, $\{4, 5, 1, 2, 3, 4\}$ est le **même** circuit).
- Une **boucle** est un circuit de longueur 1 : un arc d'un sommet vers lui-même, comme $(3, 3)$.

**Exemple résolu :** dans l'anneau ci-dessus, $\{2, 1\}$ est-il un chemin ?

1. Un chemin demande un arc du 1ᵉʳ sommet vers le 2ᵉ : il faudrait l'arc $(2, 1)$.
2. On cherche $(2,1)$ dans $U$ : il n'y est pas (seul $(1, 2)$ existe, dans l'autre sens).
3. Donc $\{2, 1\}$ n'est **pas** un chemin. En orienté, le sens compte.

### Chemins remarquables

| Mot | Ce qu'il interdit ou impose |
|---|---|
| chemin **élémentaire** | ne passe **pas deux fois par le même sommet** |
| chemin **simple** | ne passe **pas deux fois par le même arc** |
| chemin **hamiltonien** | passe **une fois par chaque sommet** du graphe ; refermé : **circuit hamiltonien** |
| chemin **eulérien** | passe **une fois par chaque arc** du graphe ; refermé : **circuit eulérien** |

> [!tip] Moyen mnémotechnique
> **H**amilton compte les sommets (visiter chaque ville une fois) ; **E**uler compte les arcs (emprunter chaque route une fois). Leurs destins sont opposés : savoir s'il existe un circuit **eulérien** se décide très vite (section 5) ; pour un circuit **hamiltonien**, c'est NP-difficile.

**Exemple résolu :** dans l'anneau $1 \to 2 \to 3 \to 4 \to 5 \to 1$, combien de chemins hamiltoniens ?

1. Un chemin hamiltonien passe une fois par chacun des 5 sommets, donc il utilise 4 arcs.
2. Dans un anneau, on n'a pas le choix : depuis un sommet, il n'y a qu'un arc sortant. Le chemin est donc fixé dès qu'on choisit le départ : partant de 1, c'est $1 \to 2 \to 3 \to 4 \to 5$.
3. Il y a 5 départs possibles, donc **5 chemins hamiltoniens** (on compte un chemin comme une suite de sommets : partir de 2 donne un autre chemin, $2 \to 3 \to 4 \to 5 \to 1$).
4. Un chemin eulérien utilise les 5 arcs : c'est le circuit complet, lui aussi une fois par départ : **5 chemins eulériens**.

**À retenir :** élémentaire = pas deux fois le même **sommet** ; simple = pas deux fois le même **arc** ; hamiltonien = tous les **sommets** une fois ; eulérien = tous les **arcs** une fois.

### Ordre, degrés, forte connexité

- L'**ordre** d'un graphe est son **nombre de sommets**.
- Le **demi-degré extérieur** (sortant) $\delta^+(v)$ compte les arcs qui **partent** de $v$ ; le **demi-degré intérieur** (entrant) $\delta^-(v)$ compte les arcs qui **arrivent** en $v$.
- Le **degré** $\delta(v) = \delta^-(v) + \delta^+(v)$ compte tous les arcs qui touchent $v$. Une **boucle** sur $v$ compte 1 dans $\delta^+(v)$ **et** 1 dans $\delta^-(v)$, donc **2** dans le degré.
- Un graphe orienté est **fortement connexe** s'il existe un chemin de $u$ vers $v$ **et** un chemin de $v$ vers $u$, pour **tout** couple de sommets.

**Exemple résolu :** $X = \{1, 2, 3, 4\}$, $U = \{(1,2), (2,3), (3,1), (3,4), (4,4)\}$.

| Sommet | arcs qui partent | $\delta^+$ | arcs qui arrivent | $\delta^-$ | $\delta$ |
|---|---|---|---|---|---|
| 1 | (1,2) | 1 | (3,1) | 1 | 2 |
| 2 | (2,3) | 1 | (1,2) | 1 | 2 |
| 3 | (3,1), (3,4) | 2 | (2,3) | 1 | 3 |
| 4 | (4,4) | 1 | (3,4), (4,4) | 2 | 3 |

Vérification : la somme des $\delta^+$ vaut $1 + 1 + 2 + 1 = 5$, celle des $\delta^-$ aussi : chacune compte chaque arc une fois, et il y a 5 arcs.

Fortement connexe ? Depuis 4, le seul arc sortant est la boucle $(4, 4)$ : on ne peut aller nulle part ailleurs. Il n'y a donc aucun chemin de 4 vers 1 : **pas fortement connexe**.

**À retenir :** $\delta^+$ = flèches qui partent, $\delta^-$ = flèches qui arrivent ; la somme de tous les $\delta^+$ = la somme de tous les $\delta^-$ = nombre d'arcs. Fortement connexe = aller **et** revenir entre tout couple.

### Graphe complet orienté

Un graphe orienté est **complet** si chaque sommet a un arc vers **tout autre** sommet. Avec $N$ sommets : $N$ choix d'origine $\times$ $(N - 1)$ choix d'extrémité $= N(N-1)$ arcs. Si on ajoute aussi une boucle sur chaque sommet (convention de la matrice d'adjacence), on a $N \times N = N^2$ arcs.

**Exemple résolu :** 4 sommets. Sans boucle : $4 \times 3 = 12$ arcs. Avec les boucles : $4^2 = 16$ arcs (les 12 plus 4 boucles).

## 3. Graphes non orientés

Un **graphe non orienté** est un couple $G = (X, U)$ où $U$ est l'ensemble des **arêtes** : des **paires** $\{u, v\}$, **sans direction**. Une arête se parcourt dans les deux sens. Tout le vocabulaire se transpose en oubliant le sens :

| Graphe orienté | Graphe non orienté |
|---|---|
| arc $(u, v)$ | arête $\{u, v\}$ |
| chemin / circuit | **chaîne** / **cycle** |
| demi-degrés $\delta^-(v)$, $\delta^+(v)$ | degré $\delta(v)$ |
| fortement connexe | **connexe** |
| complet : $N(N-1)$ arcs ($N^2$ avec boucles) | complet : $\dfrac{N(N-1)}{2}$ arêtes |

- Une **chaîne** est une suite de sommets reliés par des arêtes consécutives ; un **cycle** est une chaîne fermée.
- Chaîne **élémentaire** (pas deux fois le même sommet), **simple** (pas deux fois la même arête), **hamiltonienne** (tous les sommets une fois ; refermée : cycle hamiltonien), **eulérienne** (toutes les arêtes une fois ; refermée : cycle eulérien).
- Le **degré** $\delta(v)$ est le nombre d'arêtes qui touchent $v$.
- Le graphe est **connexe** s'il existe une chaîne entre **tout** couple de sommets. Sinon, il se coupe en **composantes connexes** : les morceaux d'un seul tenant (le voyage intersidéral en a deux).
- Le graphe est **complet** si chaque sommet est relié à tous les autres.

**Exemple résolu : nombre d'arêtes d'un graphe complet à 5 sommets.**

1. Une arête = une **paire** de sommets. On choisit le premier bout : 5 choix ; le second : 4 choix. Cela fait $5 \times 4 = 20$.
2. Mais $\{u, v\}$ et $\{v, u\}$ sont la **même** arête : chaque arête a été comptée deux fois. On divise par 2 : $\dfrac{20}{2} = 10$.
3. Formule : $\dfrac{N(N-1)}{2} = \dfrac{5 \times 4}{2} = 10$. Chaque sommet a pour degré $N - 1 = 4$.

> [!warning] Pourquoi $N^2$ d'un côté et $\dfrac{N(N-1)}{2}$ de l'autre ?
> En orienté avec boucles, chaque sommet a un arc vers chacun des $N$ sommets, lui compris : $N \times N$. En non orienté, il n'y a pas de boucle (on enlève $N$) et $\{u,v\} = \{v,u\}$ (on divise par 2).

**Exemple résolu : composantes connexes.** Sommets 1 à 7, arêtes {1, 2}, {2, 3}, {4, 5}, {6, 7}, {7, 4}.

1. On part de 1 : on atteint 2, puis 3. Rien d'autre : première composante {1, 2, 3}.
2. On prend un sommet pas encore vu, 4 : on atteint 5 et 7, puis depuis 7 on atteint 6 : deuxième composante {4, 5, 6, 7}.
3. Tous les sommets sont vus : **2 composantes connexes**, donc le graphe n'est pas connexe.

**À retenir :** non orienté = chaîne, cycle, degré, connexe ; complet à $N$ sommets = $\dfrac{N(N-1)}{2}$ arêtes ; pour compter les composantes, on part d'un sommet, on marque tout ce qu'on atteint, et on recommence depuis un sommet non marqué.

## 4. Représenter un graphe en machine

L'ordre, le nombre d'arêtes et le degré de chaque sommet suffisent-ils à décrire un graphe ? **Non.** La suite de degrés (1, 2, 2, 2, 3) est réalisée par deux graphes différents :

![Un triangle a, b, c prolongé par la chaîne c, d, e ; sous chaque sommet son degré : a 2, b 2, c 3, d 2, e 1](images/degres-triangle-et-chaine.webp "Triangle a, b, c plus la chaîne c–d–e")

![Un carré a, b, c, d avec une arête pendante a–e ; degrés : e 1, a 3, b 2, c 2, d 2](images/degres-carre-et-arete-pendante.webp "Carré a, b, c, d plus l'arête pendante a–e")

Les deux ont les mêmes degrés, mais le premier contient un triangle et pas le second : ils ne sont pas isomorphes. Il faut donc une description **exacte** des liens.

### La matrice d'adjacence

Pour un graphe d'ordre $N$, la **matrice d'adjacence** $A$ est un tableau $N \times N$ : $A[i, j] = 1$ s'il existe un arc **de $i$ vers $j$**, et $0$ sinon. **La ligne donne l'origine, la colonne l'extrémité.** Pour un graphe non orienté, une arête $\{i, j\}$ met un 1 en $A[i,j]$ **et** en $A[j,i]$ : la matrice est **symétrique**.

**Exemple résolu (orienté) :** arcs $1 \to 3$, $2 \to 1$, $3 \to 2$, $4 \to 3$.

$$A = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}$$

1. Ligne 1 (origine 1) : un seul arc part de 1, vers 3 : un 1 en colonne 3.
2. Ligne 2 : l'arc $2 \to 1$ donne un 1 en colonne 1. Ligne 3 : $3 \to 2$, colonne 2. Ligne 4 : $4 \to 3$, colonne 3.

Ce qu'on lit dans la matrice d'un graphe **orienté** :

- somme d'une **ligne** = degré **sortant** $\delta^+$ du sommet ;
- somme d'une **colonne** = degré **entrant** $\delta^-$ (ici, colonne 3 : deux 1, donc $\delta^-(3) = 2$) ;
- **trace** (somme de la diagonale $A[1,1] + A[2,2] + \dots$) = nombre de **boucles** (ici 0) ;
- somme de **toute** la matrice = nombre d'**arcs** (ici 4).

**Exemple résolu (non orienté) :** arêtes {1, 2}, {1, 3}, {2, 3}, {3, 4}.

$$A = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$$

La matrice est symétrique ; la somme d'une ligne (ou d'une colonne) donne le **degré** : $\delta(3) = 1 + 1 + 0 + 1 = 3$. La somme de toute la matrice vaut $2 + 2 + 3 + 1 = 8$, le **double** du nombre d'arêtes (4), car chaque arête est écrite deux fois.

**À retenir :** ligne = origine, colonne = extrémité. Lignes → $\delta^+$, colonnes → $\delta^-$, trace → boucles ; en non orienté, matrice symétrique et somme totale = 2 × arêtes.

### Listes d'adjacence et matrice d'incidence

La **liste d'adjacence** associe à chaque sommet la liste de ses voisins (en orienté : de ses successeurs). Pour le graphe orienté ci-dessus : 1 → [3], 2 → [1], 3 → [2], 4 → [3]. La **matrice d'incidence** a une ligne par sommet et une colonne par arête, avec un 1 (ou ±1 en orienté) quand le sommet touche l'arête.

| Critère | Matrice d'adjacence | Listes d'adjacence |
|---|---|---|
| Mémoire | $N^2$ cases, quel que soit le nombre d'arêtes | $N + \lvert U \rvert$ cellules en orienté ; $N + 2\lvert U \rvert$ en non orienté (chaque arête stockée à ses deux bouts) |
| Tester si $(i, j)$ est un arc | immédiat : lire $A[i,j]$ | parcourir la liste de $i$ : $O(\delta(i))$ |
| Énumérer les voisins de $i$ | lire toute la ligne : $O(N)$ | $O(\delta(i))$, optimal |
| À choisir pour… | graphe **dense** ($\lvert U \rvert \approx N^2$) | graphe **creux** ($\lvert U \rvert \ll N^2$) |

**Exemple résolu :** un réseau routier de $N = 10\,000$ carrefours et $\lvert U \rvert = 25\,000$ routes (non orienté).

1. Matrice : $N^2 = 10\,000^2 = 100\,000\,000$ cases, presque toutes à 0.
2. Listes : $N + 2\lvert U \rvert = 10\,000 + 50\,000 = 60\,000$ cellules.
3. Les listes prennent plus de 1 600 fois moins de place : le graphe est **creux**, on choisit les listes.

**À retenir :** les grands graphes réels (web, routes, réseaux sociaux) sont creux : listes d'adjacence. La matrice sert pour les petits graphes denses ou les calculs à la main.

## 5. Parité et théorème d'Euler

### Le lemme des poignées de main

Dans tout graphe non orienté $G = (X, U)$ sans boucle :

$$\sum_{v \in X} \delta(v) = 2\,\lvert U \rvert$$

Pourquoi : chaque arête a **deux** bouts, elle ajoute 1 au degré de chacun. En additionnant les degrés, on compte donc chaque arête **deux fois**.

**Corollaire (parité) :** le nombre de sommets de degré **impair** est toujours **pair**. En effet, la somme des degrés est paire ; une somme qui contient un nombre impair de termes impairs serait impaire.

**Exemple résolu :** sept personnes affirment chacune avoir serré la main d'exactement trois des six autres. Est-ce possible ?

1. Modélisation : sommets = personnes, arêtes = poignées de main. Chaque sommet aurait le degré 3.
2. Somme des degrés : $7 \times 3 = 21$.
3. Le lemme impose une somme égale à $2 \lvert U \rvert$, donc **paire**. Or 21 est impair : **impossible**.

**À retenir :** somme des degrés = 2 × nombre d'arêtes ; un nombre impair de sommets de degré impair est impossible.

### Les sept ponts de Königsberg (1736)

La ville de Königsberg est traversée par la Pregel, qui entoure l'île de Kneiphof ; sept ponts relient les quatre quartiers. Question des habitants : peut-on se promener en traversant **chaque pont une fois et une seule** ?

![Carte schématique : la rivière, l'île de Kneiphof (A) reliée par deux ponts à la rive nord (B), deux ponts à la rive sud (C), un pont à Lomse (D) ; Lomse reliée par un pont à chaque rive](images/konigsberg-carte.webp "Schéma de Königsberg : sept ponts, quatre quartiers")

**Leonhard Euler** répond **non** en 1736 et fonde au passage la théorie des graphes : il oublie la géographie (taille des îles, longueur des ponts) et ne garde que la **structure**. Chaque quartier devient un sommet, chaque pont une arête. Comme deux ponts relient parfois les mêmes quartiers, on obtient un **multigraphe** (plusieurs arêtes possibles entre deux sommets) à 4 sommets et 7 arêtes.

![Le multigraphe : A relié deux fois à B, deux fois à C, une fois à D ; D relié à B et à C](images/konigsberg-multigraphe.webp "Le multigraphe de Königsberg : δ(A) = 5, δ(B) = δ(C) = δ(D) = 3")

La promenade rêvée est une **chaîne eulérienne** (chaque arête une fois). Les degrés sont 5, 3, 3, 3 : **quatre** sommets impairs. Or, en marchant, chaque passage par un quartier utilise une arête pour entrer et une pour sortir : seuls le départ et l'arrivée peuvent être impairs. Quatre sommets impairs, c'est deux de trop.

### Le théorème d'Euler (1736 ; réciproque : Hierholzer, 1873)

> [!info] Théorème d'Euler
> - Un graphe **connexe** admet un **cycle eulérien** si et seulement si **tous** ses sommets sont de degré **pair**.
> - Un graphe **connexe** admet une **chaîne eulérienne** si et seulement si tous ses sommets sont de degré pair, **sauf éventuellement deux**, qui sont alors les **extrémités** de la chaîne.

Pourquoi c'est vrai :

- **Nécessité** : en parcourant un cycle eulérien, chaque fois qu'on entre dans un sommet, on en ressort par une autre arête. Les arêtes de chaque sommet vont par paires « entrée / sortie » : tous les degrés sont pairs. Pour une chaîne non fermée, seuls le départ et l'arrivée gardent une arête sans partenaire : exactement deux sommets impairs.
- **Suffisance (algorithme de Hierholzer)** : si tous les degrés sont pairs, on part d'un sommet et on marche sans réutiliser d'arête. En entrant dans un sommet autre que le départ, son degré pair garantit qu'il reste une arête pour ressortir : on ne peut être bloqué qu'au départ, on a donc fermé un cycle. S'il reste des arêtes, la connexité en donne une qui touche ce cycle : on y greffe un nouveau cycle et on fusionne. On recommence jusqu'à épuisement. Chaque arête est empruntée une fois : temps $O(\lvert U \rvert)$.

```text
Hierholzer(G) :                       G connexe, tous les degrés pairs
  C ← un cycle obtenu en marchant sans réutiliser d'arête
  Tant qu'il reste des arêtes inutilisées :
    s ← un sommet de C qui touche une arête inutilisée
    C' ← un cycle parti de s avec les arêtes restantes
    insérer C' dans C à la place de s
  Retourner C
```

**Exemple résolu : la « maison » sans lever le crayon.** Carré A (bas gauche), B (bas droite), C (haut droite), D (haut gauche), toit E relié à D et C, diagonale B–D. Arêtes : A–B, B–C, C–D, D–A, D–E, E–C, B–D.

| Sommet | arêtes | degré | pair ? |
|---|---|---|---|
| A | A–B, A–D | 2 | oui |
| B | B–A, B–C, B–D | 3 | non |
| C | C–B, C–D, C–E | 3 | non |
| D | D–A, D–C, D–E, D–B | 4 | oui |
| E | E–C, E–D | 2 | oui |

1. Le graphe est connexe (tout est relié).
2. Exactement deux sommets impairs, B et C : il existe une **chaîne eulérienne**, qui part de B et arrive en C (ou l'inverse). Par exemple : B–A–D–B–C–D–E–C.
3. Comme tous les degrés ne sont pas pairs, il n'y a **pas de cycle eulérien** : on ne peut pas revenir au point de départ.

> [!tip] Un problème de décision
> La question de Königsberg se répond par oui ou par non : il n'y a pas de fonction objectif. Le théorème d'Euler y répond **sans construire** de promenade, juste en regardant les degrés : une propriété **locale** (les degrés) décide d'une propriété **globale** (l'existence du parcours), en temps linéaire. En orienté, l'équivalent demande $\delta^+(v) = \delta^-(v)$ en tout sommet (plus la connexité) ; pour un chemin eulérien non fermé, le départ a un arc sortant de plus et l'arrivée un arc entrant de plus.

Et si l'on pouvait construire des ponts ? Ajouter une arête $u–v$ augmente de 1 les degrés de $u$ et de $v$ : les deux changent de **parité**. Pour rendre tous les degrés pairs, chaque arête ajoutée corrige au plus deux sommets impairs : il en faut au moins (nombre de sommets impairs) / 2, en reliant les impairs deux à deux.

**À retenir :** compte les sommets de degré impair dans un graphe connexe : 0 → cycle eulérien ; 2 → chaîne eulérienne entre ces deux sommets ; 4 ou plus → ni l'un ni l'autre.

## 6. Connexité et parcours de graphes

Tester si un graphe est connexe, trouver un chemin, compter les composantes connexes : tout cela se fait en **explorant méthodiquement** le graphe depuis un sommet de départ. Deux stratégies.

### Le parcours en largeur (BFS, *breadth-first search*)

On visite d'abord les **voisins directs** du départ, puis les voisins des voisins, etc., comme une tache d'huile. La structure utilisée est une **file** (FIFO : premier arrivé, premier servi).

```text
BFS(G, s) :
  pour tout sommet v : visité[v] ← faux
  F ← file vide ; enfiler s ; visité[s] ← vrai
  tant que F n'est pas vide :
    u ← défiler F
    pour chaque voisin v de u :
      si non visité[v] :
        visité[v] ← vrai ; père[v] ← u ; enfiler v
```

**Exemple résolu :** arêtes A–B, A–C, B–D, B–E, C–F, E–F, départ A, voisins pris par ordre alphabétique.

| Étape | on défile | voisins nouveaux enfilés | file après |
|---|---|---|---|
| 1 | A | B, C | B, C |
| 2 | B | D, E (A déjà vu) | C, D, E |
| 3 | C | F | D, E, F |
| 4 | D | aucun | E, F |
| 5 | E | aucun (B, F déjà vus) | F |
| 6 | F | aucun | vide |

Ordre de visite : **A, B, C, D, E, F**. Les arêtes « père → fils » (A–B, A–C, B–D, B–E, C–F) forment l'**arbre BFS**.

![Arbre BFS depuis A : A relié à B et C, B à D et E, C à F ; numéros de visite 1 à 6](images/bfs-depuis-a.webp "BFS depuis A : vague par vague ; en bleu, l'arbre BFS, sous chaque sommet son rang de visite")

> [!info] Propriété clé du BFS
> Le BFS visite les sommets par **distance croissante** (en nombre d'arêtes) depuis le départ. La file sort les sommets vague par vague : un sommet à distance $d$ n'est traité qu'après tous ceux à distance $d - 1$. Donc la **profondeur** d'un sommet dans l'arbre BFS est sa **distance** au départ. C'est le bon outil quand toutes les arêtes ont le même coût.

Ici : B et C à distance 1, D, E, F à distance 2.

### Le parcours en profondeur (DFS, *depth-first search*)

On s'enfonce **le plus loin possible** le long d'une branche, puis on revient sur ses pas (*backtrack*) pour explorer ce qu'on a laissé. La structure est une **pile** (LIFO : dernier arrivé, premier servi), le plus souvent la pile des appels d'une fonction **récursive**.

```text
DFS(G, u) :
  visité[u] ← vrai
  pour chaque voisin v de u :
    si non visité[v] :
      père[v] ← u ; DFS(G, v)
```

**Exemple résolu :** même graphe, départ A, ordre alphabétique.

1. A : premier voisin non visité B → on descend en B.
2. B : voisins A (vu), D → on descend en D. D n'a plus de voisin neuf : on remonte en B.
3. B : voisin suivant E → on descend en E. E : voisin F → on descend en F.
4. F : voisin C (non vu) → on descend en C. C : tout est vu, on remonte jusqu'à A.

Ordre de visite : **A, B, D, E, F, C**. L'arbre DFS est une longue branche A–B–E–F–C, plus D.

![Arbre DFS depuis A : A–B, B–D, B–E, E–F, F–C ; l'arête A–C n'est pas dans l'arbre](images/dfs-depuis-a.webp "DFS depuis A : on s'enfonce jusqu'au bout avant de revenir")

Le DFS atteint C en 4 arêtes alors que C est à distance 1 de A : **l'arbre DFS ne donne pas les distances**.

> [!info] Complexité
> Avec des listes d'adjacence, BFS et DFS visitent chaque sommet une fois et regardent chaque arête au plus deux fois : coût $O(\lvert X \rvert + \lvert U \rvert)$, linéaire en la taille du graphe, donc **optimal**.

Applications : tester la connexité (un seul parcours atteint-il tout le monde ?), numéroter les composantes connexes, détecter des cycles, sortir d'un labyrinthe (DFS), trouver les distances en nombre d'arêtes (BFS).

**À retenir :** BFS = **file**, largeur, donne les **distances** en nombre d'arêtes. DFS = **pile** / récursivité, profondeur, retour arrière. Tous deux en $O(\lvert X \rvert + \lvert U \rvert)$.

### DAG et tri topologique

Un **DAG** (*directed acyclic graph*) est un graphe **orienté sans circuit**. Un **tri topologique** range ses sommets en une liste où **tout arc va de gauche à droite** : c'est l'ordre dans lequel exécuter des tâches dont certaines en attendent d'autres. Un tel ordre existe **si et seulement si** le graphe est un DAG. Un DFS le donne en $O(\lvert X \rvert + \lvert U \rvert)$ : on note chaque sommet au moment où l'on a **fini** d'explorer tous ses successeurs, puis on lit cette liste **à l'envers**.

**Exemple résolu :** tâches s'habiller : chaussettes → chaussures, pantalon → chaussures, pantalon → ceinture. Lettres : Ch (chaussettes), Cs (chaussures), Pa (pantalon), Ce (ceinture). Arcs : Ch → Cs, Pa → Cs, Pa → Ce. DFS en prenant les sommets dans l'ordre Ch, Pa.

1. DFS depuis Ch : on va en Cs, qui n'a aucun successeur : Cs est **fini** (1ᵉʳ). On remonte : Ch est fini (2ᵉ).
2. DFS depuis Pa : Cs est déjà vu ; on va en Ce, fini (3ᵉ) ; puis Pa est fini (4ᵉ).
3. Ordre de fin : Cs, Ch, Ce, Pa. À l'envers : **Pa, Ce, Ch, Cs**.
4. Vérification arc par arc : Ch → Cs (Ch en 3ᵉ, Cs en 4ᵉ, gauche vers droite) ; Pa → Cs ; Pa → Ce. Tout va de gauche à droite.

**À retenir :** tri topologique = ordre où tous les arcs vont vers la droite ; il existe ssi pas de circuit ; DFS → liste des sommets dans l'ordre où ils **finissent**, lue à l'envers.

## 7. Coloration des graphes

Une **coloration** (des sommets) d'un graphe non orienté donne une couleur à chaque sommet de sorte que **deux sommets reliés aient toujours des couleurs différentes**. Le **nombre chromatique** $\chi(G)$ est le plus **petit** nombre de couleurs qui suffit.

| Variables | Objectif | Contraintes |
|---|---|---|
| la couleur de chaque sommet | minimiser le nombre de couleurs distinctes | pour toute arête $\{u, v\}$, couleur de $u$ ≠ couleur de $v$ |

Cas classiques :

- une chaîne ou un arbre : $\chi = 2$ (on alterne deux couleurs) ;
- un cycle : $\chi = 2$ si sa longueur est **paire**, $\chi = 3$ si elle est **impaire** ;
- le graphe complet $K_n$ : $\chi = n$ (tout le monde est voisin de tout le monde).

**Exemple résolu : le cycle impair $C_5$** (v1–v2–v3–v4–v5–v1).

1. On alterne deux couleurs : v1 bleu, v2 vert, v3 bleu, v4 vert.
2. v5 est voisin de v4 (vert) **et** de v1 (bleu) : aucune des deux couleurs ne convient. Il faut une 3ᵉ couleur.
3. Donc $\chi(C_5) = 3$. Avec 6 sommets, l'alternance tombe juste : $\chi(C_6) = 2$.

![Le cycle C5 : v1 et v3 bleus, v2 et v4 verts, v5 orange](images/cycle-impair-c5.webp "Cycle impair C₅ : en alternant 2 couleurs, le 5ᵉ sommet est coincé, il en faut une 3ᵉ")

### Encadrer le nombre chromatique

On note $\omega(G)$ la taille de la plus grande **clique** (groupe de sommets **tous** reliés deux à deux) et $\Delta(G)$ le **degré maximal**.

$$\omega(G) \le \chi(G) \le \Delta(G) + 1$$

- **Borne inférieure** : les sommets d'une clique sont tous voisins entre eux, il leur faut des couleurs toutes différentes.
- **Borne supérieure (algorithme glouton)** : on colorie les sommets dans un ordre quelconque, chacun avec la **plus petite couleur absente chez ses voisins déjà coloriés**. Un sommet a au plus $\Delta$ voisins, donc parmi $\Delta + 1$ couleurs, une est toujours libre.

**Exemple résolu : la roue $W_5$** (une jante $C_5$ plus un moyeu relié aux 5 sommets de la jante).

1. Clique : le moyeu et deux sommets voisins de la jante forment un triangle ; pas de groupe de 4 tous reliés (deux sommets de la jante non voisins ne sont pas reliés). $\omega = 3$.
2. Degré maximal : le moyeu touche les 5 sommets de la jante, $\Delta = 5$. Encadrement : $3 \le \chi \le 6$.
3. Valeur exacte : la jante est un cycle impair, elle demande déjà 3 couleurs ; le moyeu est voisin de toute la jante, il lui faut une 4ᵉ couleur. $\chi(W_5) = 4$.
4. Conclusion : la borne $\omega$ (3) n'est **pas atteinte** ici. Les bornes sont souvent grossières.
5. Plus généralement (exercice 4 du support) : si la jante a un nombre **pair** de sommets, elle se colorie en 2 couleurs et le moyeu prend la 3ᵉ, donc $\chi(W_n) = 3$ ; si elle en a un nombre **impair**, $\chi(W_n) = 4$.

**Exemple résolu : l'algorithme glouton.** Chaîne a–b–c–d, ordre a, b, c, d, couleurs numérotées 1, 2, 3…

| Sommet | voisins déjà coloriés | couleurs interdites | couleur donnée |
|---|---|---|---|
| a | aucun | aucune | 1 |
| b | a (1) | 1 | 2 |
| c | b (2) | 2 | 1 |
| d | c (1) | 1 | 2 |

Résultat : 2 couleurs, l'optimum pour une chaîne. Attention : selon l'**ordre** choisi, le glouton peut utiliser plus de couleurs que $\chi$. Il garantit seulement $\Delta + 1$ au plus.

> [!info] Biparti et quatre couleurs
> - Un graphe est **biparti** si on peut partager ses sommets en deux groupes sans aucune arête à l'intérieur d'un groupe. Cela revient à n'avoir **aucun cycle de longueur impaire**, et se teste par un BFS qui colorie en deux couleurs, vague après vague. **Biparti ⟺ $\chi \le 2$.** Un graphe biparti complet a $\chi = 2$ même avec un $\Delta$ énorme : la borne $\Delta + 1$ peut être très loin.
> - Pour les graphes **planaires** (les cartes : une région = un sommet, une frontière = une arête), le **théorème des quatre couleurs** (Appel et Haken, 1976, première grande preuve assistée par ordinateur) affirme que $\chi \le 4$.

### Applications

- **Emplois du temps** : les cours sont des sommets, une arête relie deux cours en conflit (même salle, même enseignant, même groupe), une couleur = un créneau.
- **Fréquences radio** : deux émetteurs proches ne doivent pas partager la même fréquence (couleur = fréquence).
- **Compilation** : affecter les registres du processeur = colorier le graphe où deux variables « vivantes » en même temps sont reliées.
- **Sudoku** : 81 sommets, 9 couleurs, arête = même ligne, même colonne ou même bloc.

> [!warning] Un problème difficile
> Décider si $\chi(G) \le k$ est **NP-difficile dès $k \ge 3$**. À grande échelle, on n'a pas d'algorithme exact raisonnable : on revient aux métaheuristiques (recherche locale, recuit simulé…).

**À retenir :** $\omega \le \chi \le \Delta + 1$ ; cycle pair 2, cycle impair 3, $K_n$ demande $n$ ; biparti ⟺ pas de cycle impair ⟺ $\chi \le 2$.

## À retenir

- Graphe = sommets + relations ; modéliser (sommet = ?, relié quand ?) suffit souvent à répondre.
- Orienté : arcs, chemin, circuit, $\delta^+$ / $\delta^-$, fortement connexe, complet $N(N-1)$ ($N^2$ avec boucles). Non orienté : arêtes, chaîne, cycle, degré, connexe, complet $\frac{N(N-1)}{2}$.
- Élémentaire (sommets distincts), simple (arcs distincts), hamiltonien (tous les sommets), eulérien (tous les arcs).
- Matrice d'adjacence : ligne = origine ; lignes → $\delta^+$, colonnes → $\delta^-$, trace → boucles. Matrice pour graphes denses, listes pour graphes creux.
- $\sum \delta(v) = 2\lvert U \rvert$ ; nombre pair de sommets impairs.
- Euler (graphe connexe) : 0 sommet impair → cycle eulérien ; 2 → chaîne eulérienne entre eux ; sinon rien. Hierholzer construit le cycle en $O(\lvert U \rvert)$.
- BFS (file, distances en arêtes) et DFS (pile, retour arrière) en $O(\lvert X \rvert + \lvert U \rvert)$ ; tri topologique d'un DAG par DFS.
- Coloration : $\omega \le \chi \le \Delta + 1$, biparti ⟺ $\chi \le 2$, quatre couleurs pour les cartes, NP-difficile dès 3 couleurs.
