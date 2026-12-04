# Déterminants et systèmes linéaires

## Définitions

- **Mineur $M_{ij}$** : déterminant de la matrice obtenue en barrant la ligne $i$ et la colonne $j$.
- **Cofacteur** : $C_{ij} = (-1)^{i+j} M_{ij}$. Signe en damier, $+$ en haut à gauche : $i + j$ pair → $+$, impair → $-$.
- **Triangulaire** : que des zéros sous la diagonale (supérieure) ou au-dessus (inférieure).
- **Inverse $A^{-1}$** : l'unique matrice telle que $AA^{-1} = A^{-1}A = I$.
- **Système linéaire** : $A\vec x = \vec b$ ($A$ = coefficients, une ligne par équation, une colonne par inconnue ; $\vec b$ = second membre).

## Formules

| Calcul | Formule |
|---|---|
| $2 \times 2$ | $\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$ |
| Cofacteurs (ligne $i$) | $\det(A) = \sum_{j=1}^{n} a_{ij}\, C_{ij} = \sum_{j=1}^{n} (-1)^{i+j}\, a_{ij}\, M_{ij}$ |
| Sarrus ($3 \times 3$ seulement) | $\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = aei + bfg + cdh - ceg - bdi - afh$ |
| Inverse $2 \times 2$ | $A^{-1} = \dfrac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ |
| Système avec l'inverse | $\vec x = A^{-1}\vec b$ ($A^{-1}$ **à gauche**) |
| Cramer | $x = \dfrac{\Delta_x}{\Delta}$, $y = \dfrac{\Delta_y}{\Delta}$ (et $z = \dfrac{\Delta_z}{\Delta}$), si $\Delta \neq 0$ |

- Cramer $2 \times 2$ : $\Delta = \begin{vmatrix} a & b \\ c & d \end{vmatrix}$, $\Delta_x = \begin{vmatrix} e & b \\ f & d \end{vmatrix}$, $\Delta_y = \begin{vmatrix} a & e \\ c & f \end{vmatrix}$ pour $ax + by = e$, $cx + dy = f$. $\Delta_x$ = colonne de $x$ remplacée par le second membre.
- Cramer $3 \times 3$ : 4 déterminants $3 \times 3$ ; $n$ inconnues → $n + 1$ déterminants.

## Propriétés

| Propriété | Effet sur $\det$ |
|---|---|
| Triangulaire ou diagonale | produit de la diagonale |
| Échanger deux lignes | change le signe |
| $L_i \leftarrow L_i + k L_j$ | ne change rien |
| Produit | $\det(AB) = \det(A)\det(B)$ |
| Transposée | $\det(A^T) = \det(A)$ |

- $\det(A) \neq 0 \iff A$ inversible $\iff$ colonnes libres (base).
- $\det(A) = 0$ : colonnes liées ($2 \times 2$ : une colonne multiple de l'autre), l'espace est écrasé.
- Déterminant proche de 0 = colonnes redondantes (multicolinéarité), calcul instable.

## Méthodes

- **Cofacteurs** : choisir la ligne ou colonne avec le plus de zéros ; pour chaque case non nulle : coefficient × signe × mineur. Récursif en $4 \times 4$ (chaque mineur a son propre damier).
- **Inverse $2 \times 2$** : échanger la diagonale, changer le signe des deux autres, diviser chaque case par $\det$ ; vérifier $AA^{-1} = I$.
- **Pivot de Gauss** : $L_2 \leftarrow L_2 - kL_1$ sur **tous** les termes, second membre compris ; zéros sous la diagonale colonne par colonne, puis remontée de bas en haut.
- **Paramètre** : matrice non inversible ⇔ $\det$ (fonction de $k$) $= 0$.

| Fin du pivot | Solutions |
|---|---|
| Système triangulaire complet | une seule |
| Une ligne $0 = 0$ | une infinité (poser $z = t$) |
| Une ligne $0 = c$, $c \neq 0$ | aucune (contradiction) |

- $\det(A) \neq 0$ : une seule solution, quel que soit $\vec b$. $\det(A) = 0$ : aucune ou une infinité, selon $\vec b$. Jamais exactement deux.
- **Pivot ou Cramer** : Cramer pour 2 ou 3 inconnues avec $\Delta \neq 0$ ; pivot pour toutes les tailles et les cas infinité / aucune (méthode des bibliothèques de calcul).

## Pièges

- Cofacteur de $a_{12}$ (ou $a_{23}$) : signe $-$.
- Sarrus ne marche **pas** en $4 \times 4$.
- $ad - bc$ : parenthèses autour des négatifs, on soustrait toujours le second produit.
- Inverse : ne pas changer le signe de la diagonale, ne pas oublier de diviser par $\det$.
- $0 = 0$ = infinité, pas « aucune solution ».
- $\det(AB)$ est un **produit**, pas une somme.
