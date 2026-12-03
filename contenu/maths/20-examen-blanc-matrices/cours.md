# Examen blanc 4 : matrices

> [!info] Comment utiliser ce sujet
> C'est la **partie 4** de la feuille d'entraînement aux examens finaux (exercices 16 à 21), à faire comme un vrai examen.
> 1. **Lance le chrono** avant de commencer : durée conseillée **1 h 30**.
> 2. Fais **tous les exercices** sans regarder ce cours, sur une feuille, puis entre tes réponses dans le site.
> 3. Ensuite seulement, lis ce cours et les corrections détaillées pour comprendre tes erreurs.
>
> Les exemples ci-dessous utilisent **d'autres matrices** que celles du sujet : ils montrent les méthodes sans donner les réponses.

## 1. Déterminant d'une matrice 3 × 3

Le déterminant d'une matrice carrée est un nombre qui dit si la matrice est inversible (non nul) ou non (nul).

**Rappel $2 \times 2$ :** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$ (diagonale moins l'autre diagonale).

### Développement selon une ligne

Pour une $3 \times 3$, on choisit une ligne. Chaque coefficient de cette ligne est multiplié par le **mineur** : le déterminant $2 \times 2$ qui reste quand on **barre sa ligne et sa colonne**. On alterne les signes $+, -, +$ (pour la 1re ligne).

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}$$

**Exemple résolu :** $B = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}$, développement selon la 1re ligne $(1, 2, 0)$.

1. Coefficient $1$ : on barre ligne 1 et colonne 1, il reste $\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1 - 0 = 1$. Terme : $+1 \times 1 = 1$.
2. Coefficient $2$ : on barre ligne 1 et colonne 2, il reste $\begin{vmatrix} 0 & 3 \\ 1 & 1 \end{vmatrix} = 0 - 3 = -3$. Terme : $-2 \times (-3) = 6$.
3. Coefficient $0$ : le terme vaut $0$, pas besoin de calculer son mineur.
4. Total : $\det B = 1 + 6 + 0 = 7$.

### Règle de Sarrus (seulement pour les 3 × 3)

On additionne les produits des trois « diagonales descendantes » et on retire ceux des trois « diagonales montantes » :

$$\det = aei + bfg + cdh - ceg - afh - bdi$$

Sur $B$ : $1 \cdot 1 \cdot 1 + 2 \cdot 3 \cdot 1 + 0 - (0 + 1 \cdot 3 \cdot 0 + 2 \cdot 0 \cdot 1) = 1 + 6 = 7$ ✓. Les deux méthodes donnent toujours le même résultat : l'une sert à vérifier l'autre.

### Déterminant avec un paramètre

**Exemple résolu :** $C_t = \begin{pmatrix} t & 1 & 0 \\ 1 & t & 0 \\ 0 & 0 & 2 \end{pmatrix}$. On développe selon la **3e ligne** $(0, 0, 2)$, qui a deux zéros (signes de la 3e ligne : $+, -, +$) :

$$\det C_t = +2 \times \begin{vmatrix} t & 1 \\ 1 & t \end{vmatrix} = 2(t^2 - 1) = 2(t - 1)(t + 1)$$

Vérification avec $t = 0$ : $C_0 = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 2 \end{pmatrix}$, par Sarrus $0 + 0 + 0 - (0 + 0 + 1 \cdot 1 \cdot 2) = -2$, et la formule donne $2(0 - 1) = -2$ ✓.

> [!tip] À retenir
> Développe selon la ligne (ou la colonne) qui a **le plus de zéros**. Signes en damier : $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$. Avec un paramètre, **factorise** le résultat et teste-le sur une valeur simple.

> [!warning] Pièges
> - Oublier le signe $-$ du 2e terme : c'est l'erreur n° 1.
> - Mal barrer : le mineur de $b$ garde les colonnes 1 et 3.
> - Sarrus ne marche **que** pour les $3 \times 3$.

## 2. Inversibilité et colonnes liées

Pour une matrice carrée $A$, ces phrases disent **toutes la même chose** :

| | |
|---|---|
| $\det A \neq 0$ | $A$ est inversible |
| les colonnes de $A$ sont **libres** | le système $AX = B$ a **une seule** solution |

