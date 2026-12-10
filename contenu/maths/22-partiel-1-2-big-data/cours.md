# Partiel 1.2 : maths pour le big data

> [!info] Comment utiliser ce sujet
> Ce sujet blanc reprend **toutes les notions des contrôles de l'année** (CC et flashs), avec d'autres nombres. Fais-le comme un vrai partiel.
> 1. **Lance le chrono** avant de commencer : durée conseillée **2 h**.
> 2. Fais **tous les exercices** sans regarder ce cours, sur une feuille, puis entre tes réponses dans le site.
> 3. Ensuite seulement, lis ce cours et les corrections détaillées pour comprendre tes erreurs.
>
> Les exemples ci-dessous utilisent **d'autres nombres** que ceux du sujet : ils montrent les méthodes sans donner les réponses.

## 1. Taille et produit de matrices

Une matrice de taille $n \times p$ a $n$ **lignes** et $p$ **colonnes** (toujours lignes, puis colonnes).

Le produit $AB$ existe seulement si **le nombre de colonnes de $A$ = le nombre de lignes de $B$** :

$$(n \times p)(p \times q) = n \times q$$

Le milieu doit être égal et disparaît ; les bords donnent la taille du résultat.

Le coefficient (ligne $i$, colonne $j$) de $AB$ est le produit « **ligne $i$ de $A$** » par « **colonne $j$ de $B$** » : on multiplie terme à terme et on additionne.

**Exemple résolu :** $A = \begin{pmatrix} 1 & 0 & 2 \\ 3 & 1 & -1 \end{pmatrix}$ ($2 \times 3$) et $B = \begin{pmatrix} 2 & 1 \\ 1 & 0 \\ 0 & 4 \end{pmatrix}$ ($3 \times 2$).

1. $AB$ : $(2 \times \mathbf{3})(\mathbf{3} \times 2)$, milieu égal, résultat $2 \times 2$.
2. Case $(1,1)$ : $(1, 0, 2) \cdot (2, 1, 0) = 2 + 0 + 0 = 2$.
3. Case $(1,2)$ : $(1, 0, 2) \cdot (1, 0, 4) = 1 + 0 + 8 = 9$.
4. Case $(2,1)$ : $(3, 1, -1) \cdot (2, 1, 0) = 6 + 1 + 0 = 7$.
5. Case $(2,2)$ : $(3, 1, -1) \cdot (1, 0, 4) = 3 + 0 - 4 = -1$.

$$AB = \begin{pmatrix} 2 & 9 \\ 7 & -1 \end{pmatrix}$$

Et $BA$ existe aussi : $(3 \times \mathbf{2})(\mathbf{2} \times 3)$ donne une matrice $3 \times 3$. $AB$ et $BA$ n'ont même pas la même taille !

> [!tip] À retenir
> Taille = lignes $\times$ colonnes. $(n \times p)(p \times q) = n \times q$. Case $(i, j)$ = ligne $i$ de gauche $\cdot$ colonne $j$ de droite.

> [!warning] Pièges
> - Multiplier case par case : ce n'est **pas** le produit matriciel.
> - Remplir le résultat colonne par colonne quand on le recopie « ligne par ligne » : on obtient la transposée.
> - Même taille est la condition de l'**addition**, pas du produit.

## 2. Le produit n'est pas commutatif

Pour des nombres, $ab = ba$. Pour des matrices, **en général $AB \neq BA$**, même quand les deux existent et ont la même taille.

**Exemple résolu :** $A = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$.

- $AB = \begin{pmatrix} 2 + 3 & 0 + 1 \\ 0 + 3 & 0 + 1 \end{pmatrix} = \begin{pmatrix} 5 & 1 \\ 3 & 1 \end{pmatrix}$
- $BA = \begin{pmatrix} 2 + 0 & 1 + 0 \\ 6 + 0 & 3 + 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 6 & 4 \end{pmatrix}$

Dès la case $(1,1)$ : $5 \neq 2$. Donc $AB \neq BA$. Un seul contre-exemple suffit à prouver que le produit n'est pas commutatif.

> [!tip] À retenir
> On ne change jamais l'ordre d'un produit de matrices. Conséquence : $(A + B)^2 = A^2 + AB + BA + B^2$, et pas $A^2 + 2AB + B^2$.

## 3. Puissances d'une matrice

$A^n = A \times A \times \dots \times A$ ($n$ fois), avec $A^0 = I$. Le carré se calcule **ligne × colonne**, jamais en mettant chaque coefficient au carré.

### Puissances qui reviennent en boucle

Si une puissance vaut $I$, les suivantes se répètent. On cherche la **période**, puis on garde le **reste** de l'exposant.

**Exemple résolu :** $R = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$. Calculer $R^{2031}$.

1. $R^2 = \begin{pmatrix} 1 \cdot 1 + 0 & 0 \\ 0 & (-1)(-1) \end{pmatrix} = I_2$.
2. $2031 = 2 \times 1015 + 1$ (impair).
3. $R^{2031} = (R^2)^{1015} \times R = I_2 \times R = R$.

Autre cas : si $S^2 = -I_2$, alors $S^4 = (-I_2)^2 = I_2$ : la période est $4$, et on regarde le reste de la division par $4$.

> [!tip] À retenir
> Calcule $A^2$, $A^3$, $A^4$… jusqu'à tomber sur $I$ (ou $-I$). Puis écris l'exposant sous la forme $q \times \text{période} + r$ : $A^{\text{exposant}} = A^r$.

> [!warning] Pièges
> - « L'exposant est pair donc on a $I$ » : seulement si la période est $2$.
> - $(-I)^2 = +I$ : moins par moins donne plus.
> - Pour savoir si un nombre est multiple de $4$, on regarde ses deux derniers chiffres.

## 4. Déterminant et inversibilité

Le **déterminant** d'une matrice carrée est un nombre. **$A$ est inversible $\iff \det A \neq 0$.**

### Déterminant 2 × 2

$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$

### Déterminant 3 × 3 : développement selon une ligne ou une colonne

On choisit la ligne ou la colonne qui a **le plus de zéros**. Chaque coefficient est multiplié par son **mineur** (le déterminant $2 \times 2$ qui reste quand on barre sa ligne et sa colonne) et par un signe donné par le damier :

$$\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$$

**Exemple résolu (colonne avec deux zéros) :** $Q = \begin{pmatrix} 1 & 3 & 2 \\ 4 & 0 & 1 \\ 2 & 0 & 5 \end{pmatrix}$.

1. La 2e colonne est $(3, 0, 0)$ : un seul terme non nul, la case $(1, 2)$.
2. Signe de la case $(1, 2)$ : $-$ (damier).
3. Mineur : on barre la ligne 1 et la colonne 2, il reste $\begin{vmatrix} 4 & 1 \\ 2 & 5 \end{vmatrix} = 20 - 2 = 18$.
4. $\det Q = -3 \times 18 = -54$.

**Exemple résolu (1re ligne) :** $T = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 1 \end{pmatrix}$, signes $+, -, +$.

1. $+2 \times \begin{vmatrix} 3 & 1 \\ 1 & 1 \end{vmatrix} = 2 \times 2 = 4$.
2. $-1 \times \begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = -1 \times 1 = -1$.
3. $+0 \times (\dots) = 0$.
4. $\det T = 4 - 1 = 3 \neq 0$ : $T$ est inversible.

**Vérification par Sarrus** (seulement pour les $3 \times 3$) : $\det = aei + bfg + cdh - ceg - afh - bdi$. Sur $T$ : $6 + 0 + 0 - 0 - 2 - 1 = 3$ ✓.

**Matrice triangulaire :** le déterminant est le produit de la diagonale.

### Inversibilité avec un paramètre

**Exemple résolu :** $M_t = \begin{pmatrix} t & 4 \\ 1 & t \end{pmatrix}$.

1. $\det M_t = t^2 - 4 = (t - 2)(t + 2)$.
2. $\det M_t = 0 \iff t = 2$ ou $t = -2$.
3. $M_t$ est inversible pour tout $t \notin \{-2, 2\}$.

> [!tip] À retenir
> Développe selon la ligne ou la colonne qui a le plus de zéros, avec les signes du damier, et vérifie par Sarrus. Avec un paramètre : factorise, résous $\det = 0$, **exclus** ces valeurs.