Et à l'inverse : $\det A = 0$ $\iff$ $A$ n'est pas inversible $\iff$ les colonnes sont **liées** (l'une s'écrit avec les autres).

**Exemple résolu :** pour quelles valeurs de $t$ la matrice $C_t$ ci-dessus est-elle inversible ?

1. $\det C_t = 2(t - 1)(t + 1)$.
2. Il s'annule pour $t = 1$ ou $t = -1$.
3. Donc $C_t$ est inversible pour tout $t \notin \{-1, 1\}$.
4. Pour $t = 1$ : $C_1 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$, les colonnes 1 et 2 sont **égales**, $C_1 - C_2 = \vec 0$ : famille liée, cohérent avec $\det C_1 = 0$.

> [!tip] À retenir
> Deux colonnes égales (ou proportionnelles) $\Rightarrow$ déterminant nul. « Pour quelles valeurs est-elle inversible ? » = résoudre $\det = 0$ et **exclure** ces valeurs.

> [!warning] Piège
> « Un carré est toujours positif » : positif **ou nul**. $(t - 3)^2$ s'annule en $t = 3$.

## 3. Résoudre un système par combinaisons de lignes

On remplace une ligne $L_i$ par $L_i - L_j$ (ou $L_i - kL_j$) pour faire disparaître des inconnues. Ces opérations ne changent pas les solutions.

**Exemple résolu :**

$$\begin{cases} x + y + z = 6 \\ x + 3y + z = 10 \\ x + y + 4z = 15 \end{cases}$$

1. Toutes les lignes commencent par $x + y$ : on soustrait $L_1$.
2. $L_2 - L_1$ : $2y = 4$, donc $y = 2$.
3. $L_3 - L_1$ : $3z = 9$, donc $z = 3$.
4. On revient à $L_1$ : $x = 6 - 2 - 3 = 1$.
5. **Vérification** dans les trois lignes : $1 + 2 + 3 = 6$ ✓, $1 + 6 + 3 = 10$ ✓, $1 + 2 + 12 = 15$ ✓.

Le déterminant de la matrice du système vaut ici $1 \times (12 - 1) - 1 \times (4 - 1) + 1 \times (1 - 3) = 11 - 3 - 2 = 6 \neq 0$ : la solution $(1, 2, 3)$ est bien **unique**.

> [!tip] À retenir
> Combine les lignes pour isoler une inconnue à la fois, puis remonte. Vérifie toujours ta solution dans **toutes** les équations. Déterminant non nul = solution unique.

## 4. Puissances de matrices et matrices nilpotentes

$A^n = A \times A \times \dots \times A$ ($n$ fois), avec la convention $A^0 = I$.

> [!warning] Le carré d'une matrice n'est pas le carré de ses coefficients
> $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}^2 = \begin{pmatrix} 1 + 6 & 2 + 8 \\ 3 + 12 & 6 + 16 \end{pmatrix} = \begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}$, et pas $\begin{pmatrix} 1 & 4 \\ 9 & 16 \end{pmatrix}$. On calcule toujours **ligne × colonne**.

Une matrice $N$ est **nilpotente** si une de ses puissances est la matrice nulle. Exemple typique : une matrice triangulaire avec des $0$ sur la diagonale, comme $N = \begin{pmatrix} 0 & 0 \\ 5 & 0 \end{pmatrix}$ :

$$N^2 = \begin{pmatrix} 0 & 0 \\ 5 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 5 & 0 \end{pmatrix} = \begin{pmatrix} 0 \times 0 + 0 \times 5 & 0 \\ 5 \times 0 + 0 \times 5 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$$

### Puissances de $I + N$ quand $N^2 = 0$ : récurrence

**Exemple résolu :** $B = I_2 + N = \begin{pmatrix} 1 & 0 \\ 5 & 1 \end{pmatrix}$. Montrons que $B^n = I_2 + nN$ pour tout $n \in \mathbb{N}$.

- **Propriété :** $\mathcal{P}(n)$ : « $B^n = I_2 + nN$ ».
- **Initialisation :** $B^0 = I_2 = I_2 + 0 \times N$. $\mathcal{P}(0)$ est vraie.
- **Hérédité :** on suppose $B^n = I_2 + nN$. Alors $B^{n+1} = B^n \times B = (I_2 + nN)(I_2 + N) = I_2 + N + nN + nN^2$. Comme $N^2 = 0$ : $B^{n+1} = I_2 + (n + 1)N$. $\mathcal{P}(n + 1)$ est vraie.
- **Conclusion :** pour tout $n \in \mathbb{N}$, $B^n = I_2 + nN = \begin{pmatrix} 1 & 0 \\ 5n & 1 \end{pmatrix}$.