> [!warning] Pièges
> - Oublier le signe $-$ d'une case du damier : l'erreur n° 1.
> - $t^2 = 4$ a **deux** solutions : $2$ et $-2$.
> - Des zéros dans une matrice n'empêchent pas qu'elle soit inversible ($I_3$ en a six).

## 5. Inverse d'une matrice 2 × 2

Si $ad - bc \neq 0$ :

$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$

On **échange** $a$ et $d$, on **change le signe** de $b$ et $c$, on **divise** par le déterminant.

**Exemple résolu :** $E = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$.

1. $\det E = 6 - 4 = 2$.
2. Échange et signes : $\begin{pmatrix} 2 & -1 \\ -4 & 3 \end{pmatrix}$.
3. On divise par $2$ : $E^{-1} = \begin{pmatrix} 1 & -1/2 \\ -2 & 3/2 \end{pmatrix}$.
4. Vérification : $EE^{-1} = \begin{pmatrix} 3 - 2 & -3/2 + 3/2 \\ 4 - 4 & -2 + 3 \end{pmatrix} = I_2$ ✓.

### Montrer qu'une matrice donnée est l'inverse

Si on te donne $B$ et qu'on te demande de montrer que $B = A^{-1}$ : calcule $AB$ et $BA$. S'ils valent tous les deux $I$, c'est prouvé.

**Exemple :** $A = \begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}$, $B = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}$ : $AB = \begin{pmatrix} 4 - 3 & -2 + 2 \\ 6 - 6 & -3 + 4 \end{pmatrix} = I_2$ et de même $BA = I_2$, donc $B = A^{-1}$.

> [!tip] À retenir
> Échange, change les signes, divise, puis **vérifie** $AA^{-1} = I$.

> [!warning] Pièges
> - L'inverse n'est **jamais** la matrice des $\frac1a, \frac1b\dots$
> - On change le signe de l'**anti-diagonale** ($b$ et $c$), pas de la diagonale.
> - Oublier de diviser quand le déterminant ne vaut pas $1$.

## 6. Systèmes linéaires et pivot de Gauss

### Système 2 × 2 : substitution

**Exemple résolu :** $\begin{cases} 2x + 5y = 9 \\ x - 2y = 0 \end{cases}$

1. La 2e équation donne $x = 2y$.
2. Dans la 1re : $4y + 5y = 9$, donc $y = 1$, puis $x = 2$.
3. Vérification : $4 + 5 = 9$ ✓ et $2 - 2 = 0$ ✓.

### Système 3 × 3 : pivot de Gauss

On rend le système **triangulaire** avec des opérations $L_i \leftarrow L_i - kL_j$ (elles ne changent pas les solutions), puis on **remonte**.

**Exemple résolu :**

$$\begin{cases} x + y + z = 3 \\ 2x + y - z = 2 \\ x - y + 2z = 2 \end{cases}$$

1. On élimine $x$ sous $L_1$ :
   - $L_2 \leftarrow L_2 - 2L_1$ : $(2x + y - z) - (2x + 2y + 2z) = 2 - 6$, soit $-y - 3z = -4$.
   - $L_3 \leftarrow L_3 - L_1$ : $(x - y + 2z) - (x + y + z) = 2 - 3$, soit $-2y + z = -1$.
2. On élimine $y$ sous $L_2$ : $L_3 \leftarrow L_3 - 2L_2$ : $(-2y + z) - (-2y - 6z) = -1 + 8$, soit $7z = 7$, donc $z = 1$.
3. Remontée : $-y - 3 = -4$ donne $y = 1$ ; $x = 3 - 1 - 1 = 1$.
4. Vérification dans les trois équations de départ : $3$ ✓, $2 + 1 - 1 = 2$ ✓, $1 - 1 + 2 = 2$ ✓.

Solution : $(1, 1, 1)$.

> [!tip] À retenir
> Pivot : élimine $x$ sous la 1re ligne, puis $y$ sous la 2e, remonte, et **vérifie dans toutes les équations**. Écris chaque opération ($L_2 \leftarrow L_2 - 2L_1$).