Contrôle : $B^2 = \begin{pmatrix} 1 & 0 \\ 5 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 5 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 10 & 1 \end{pmatrix}$ ✓.

Et pour $n = -1$ ? $I_2 - N = \begin{pmatrix} 1 & 0 \\ -5 & 1 \end{pmatrix}$, et $(I_2 + N)(I_2 - N) = I_2 - N^2 = I_2$ : c'est bien $B^{-1}$. La formule marche encore, mais il faut le **vérifier à part** (la récurrence ne couvre que $n \geq 0$).

> [!tip] À retenir
> Si $N^2 = 0$, alors $(I + N)^n = I + nN$ : le coefficient hors diagonale grandit de façon **linéaire** ($n$ fois), pas exponentielle. Dans l'hérédité : $A^{n+1} = A^n \times A$, on remplace $A^n$ par l'hypothèse, puis on simplifie avec $N^2 = 0$.

## 5. Inverse d'une matrice 2 × 2

Si $ad - bc \neq 0$ :

$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$

On **échange** $a$ et $d$, on **change le signe** de $b$ et $c$, on **divise** par le déterminant.

**Exemple résolu :** $A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$.

1. $\det A = 3 \times 2 - 1 \times 5 = 1$.
2. $A^{-1} = \dfrac11\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.
3. Vérification : $AA^{-1} = \begin{pmatrix} 6 - 5 & -3 + 3 \\ 10 - 10 & -5 + 6 \end{pmatrix} = I_2$ ✓.

> [!warning] Pièges
> - L'inverse n'est **pas** la matrice des inverses $\frac1a, \frac1b\dots$
> - On change le signe de l'**anti-diagonale** ($b$ et $c$), pas de la diagonale.
> - Oublier de diviser par le déterminant quand il ne vaut pas $1$.

> [!tip] À retenir
> Échange, change les signes, divise, puis **vérifie** $AA^{-1} = I$.

## 6. Valeurs propres et vecteurs propres

Un vecteur $\vec v \neq \vec 0$ est un **vecteur propre** de $A$ s'il existe un nombre $\lambda$ (la **valeur propre**) tel que $A\vec v = \lambda\vec v$ : $A$ ne fait qu'étirer $\vec v$.

### Trouver les valeurs propres : le polynôme caractéristique

$\lambda$ est valeur propre $\iff \det(A - \lambda I) = 0$. Pour une $2 \times 2$ :

$$\det(A - \lambda I) = \lambda^2 - (\text{trace } A)\,\lambda + \det A$$

où la **trace** est la somme des coefficients diagonaux.

**Exemple résolu :** $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$.

1. $A - \lambda I = \begin{pmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{pmatrix}$.
2. $\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 1 \times 2 = 12 - 7\lambda + \lambda^2 - 2 = \lambda^2 - 7\lambda + 10$.
3. Deux nombres de somme $7$ et de produit $10$ : $2$ et $5$. Donc $(\lambda - 2)(\lambda - 5)$ : valeurs propres $2$ et $5$.
4. Contrôle : $2 + 5 = 7 =$ trace ($4 + 3$) ✓ ; $2 \times 5 = 10 = \det A$ ($12 - 2$) ✓.

### Trouver un vecteur propre

On résout $(A - \lambda I)\vec v = \vec 0$ : les deux lignes donnent la **même** équation (c'est normal, le déterminant est nul), on en garde une.

- $\lambda = 5$ : $A - 5I = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}$, équation $-x + y = 0$, donc $y = x$ : vecteur $(1, 1)$. Vérification : $A(1, 1) = (5, 5)$ ✓.
- $\lambda = 2$ : $A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$, équation $2x + y = 0$, donc $y = -2x$ : vecteur $(1, -2)$. Vérification : $A(1, -2) = (4 - 2, 2 - 6) = (2, -4)$ ✓.

> [!tip] À retenir
> Valeurs propres : racines de $\lambda^2 - (\text{trace})\lambda + \det$. Vecteur propre : une seule équation de $(A - \lambda I)\vec v = \vec 0$, on fixe une coordonnée et on déduit l'autre. Un vecteur propre n'est défini qu'**à un facteur près** : $(1, 1)$, $(2, 2)$, $(-3, -3)$ conviennent tous.

> [!warning] Pièges
> - Lire les valeurs propres sur la diagonale : ça ne marche **que** pour une matrice **triangulaire** (ou diagonale).
> - Oublier le « $- bc$ » dans le déterminant.
> - Pour $\lambda < 0$ : $A - (-1)I = A + I$, on **ajoute** sur la diagonale.

## 7. Diagonalisation : $A = PDP^{-1}$

$A$ est **diagonalisable** s'il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.

- Les **colonnes** de $P$ sont des vecteurs propres.
- La diagonale de $D$ contient les valeurs propres, **dans le même ordre**.
- Une $2 \times 2$ qui a **deux valeurs propres différentes** est toujours diagonalisable.

L'intérêt : $A^n = PD^nP^{-1}$, et $D^n$ s'obtient en élevant chaque coefficient diagonal à la puissance $n$.

**Exemple résolu (suite) :** avec $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$.

1. $P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$ (vecteur de $5$, puis de $2$), $D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}$.
2. $\det P = -2 - 1 = -3$, $P^{-1} = \dfrac{1}{-3}\begin{pmatrix} -2 & -1 \\ -1 & 1 \end{pmatrix} = \dfrac13\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$.
3. $PD^n = \begin{pmatrix} 5^n & 2^n \\ 5^n & -2 \cdot 2^n \end{pmatrix}$.
4. $A^n = PD^nP^{-1} = \dfrac13\begin{pmatrix} 2 \cdot 5^n + 2^n & 5^n - 2^n \\ 2 \cdot 5^n - 2 \cdot 2^n & 5^n + 2 \cdot 2^n \end{pmatrix}$.
5. Contrôle $n = 1$ : $\frac13\begin{pmatrix} 12 & 3 \\ 6 & 9 \end{pmatrix} = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} = A$ ✓. Contrôle $n = 0$ : $\frac13\begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix} = I_2$ ✓.

> [!tip] À retenir
> Vecteurs propres en **colonnes** de $P$, valeurs propres dans $D$ dans le même ordre. Contrôle la formule de $A^n$ avec $n = 0$ (doit donner $I$) et $n = 1$ (doit donner $A$).

## 8. Quand une matrice n'est pas diagonalisable

> [!tip] Critère
> Si $A$ n'a **qu'une seule** valeur propre $\lambda$ et que $A \neq \lambda I$, alors $A$ n'est **pas** diagonalisable.

**Pourquoi (raisonnement par l'absurde) :** supposons $A = PDP^{-1}$. La diagonale de $D$ ne contient que des valeurs propres, donc uniquement $\lambda$ : $D = \lambda I$. Alors $A = P(\lambda I)P^{-1} = \lambda PP^{-1} = \lambda I$. Contradiction avec $A \neq \lambda I$.

**Exemple résolu :** $A = \begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$.

1. $\det(A - \lambda I) = (3 - \lambda)^2$ : seule valeur propre $3$.
2. $A \neq 3I_2$ (il y a un $1$ en haut à droite).
3. Donc $A$ n'est pas diagonalisable.

À l'inverse, $3I_2 = \begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix}$ a aussi une seule valeur propre, mais elle est **déjà** diagonale.

> [!warning] Pièges
> - « Inversible donc diagonalisable » : faux, ce sont deux notions indépendantes ($A$ ci-dessus est inversible, $\det A = 9$).
> - « Triangulaire donc diagonalisable » : faux, triangulaire permet seulement de **lire** les valeurs propres.
> - « Une seule valeur propre donc pas diagonalisable » : il manque « et $A \neq \lambda I$ ».

### Rédiger un raisonnement par l'absurde

1. « Supposons par l'absurde que … » (le contraire de ce qu'on veut montrer).
2. On en tire des conséquences correctes.
3. On arrive à quelque chose de **faux** : « c'est une contradiction ».
4. « Donc … » (ce qu'on voulait montrer).

## 9. Matrice d'adjacence et nombre de chemins

Dans un réseau de $p$ sommets, la **matrice d'adjacence** $G$ a $G_{ij} = 1$ si $i$ et $j$ sont reliés, $0$ sinon. Propriété (admise) :

> [!tip] À retenir
> Le coefficient $(i, j)$ de $G^n$ est le **nombre de chemins de longueur $n$** (avec $n$ liaisons) qui vont de $i$ à $j$. La **puissance** est la longueur, le **coefficient** est le nombre de chemins.

**Exemple résolu :** trois machines en ligne, $1 - 2 - 3$ (1 relié à 2, 2 relié à 3, mais 1 et 3 non reliés).

$$G = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}, \qquad G^2 = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}$$