> [!warning] Pièges
> - Faire l'opération à gauche mais oublier le second membre.
> - Des fractions qui apparaissent sont souvent le signe d'une erreur de calcul à l'examen : refais la ligne.

## 7. Valeurs propres et vecteurs propres

Un vecteur $\vec v \neq \vec 0$ est **vecteur propre** de $A$ pour la **valeur propre** $\lambda$ si $A\vec v = \lambda\vec v$ : $A$ ne fait qu'étirer $\vec v$.

### Valeurs propres : polynôme caractéristique

$\lambda$ est valeur propre $\iff \det(A - \lambda I) = 0$. Pour une $2 \times 2$ :

$$\det(A - \lambda I) = \lambda^2 - (\text{trace})\,\lambda + \det A$$

**Exemple résolu :** $A = \begin{pmatrix} 5 & -3 \\ 1 & 1 \end{pmatrix}$.

1. $A - \lambda I = \begin{pmatrix} 5 - \lambda & -3 \\ 1 & 1 - \lambda \end{pmatrix}$.
2. $\det = (5 - \lambda)(1 - \lambda) - (-3) \times 1 = \lambda^2 - 6\lambda + 5 + 3 = \lambda^2 - 6\lambda + 8$.
3. Somme $6$, produit $8$ : racines $2$ et $4$. Valeurs propres : $2$ et $4$.
4. Contrôle : trace $5 + 1 = 6$ ✓ ; $\det A = 5 + 3 = 8$ ✓.

### Vecteurs propres

On résout $(A - \lambda I)\vec v = \vec 0$. Les lignes donnent la **même** équation (normal : le déterminant est nul), on en garde une.

- $\lambda = 2$ : $A - 2I = \begin{pmatrix} 3 & -3 \\ 1 & -1 \end{pmatrix}$, équation $x - y = 0$, vecteur $(1, 1)$. Vérification : $A(1, 1) = (2, 2)$ ✓.
- $\lambda = 4$ : $A - 4I = \begin{pmatrix} 1 & -3 \\ 1 & -3 \end{pmatrix}$, équation $x = 3y$, vecteur $(3, 1)$. Vérification : $A(3, 1) = (12, 4)$ ✓.

> [!tip] À retenir
> Valeurs propres : racines de $\lambda^2 - (\text{trace})\lambda + \det$, contrôle somme = trace et produit = déterminant. Vecteur propre : une équation de $(A - \lambda I)\vec v = \vec 0$, on fixe une coordonnée. Il est défini **à un facteur près**.

> [!warning] Pièges
> - Lire les valeurs propres sur la diagonale : seulement pour une matrice **triangulaire**.
> - « $-bc$ » avec $b$ négatif : $-(-3) \times 1 = +3$.
> - Le vecteur nul n'est jamais un vecteur propre.

## 8. Diagonalisation et calcul de $A^n$

$A$ est **diagonalisable** s'il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$ (ou $AP = PD$).

- Colonnes de $P$ : des vecteurs propres.
- Diagonale de $D$ : les valeurs propres, **dans le même ordre**.
- Une $n \times n$ avec $n$ valeurs propres **distinctes** est toujours diagonalisable.

Alors $A^n = PD^nP^{-1}$, et $D^n$ s'obtient en élevant chaque coefficient diagonal à la puissance $n$ (les $P^{-1}P$ du milieu se simplifient).

**Exemple résolu (suite) :** $A = \begin{pmatrix} 5 & -3 \\ 1 & 1 \end{pmatrix}$.