Calcul d'une case : $(G^2)_{22} = (1, 0, 1) \cdot (1, 0, 1) = 1 + 0 + 1 = 2$.

Lecture :

- $(G^2)_{22} = 2$ : deux allers-retours depuis 2, $2 \to 1 \to 2$ et $2 \to 3 \to 2$.
- $(G^2)_{13} = 1$ : un seul chemin de longueur 2 de 1 à 3, $1 \to 2 \to 3$.
- $(G^2)_{12} = 0$ : impossible d'aller de 1 à 2 en exactement deux pas (on ne peut pas rester sur place).

> [!warning] Piège
> La diagonale de $G$ est nulle (un sommet n'est pas relié à lui-même), mais celle de $G^2$ ne l'est pas : elle compte les allers-retours.

## 10. Inverse et puissances grâce à une relation polynomiale

Si une matrice vérifie une relation comme $A^2 = aA + bI$, on peut :

- calculer **toutes ses puissances** sans produit de matrices : on multiplie par $A$ et on remplace $A^2$ chaque fois qu'il apparaît ;
- trouver son **inverse** (si $b \neq 0$) : $A^2 - aA = bI$, donc $A(A - aI) = bI$, donc $A \times \frac1b(A - aI) = I$ et $A^{-1} = \frac1b(A - aI)$.

**Exemple résolu :** $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$.

1. $A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}$ et $3A - 2I = \begin{pmatrix} 3 - 2 & 3 \\ 0 & 6 - 2 \end{pmatrix} = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}$ : donc $A^2 = 3A - 2I$.
2. Puissance suivante : $A^3 = A \times A^2 = 3A^2 - 2A = 3(3A - 2I) - 2A = 7A - 6I$.
3. Inverse : $A^2 - 3A = -2I$, donc $A(A - 3I) = -2I$, donc $A \times \left(-\frac12(A - 3I)\right) = I$, soit $A^{-1} = \frac12(3I - A) = \frac12\begin{pmatrix} 2 & -1 \\ 0 & 1 \end{pmatrix}$.
4. Vérification : $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} \times \frac12\begin{pmatrix} 2 & -1 \\ 0 & 1 \end{pmatrix} = \frac12\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = I_2$ ✓.

> [!warning] Piège
> On écrit $A(A - 3I)$, jamais $A(A - 3)$ : on ne soustrait pas un nombre à une matrice.

> [!tip] À retenir
> Relation $A^2 = aA + bI$ : on isole $I$ d'un côté, on factorise par $A$ de l'autre, et ce qui reste dans la parenthèse (divisé par $b$) est $A^{-1}$.

## 11. Évolution $X_{n+1} = MX_n$ et chaînes de Markov

Beaucoup de situations (populations, migrations, trafic) s'écrivent : « l'état de l'année $n + 1$ dépend de l'état de l'année $n$ ». On range l'état dans un vecteur $X_n$ et on écrit $X_{n+1} = MX_n$. Alors $X_n = M^nX_0$.

### Écrire la matrice à partir d'un texte

Pour **chaque** catégorie de l'année $n + 1$, on écrit d'où viennent ses membres (ceux qui restent + ceux qui arrivent). La ligne $i$ de $M$ contient les coefficients de la catégorie $i$.

**Exemple résolu :** deux opérateurs téléphoniques A et B. Chaque mois, $30\ \%$ des clients de A passent chez B et $10\ \%$ des clients de B passent chez A. On note $a_n$ et $b_n$ les parts de marché, $X_0 = (1, 0)$.