1. $P = \begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix}$ (vecteur de $2$, puis de $4$), $D = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}$.
2. Vérification $AP = PD$ : $AP = \begin{pmatrix} 5 - 3 & 15 - 3 \\ 1 + 1 & 3 + 1 \end{pmatrix} = \begin{pmatrix} 2 & 12 \\ 2 & 4 \end{pmatrix}$ et $PD = \begin{pmatrix} 1 \cdot 2 & 3 \cdot 4 \\ 1 \cdot 2 & 1 \cdot 4 \end{pmatrix}$ ✓.
3. $\det P = 1 - 3 = -2$, $P^{-1} = \dfrac{1}{-2}\begin{pmatrix} 1 & -3 \\ -1 & 1 \end{pmatrix} = \dfrac12\begin{pmatrix} -1 & 3 \\ 1 & -1 \end{pmatrix}$.
4. $PD^n$ : colonne 1 multipliée par $2^n$, colonne 2 par $4^n$ : $\begin{pmatrix} 2^n & 3 \cdot 4^n \\ 2^n & 4^n \end{pmatrix}$.
5. $A^n = PD^nP^{-1} = \dfrac12\begin{pmatrix} -2^n + 3 \cdot 4^n & 3 \cdot 2^n - 3 \cdot 4^n \\ -2^n + 4^n & 3 \cdot 2^n - 4^n \end{pmatrix}$.
6. Contrôle $n = 1$ : $\frac12\begin{pmatrix} 10 & -6 \\ 2 & 2 \end{pmatrix} = A$ ✓ ; $n = 0$ : $\frac12\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = I_2$ ✓.

> [!tip] À retenir
> Vecteurs propres en **colonnes** de $P$, valeurs propres dans $D$ dans le même ordre. $A^n = PD^nP^{-1}$ : seule $D$ est élevée à la puissance. Contrôle avec $n = 0$ (donne $I$) et $n = 1$ (donne $A$).

> [!warning] Pièges
> - Élever les coefficients de $A$ à la puissance $n$ : faux.
> - Écrire $P^{-1}D^nP$ (mauvais ordre).
> - Un déterminant de $P$ négatif change tous les signes de $P^{-1}$.

## 9. Quand une matrice n'est pas diagonalisable

> [!tip] Critère
> Une matrice $n \times n$ est diagonalisable **si et seulement si** la somme des dimensions de ses espaces propres vaut $n$. Pour chaque valeur propre, il faut : dimension de l'espace propre = multiplicité.

**Exemple résolu :** $C = \begin{pmatrix} 2 & 0 \\ 5 & 2 \end{pmatrix}$.

1. Triangulaire : seule valeur propre $2$, de multiplicité $2$.
2. $C - 2I = \begin{pmatrix} 0 & 0 \\ 5 & 0 \end{pmatrix}$ : équation $5x = 0$, donc $x = 0$, $y$ libre.
3. $E_2 = \text{Vect}\big((0, 1)\big)$, de dimension $1 < 2$.
4. Donc $C$ n'est pas diagonalisable.

Autre raisonnement (par l'absurde) : si $C = PDP^{-1}$, $D$ ne contient que des $2$, donc $D = 2I$ et $C = P(2I)P^{-1} = 2I$. Or $C \neq 2I$ : contradiction.

À l'inverse :

- $\begin{pmatrix} 1 & 7 \\ 0 & 4 \end{pmatrix}$ a deux valeurs propres distinctes ($1$ et $4$) : diagonalisable ;
- $2I_2$ est déjà diagonale.

> [!warning] Pièges
> - « Triangulaire donc diagonalisable » : faux, triangulaire permet seulement de **lire** les valeurs propres.
> - « Inversible donc diagonalisable » : faux, les deux notions sont indépendantes ($\det C = 4$).
> - Confondre la **multiplicité** (dans le polynôme) et la **dimension** de l'espace propre.

## 10. Matrice d'un endomorphisme et diagonalisation 3 × 3

### Écrire la matrice

La matrice de $f$ dans la base canonique a pour **colonne $j$** les coordonnées de $f(e_j)$. En pratique, la **ligne $i$** contient les coefficients de $x$, $y$, $z$ dans la $i$-ème coordonnée de $f(x, y, z)$.

**Exemple résolu :** $g(x, y, z) = (x + y,\ 2y,\ y + 3z)$.

- $g(e_1) = (1, 0, 0)$, $g(e_2) = (1, 2, 1)$, $g(e_3) = (0, 0, 3)$.

$$G = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 1 & 3 \end{pmatrix}$$

Contrôle par les lignes : $x + y$, $2y$, $y + 3z$ ✓. Les coefficients absents valent $0$.

### Polynôme caractéristique 3 × 3

On développe $\det(G - \lambda I_3)$ selon la ligne ou la colonne qui a le plus de zéros, et on **garde les facteurs** (on ne développe pas en polynôme de degré 3).

Ici, la 1re colonne de $G - \lambda I_3$ est $(1 - \lambda, 0, 0)$ :

$$\det(G - \lambda I_3) = (1 - \lambda)\begin{vmatrix} 2 - \lambda & 0 \\ 1 & 3 - \lambda \end{vmatrix} = (1 - \lambda)(2 - \lambda)(3 - \lambda)$$

Valeurs propres : $1$, $2$, $3$ (trois valeurs distinctes : $G$ est diagonalisable). Contrôle : $1 + 2 + 3 = 6 =$ trace ✓, $1 \times 2 \times 3 = 6 = \det G$ ✓.

### Espaces propres et base de vecteurs propres

On résout $(G - \lambda I_3)X = 0$ pour chaque $\lambda$ et on compte les paramètres libres.

- $\lambda = 1$ : $G - I_3 = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 2 \end{pmatrix}$ : $y = 0$ puis $2z = 0$, $x$ libre. Base $(1, 0, 0)$.
- $\lambda = 2$ : $G - 2I_3 = \begin{pmatrix} -1 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}$ : $x = y$ et $z = -y$. Base $(1, 1, -1)$.
- $\lambda = 3$ : $G - 3I_3 = \begin{pmatrix} -2 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ : $y = 0$, $x = 0$, $z$ libre. Base $(0, 0, 1)$.

**Valeur propre double :** si $\lambda$ est racine double, on attend un espace propre de dimension $2$. Une **colonne nulle** dans $A - \lambda I$ veut dire que l'inconnue correspondante est libre ; si une seule équation reste (les trois lignes proportionnelles), on a **deux** paramètres libres : on donne tour à tour la valeur $1$ à l'un et $0$ à l'autre pour obtenir deux vecteurs de base.

### $P^{-1}$ pour une 3 × 3

On résout $PX = Y$ : on exprime $x, y, z$ en fonction de $a, b, c$ ; les coefficients de $a, b, c$ forment les lignes de $P^{-1}$. On vérifie toujours $PP^{-1} = I_3$.

Puis $A^n = PD^nP^{-1}$ : $PD^n$ s'obtient en multipliant chaque **colonne** de $P$ par la puissance de sa valeur propre.

> [!tip] À retenir
> Images des vecteurs de base en **colonnes**. Polynôme caractéristique : développer selon la ligne ou la colonne la plus creuse, garder les facteurs. Diagonalisable $\iff$ somme des dimensions des espaces propres $= 3$.

> [!warning] Pièges
> - Ranger les $f(e_j)$ en lignes (on obtient la transposée).
> - Retirer $\lambda$ ailleurs que sur la diagonale.
> - $\det(\lambda I - A)$ et $\det(A - \lambda I)$ sont opposés en dimension $3$ : utilise la convention de l'énoncé.

## 11. Analyse en composantes principales (ACP)

L'ACP cherche les directions où les données **varient le plus**, pour résumer plusieurs variables par moins de variables.

### Les étapes

1. **Moyennes** de chaque variable (division par $n$).
2. **Centrer** : retirer à chaque valeur la moyenne de sa colonne. Contrôle : chaque colonne centrée a une somme nulle.
3. **Covariance** : $\Sigma = \dfrac{1}{n - 1}X^TX$ ($X$ = données centrées, une ligne par individu). $\Sigma$ est carrée (taille = nombre de variables) et symétrique ; sa diagonale contient les variances.
4. **Diagonaliser $\Sigma$** : valeurs propres $\lambda_1 \geq \lambda_2 \geq \dots$ et vecteurs propres (orthogonaux).
5. **Part de variance** de la composante $k$ : $\dfrac{\lambda_k}{\text{trace}(\Sigma)}$, où $\text{trace}(\Sigma) = \lambda_1 + \lambda_2 + \dots$ est la variance totale.
6. **Projeter** : coordonnée de l'individu $i$ sur l'axe $k$ = produit scalaire de sa ligne centrée avec le vecteur propre **normé** $u_k$. La variance de ces coordonnées vaut $\lambda_k$.

### Exemple résolu