- Clients de A le mois $n + 1$ : ceux qui restent ($70\ \%$ de A) + ceux qui arrivent ($10\ \%$ de B) : $a_{n+1} = 0{,}7\,a_n + 0{,}1\,b_n$.
- Clients de B : $b_{n+1} = 0{,}3\,a_n + 0{,}9\,b_n$.

$$M = \begin{pmatrix} 0{,}7 & 0{,}1 \\ 0{,}3 & 0{,}9 \end{pmatrix}$$

Chaque **colonne** a pour somme $1$ : personne ne disparaît, c'est une **chaîne de Markov**. Une telle matrice a toujours $1$ comme valeur propre.

### Calculer $X_n = PD^nP^{-1}X_0$

1. **Valeurs propres :** trace $1{,}6$, déterminant $0{,}63 - 0{,}03 = 0{,}6$. $\lambda^2 - 1{,}6\lambda + 0{,}6 = (\lambda - 1)(\lambda - 0{,}6)$ : valeurs propres $1$ et $0{,}6$.
2. **Vecteurs propres :** $\lambda = 1$ : $-0{,}3x + 0{,}1y = 0$, $y = 3x$, vecteur $(1, 3)$. $\lambda = 0{,}6$ : $0{,}1x + 0{,}1y = 0$, vecteur $(1, -1)$.
3. $P = \begin{pmatrix} 1 & 1 \\ 3 & -1 \end{pmatrix}$, $\det P = -1 - 3 = -4$, $P^{-1} = \dfrac{1}{-4}\begin{pmatrix} -1 & -1 \\ -3 & 1 \end{pmatrix} = \dfrac14\begin{pmatrix} 1 & 1 \\ 3 & -1 \end{pmatrix}$.
4. **D'abord le vecteur :** $P^{-1}X_0 = \frac14(1, 3) = \left(\frac14, \frac34\right)$.
5. On multiplie chaque coordonnée par la puissance de sa valeur propre : $\left(\frac14 \cdot 1^n,\ \frac34 \cdot 0{,}6^n\right)$.
6. On applique $P$ : $X_n = \frac14\begin{pmatrix} 1 \\ 3 \end{pmatrix} + \frac34\,0{,}6^n\begin{pmatrix} 1 \\ -1 \end{pmatrix}$, soit

$$a_n = \frac14 + \frac34\,0{,}6^n, \qquad b_n = \frac34 - \frac34\,0{,}6^n$$

7. Contrôles : $a_0 = 1$, $b_0 = 0$ ✓ ; $a_1 = 0{,}25 + 0{,}45 = 0{,}7$ et $MX_0 = (0{,}7;\ 0{,}3)$ ✓ ; $a_n + b_n = 1$ ✓.

> [!tip] À retenir
> $X_n = \alpha\,\lambda_1^n\,\vec v_1 + \beta\,\lambda_2^n\,\vec v_2$ avec $(\alpha, \beta) = P^{-1}X_0$. Calcule $P^{-1}X_0$ **en premier** : on ne manipule que des vecteurs. Vérifie $n = 0$ et $n = 1$.

> [!warning] Pièges
> - Mettre ceux qui **partent** au lieu de ceux qui **restent** sur la diagonale.
> - Échanger lignes et colonnes (on obtient la transposée).
> - Calculer $PD^nP^{-1}$ en entier : long et source d'erreurs.

## 12. État stationnaire et comportement à long terme

### État stationnaire

Un état $X$ est **stationnaire** si $MX = X$ : c'est un vecteur propre pour la valeur propre $1$. Pour une répartition, on le choisit avec une somme de coordonnées égale à $1$.

**Exemple (suite) :** $0{,}6^n \to 0$, donc $X_n \to \left(\frac14, \frac34\right)$. Vérification : $M\left(\frac14, \frac34\right) = \left(0{,}175 + 0{,}075;\ 0{,}075 + 0{,}675\right) = (0{,}25;\ 0{,}75)$ ✓. C'est le vecteur propre $(1, 3)$ divisé par $1 + 3 = 4$.

### C'est la plus grande valeur propre qui décide

Avec $X_n = \alpha\,\lambda_1^n\,\vec v_1 + \beta\,\lambda_2^n\,\vec v_2$ et $|\lambda_1| > |\lambda_2|$, le terme en $\lambda_1^n$ finit par écraser l'autre.