3 individus, 2 variables : $(5, 2)$, $(1, 0)$, $(3, 4)$.

1. Moyennes : $\frac{5 + 1 + 3}{3} = 3$ et $\frac{2 + 0 + 4}{3} = 2$.
2. Centrées : $X = \begin{pmatrix} 2 & 0 \\ -2 & -2 \\ 0 & 2 \end{pmatrix}$ (colonnes de somme $0$ ✓).
3. $X^TX = \begin{pmatrix} 4 + 4 + 0 & 0 + 4 + 0 \\ 4 & 0 + 4 + 4 \end{pmatrix} = \begin{pmatrix} 8 & 4 \\ 4 & 8 \end{pmatrix}$, $n - 1 = 2$, $\Sigma = \begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix}$.
4. Matrice de la forme $\begin{pmatrix} a & b \\ b & a \end{pmatrix}$ : $(1, 1)$ est propre de valeur $a + b = 6$, $(1, -1)$ est propre de valeur $a - b = 2$. Contrôle : $6 + 2 = 8 =$ trace ✓, $6 \times 2 = 12 = 16 - 4 = \det\Sigma$ ✓.
5. Part de la 1re composante : $\frac{6}{8} = 75\ \%$.
6. $u_1 = \frac{1}{\sqrt2}(1, 1)$ (norme $1$). Coordonnées : $\frac{2 + 0}{\sqrt2} = \sqrt2$, $\frac{-4}{\sqrt2} = -2\sqrt2$, $\frac{2}{\sqrt2} = \sqrt2$. Variance : $\frac{2 + 8 + 2}{2} = 6 = \lambda_1$ ✓.

> [!tip] À retenir
> Centrer, $\Sigma = \frac{1}{n-1}X^TX$, diagonaliser $\Sigma$, part $= \lambda_1 / \text{trace}$, projeter les données **centrées** sur le vecteur propre **normé** ; contrôle final : variance des projections $= \lambda_1$.

> [!warning] Pièges
> - Diviser par $n$ au lieu de $n - 1$ pour $\Sigma$ (mais la **moyenne** se divise bien par $n$).
> - Oublier de centrer avant de calculer $\Sigma$ ou de projeter.
> - Projeter sur $(1, 1)$ au lieu de $\frac{1}{\sqrt2}(1, 1)$.
> - Donner $0{,}75$ quand on demande un pourcentage (ou l'inverse).

## 12. Ce qu'il faut savoir faire au partiel

| On te demande… | Méthode |
|---|---|
| La taille d'un produit | $(n \times p)(p \times q) = n \times q$, milieu égal |
| Un produit $AB$ | Case $(i, j)$ = ligne $i$ de $A$ $\cdot$ colonne $j$ de $B$ |
| Montrer $AB \neq BA$ | Calculer les deux, trouver une case différente |
| $A^{2026}$ | Trouver la période ($A^k = I$), garder le reste de l'exposant |
| Inversible selon un paramètre | $\det = 0$, factoriser, exclure ces valeurs |
| Un déterminant $3 \times 3$ | Ligne ou colonne la plus creuse, signes du damier, vérifier par Sarrus |
| L'inverse d'une $2 \times 2$ | Échanger, changer les signes, diviser par $ad - bc$, vérifier |
| Résoudre un système | Substitution ($2 \times 2$) ou pivot de Gauss ($3 \times 3$), vérifier partout |
| Valeurs propres | $\det(A - \lambda I) = 0$ ; contrôle trace et déterminant |
| Vecteurs propres | Une ligne de $(A - \lambda I)\vec v = \vec 0$ ; vérifier $A\vec v = \lambda\vec v$ |
| Diagonaliser, $A^n$ | $P$ = vecteurs propres en colonnes, $D$ dans le même ordre, $A^n = PD^nP^{-1}$, contrôle $n = 0, 1$ |
| « Pas diagonalisable » | Dimension de l'espace propre $<$ multiplicité |
| Matrice d'un endomorphisme | $f(e_j)$ en colonne $j$ |
| ACP | Centrer, $\Sigma = \frac{1}{n-1}X^TX$, valeurs propres, part $= \lambda_1/\text{trace}$, projection sur $u_1$ normé |