| Plus grande $\lvert\lambda\rvert$ | Ce qui se passe |
|---|---|
| $< 1$ | tout tend vers $\vec 0$ (extinction) |
| $= 1$ (avec $\lambda = 1$) | stabilisation vers un état stationnaire |
| $> 1$ | croissance exponentielle |

Les autres termes : si $|\lambda_2| < 1$, $\lambda_2^n \to 0$ (le terme disparaît) ; si $\lambda_2 < 0$, $\lambda_2^n$ change de signe à chaque étape (**oscillation**) ; si $\lambda_2 = 1$, le terme reste constant (une quantité **conservée**).

**Exemple résolu :** $x_n = 3 \cdot 2^n + 5(-1)^n$ et $y_n = 3 \cdot 2^n - 5(-1)^n$ (valeurs propres $2$ et $-1$, vecteurs propres $(1, 1)$ et $(1, -1)$).

1. La valeur propre dominante est $2$ : $x_n$ et $y_n \to +\infty$, à peu près doublés chaque étape.
2. Le terme en $(-1)^n$ oscille ($\pm 5$) mais devient négligeable.
3. Rapport : on divise par $2^n$, $\dfrac{x_n}{y_n} = \dfrac{3 + 5\left(-\frac12\right)^n}{3 - 5\left(-\frac12\right)^n} \to \dfrac33 = 1$ : la direction du vecteur propre dominant $(1, 1)$.
4. Écart : $x_n - y_n = 10(-1)^n$, qui reste borné.

> [!tip] À retenir
> La valeur propre de plus grande **valeur absolue** donne la vitesse (extinction, stabilité, croissance) ; son **vecteur propre** donne la répartition limite (le rapport des coordonnées tend vers celui du vecteur propre). Pour une limite de rapport, divise en haut et en bas par le terme dominant.

## 13. Ce qu'il faut savoir faire à l'examen

| On te demande… | Méthode |
|---|---|
| Un déterminant $3 \times 3$ | Développer selon la ligne qui a le plus de zéros (signes $+, -, +$), vérifier par Sarrus |
| Pour quelles valeurs c'est inversible | Résoudre $\det = 0$, exclure ces valeurs |
| Commenter des colonnes quand $\det = 0$ | Trouver la relation de dépendance (colonnes égales, proportionnelles…) |
| Résoudre un système | $L_i - L_j$ pour isoler les inconnues, puis vérifier dans toutes les lignes |
| $A^n$ avec $N^2 = 0$ | $A = I + N$, récurrence : $A^n = I + nN$ |
| L'inverse d'une $2 \times 2$ | Échanger, changer les signes, diviser par $ad - bc$, vérifier $AA^{-1} = I$ |
| Les valeurs propres | $\lambda^2 - (\text{trace})\lambda + \det = 0$ ; contrôle somme et produit |
| Un vecteur propre | Une ligne de $(A - \lambda I)\vec v = \vec 0$ ; vérifier $A\vec v = \lambda\vec v$ |
| Diagonaliser | $P$ = vecteurs propres en colonnes, $D$ = valeurs propres dans le même ordre, $P^{-1}$ par la formule $2 \times 2$ |
| Montrer « non diagonalisable » | Une seule valeur propre $\lambda$ et $A \neq \lambda I$, par l'absurde |
| Compter des chemins | Coefficient $(i, j)$ de $G^n$ |
| $G^3$ ou $G^{-1}$ avec $G^2 = aG + bI$ | Multiplier par $G$ et remplacer $G^2$ ; factoriser $G(G - aI) = bI$ |
| Mettre un texte en équations | Pour chaque catégorie : ceux qui restent + ceux qui arrivent ; une ligne par catégorie |
| $X_n$ | $P^{-1}X_0$ d'abord, puis puissances des valeurs propres, puis $P$ ; vérifier $n = 0$ et $n = 1$ |
| Long terme, état stationnaire | Plus grande $\lvert\lambda\rvert$ ; état stationnaire = vecteur propre de $1$ (somme $1$) ; vérifier $MX = X$ |

> [!tip] À retenir (corrigé du prof)
> Pour une évolution $X_{n+1} = MX_n$ : on diagonalise $M$, on calcule $X_n = PD^nP^{-1}X_0$ en appliquant d'abord $P^{-1}$ au vecteur, et c'est la plus grande valeur propre (en valeur absolue) qui gouverne le comportement à long terme.
