# Synthèse du module et formulaire

> [!info] Pourquoi ce chapitre ?
> La séance 7 relie entre elles les six séances du module : d'une dérivée à la PCA, tout se tient. Ce chapitre donne le **fil rouge**, les **ponts** entre les séances, puis le **formulaire complet** de révision (le document distribué par le prof), avec un exemple résolu pour chaque idée transversale.

## 1. Le fil rouge, en une phrase

Une **fonction** se dérive (séance 1) ; un **vecteur** vit dans un espace structuré par des bases (séance 2) ; une **matrice** transforme ces vecteurs (séance 3) ; un **système linéaire** inverse cette transformation (séance 4) ; les **valeurs propres** révèlent les directions privilégiées d'une matrice (séance 5) ; la **PCA** exploite tout cela pour résumer des données (séance 6).

| Séances | Contenu | Pont vers la suite |
|---|---|---|
| 1 et 2 : fondations | Continuité, dérivées, primitives, intégrales ; combinaison linéaire, famille libre ou liée, base, dimension | Une colonne redondante = famille liée |
| 3 et 4 : calcul matriciel | Produit (non commutatif), transposée ; déterminant, inverse, pivot, Cramer | $\det(A) = 0 \iff$ colonnes liées $\iff$ pas de solution unique |
| 5 et 6 : réduction | Valeurs et vecteurs propres, $A = PDP^{-1}$ ; PCA, SVD | La PCA n'est qu'une diagonalisation de la matrice de covariance |

**À retenir :** chaque séance s'appuie sur la précédente ; la PCA est le point d'arrivée.

## 2. Trois idées transversales

### Idée 1 : réduire pour simplifier

Diagonaliser une matrice, triangulariser un système par le pivot, réduire la dimension par la PCA : à chaque fois, on ramène un problème compliqué à une forme plus simple à manipuler.

### Idée 2 : la redondance a plusieurs visages

Famille **liée** (séance 2), **déterminant nul** (séance 4), **valeur propre nulle** (séance 5) : trois symptômes du même phénomène. La matrice « écrase » l'espace dans une direction et perd de l'information.

**Exemple résolu** (exercices 2 et 3 de la fiche) : $\vec u = (2, 1)$ et $\vec v = (6, 3)$.

1. **Famille liée** : $\vec v = 3\vec u$ (on vérifie : $3 \times 2 = 6$ et $3 \times 1 = 3$). Donc $(\vec u, \vec v)$ est liée.
2. **Déterminant nul** : la matrice $A = \begin{pmatrix} 2 & 6 \\ 1 & 3 \end{pmatrix}$ (colonnes $\vec u$ et $\vec v$) a $\det(A) = 2 \times 3 - 6 \times 1 = 0$.
3. **Système redondant** : $2x + y = 5$ et $6x + 3y = 15$ ont les coefficients $(2, 1)$ et $(6, 3)$. Le pivot $L_2 \leftarrow L_2 - 3L_1$ donne $(6 - 6)x + (3 - 3)y = 15 - 15$, soit $0 = 0$ : une **infinité** de solutions. En posant $x = t$, la 1re équation donne $y = 5 - 2t$.
4. **Valeur propre nulle** : $\det(A - \lambda I)$ pris en $\lambda = 0$ vaut $\det(A) = 0$, donc $0$ est valeur propre de $A$.

> [!tip] Pourquoi $\det(A) = 0$ veut dire « $0$ est valeur propre »
> Les valeurs propres sont les $\lambda$ tels que $\det(A - \lambda I) = 0$. En $\lambda = 0$ : $\det(A - 0 \times I) = \det(A)$. Donc $\det(A) = 0$ **exactement** quand $0$ est valeur propre.

**À retenir :** colonnes liées $\iff$ $\det = 0$ $\iff$ $0$ valeur propre $\iff$ système sans solution unique (une infinité ou aucune, selon le second membre).

### Idée 3 : admettre pour se concentrer sur l'usage

On a admis beaucoup de résultats (diagonalisation, SVD, lien PCA et vecteurs propres) : l'objectif est de savoir les **utiliser**, pas de les redémontrer.

## 3. Un exemple qui mélange plusieurs séances

**Exemple résolu** (exercice 1 de la fiche) : une trajectoire $\vec p(t) = (t^2, \sin t)$.

1. Position à $t = 0$ : $(0^2, \sin 0) = (0, 0)$.
2. Position à $t = \frac{\pi}{2}$ : $\left(\frac{\pi^2}{4}, \sin\frac{\pi}{2}\right) = \left(\frac{\pi^2}{4}, 1\right)$.
3. Vitesse : on **dérive chaque coordonnée séparément** : $\vec p\,'(t) = (2t, \cos t)$.
4. Vitesse à $t = 0$ : $(0, \cos 0) = (0, 1)$.

**Exemple résolu** (exercice 4) : $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ et $\vec x = (2, 5)$.

1. $A\vec x = (3 \times 2,\ 1 \times 5) = (6, 5)$.
2. $A$ est diagonale : valeurs propres $3$ et $1$, de vecteurs propres $(1, 0)$ et $(0, 1)$.
3. $\vec x$ est-il propre ? Il faudrait un même $\lambda$ avec $6 = 2\lambda$ et $5 = 5\lambda$, soit $\lambda = 3$ et $\lambda = 1$ : impossible. $\vec x$ mélange les deux directions propres, ce n'en est pas une.

**Exemple résolu** (exercice 5) : une matrice de covariance **diagonale** de valeurs propres $6$ ; $3$ ; $0{,}8$ ; $0{,}2$.

1. Diagonale = toutes les covariances (hors diagonale) sont nulles : les 4 variables ne sont **pas corrélées**.
2. Variance totale : $6 + 3 + 0{,}8 + 0{,}2 = 10$.
3. Deux premières composantes : $\frac{6 + 3}{10} = 90\,\%$ ; en gardant 2 dimensions, on perd $10\,\%$ de l'information.

**À retenir :** pour un vecteur de fonctions, on dérive coordonnée par coordonnée ; pour tester un vecteur propre, on cherche **un seul** $\lambda$ commun.

## 4. Formulaire : fonctions

| Notion | À savoir |
|---|---|
| Continuité | Pas de saut : on trace sans lever le crayon |
| Dérivabilité | Tangente bien définie ; dérivable $\Rightarrow$ continue (réciproque fausse : $\lvert x \rvert$ en 0) |
| Produit | $(uv)' = u'v + uv'$ |
| Quotient | $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ |
| Composée | $(u \circ v)' = v' \times u'(v)$ |
| Usuelles | $(x^n)' = nx^{n-1}$, $(e^x)' = e^x$, $(\ln x)' = \frac{1}{x}$ ($x > 0$) |
| Trigonométrie | $(\sin)' = \cos$, $(\cos)' = -\sin$, $(\tan)' = 1 + \tan^2 = \frac{1}{\cos^2}$ |
| Composées usuelles | $(e^u)' = u'e^u$, $(\ln u)' = \frac{u'}{u}$, $(\sin u)' = u'\cos u$, $(\cos u)' = -u'\sin u$ |

Valeurs : $\sin 0 = 0$, $\cos 0 = 1$, $\sin\frac{\pi}{2} = 1$, $\cos\frac{\pi}{2} = 0$. $\sin$ et $\cos$ sont définies sur $\mathbb{R}$, à valeurs dans $[-1, 1]$, de période $2\pi$ ; $\tan = \frac{\sin}{\cos}$ n'est pas définie en $\frac{\pi}{2} + k\pi$.

**Primitives** ($F' = f$, à une constante près) :

| $f$ | $F$ |
|---|---|
| $x^n$ ($n \neq -1$) | $\frac{x^{n+1}}{n + 1}$ |
| $e^x$ | $e^x$ |
| $\frac{1}{x}$ ($x > 0$) | $\ln x$ |
| $\sin x$ | $-\cos x$ |
| $\cos x$ | $\sin x$ |

$\int_a^b f(x)\,dx = F(b) - F(a)$ (aire algébrique sous la courbe) ; linéarité : $\int (\alpha f + \beta g) = \alpha \int f + \beta \int g$.

## 5. Formulaire : espaces vectoriels

- Combinaison linéaire : $\lambda_1\vec v_1 + \dots + \lambda_k\vec v_k$.
- **Libre** : $\sum \lambda_i\vec v_i = \vec 0 \Rightarrow$ tous les $\lambda_i = 0$ ; sinon **liée** (un vecteur est combinaison des autres).
- **Génératrice** : tout vecteur de l'espace est combinaison linéaire de la famille.
- **Base** = libre + génératrice ; les coordonnées dans une base sont uniques.
- **Dimension** = nombre de vecteurs d'une base ; $\dim \mathbb{R}^n = n$.
- Dans $\mathbb{R}^n$ : libre $\Rightarrow$ au plus $n$ vecteurs ; génératrice $\Rightarrow$ au moins $n$ ; $n$ vecteurs libres = une base.
- **Sous-espace** : contient $\vec 0$ et stable par combinaison linéaire (droites et plans **passant par l'origine**).
- Hyperplan $a_1x_1 + \dots + a_nx_n = 0$ : dimension $n - 1$. Base d'un plan : exprimer une variable en fonction des autres, par exemple $z = x + y$ donne $(x, y, z) = x(1, 0, 1) + y(0, 1, 1)$.

## 6. Formulaire : matrices et applications linéaires

- Tailles : $(m \times n)(n \times p) = (m \times p)$ ; $(AB)_{ij} = \sum_{k=1}^n a_{ik}b_{kj}$.
- **Non commutatif** : en général $AB \neq BA$.
- Identité : $AI_n = I_nA = A$ ; transposée : $(A^T)_{ij} = a_{ji}$.
- $f$ linéaire : $f(\vec u + \vec v) = f(\vec u) + f(\vec v)$ et $f(\lambda\vec u) = \lambda f(\vec u)$, donc $f(\vec 0) = \vec 0$.
- Matrice de $f$ : ses **colonnes** sont les images $f(\vec e_1), \dots, f(\vec e_n)$. Autre base $\Rightarrow$ autre matrice (même application).
- Composition : $f$ de matrice $A$, $g$ de matrice $B$ $\Rightarrow$ $g \circ f$ a pour matrice $BA$ (on applique $f$ d'abord, donc $A$ est à droite).

## 7. Formulaire : déterminant, inverse, systèmes

- $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$.
- Cofacteurs (ligne $i$) : $\det A = \sum_j (-1)^{i+j}a_{ij}M_{ij}$, $M_{ij}$ = déterminant sans la ligne $i$ ni la colonne $j$ ; signes en damier $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$ ; développer selon la ligne ou colonne la plus riche en $0$.
- **Sarrus** ($3 \times 3$ uniquement) : $aei + bfg + cdh - ceg - bdi - afh$.
- Triangulaire : produit des termes diagonaux. $\det(AB) = \det A \det B$ ; $\det(A^T) = \det A$.
- Échanger deux lignes change le signe ; $L_i \leftarrow L_i + \alpha L_j$ ne change rien.
- $A$ inversible $\iff \det A \neq 0 \iff$ colonnes libres ; $AA^{-1} = A^{-1}A = I$.
- $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
- **Pivot** : $L_i \leftarrow L_i - \alpha L_j$ jusqu'à une forme triangulaire, puis remontée.

| Après le pivot | Conclusion |
|---|---|
| Triangulaire complet | Solution unique |
| Une ligne $0 = 0$ | Infinité de solutions |
| Une ligne $0 = c$ avec $c \neq 0$ | Aucune solution |

- **Cramer** ($\Delta = \det A \neq 0$) : $x = \frac{\Delta_x}{\Delta}$, $y = \frac{\Delta_y}{\Delta}$, où $\Delta_x$ remplace la colonne de $x$ par le second membre.

## 8. Formulaire : valeurs propres, PCA, SVD

- $A\vec v = \lambda\vec v$ avec $\vec v \neq \vec 0$ : $\vec v$ est mis à l'échelle, pas tourné.
- Valeurs propres : racines de $\det(A - \lambda I) = 0$ ; vecteurs propres : résoudre $(A - \lambda I)\vec v = \vec 0$ (définis à un facteur près).
- $n$ vecteurs propres formant une base : $A = PDP^{-1}$ ($P$ : vecteurs propres en colonnes ; $D$ : valeurs propres dans le même ordre) ; $A^n = PD^nP^{-1}$.
- Blocs : $\begin{pmatrix} A & B \\ C & D \end{pmatrix}\begin{pmatrix} E \\ F \end{pmatrix} = \begin{pmatrix} AE + BF \\ CE + DF \end{pmatrix}$. Non diagonalisable : $A = PTP^{-1}$, $T$ triangulaire.
- **PCA** : centrer ; $\Sigma = \frac{1}{n-1}X_c^TX_c$ ; diagonaliser ; part de $\vec u_i$ = $\frac{\lambda_i}{\lambda_1 + \dots + \lambda_n}$ ; projeter $z = \vec p \cdot \vec u_1$ (et $\text{Var}(z) = \lambda_1$). Choix de $k$ : variance cumulée (90 à 95 %) ou règle du coude.
- **SVD** : toute matrice $X = U\Sigma V^T$ ; données centrées : colonnes de $V$ = vecteurs propres de la covariance, $\sigma_i^2 = (n - 1)\lambda_i$.

## 9. Pièges classiques

> [!warning] Les erreurs qui coûtent des points
> - $AB \neq BA$ en général ; $\det(A + B) \neq \det A + \det B$.
> - Sarrus ne marche qu'en $3 \times 3$.
> - $(u \circ v)' = v' \times u'(v)$, **pas** $u' \times v'$.
> - Un vecteur propre n'est **jamais** nul (une valeur propre peut l'être).
> - Une matrice dépend de la base choisie.
> - Projection PCA : $\vec u_1$ doit être de norme 1.

**Exemple résolu** ($\det(A + B) \neq \det A + \det B$) : $A = B = I_2$. $\det A + \det B = 1 + 1 = 2$, mais $A + B = 2I_2$ et $\det(2I_2) = 2 \times 2 = 4$.

**Exemple résolu** (composée) : $f(x) = \sin(5x^2)$, avec $u = \sin$ et $v(x) = 5x^2$. $v'(x) = 10x$ et $u'(v(x)) = \cos(5x^2)$, donc $f'(x) = 10x\cos(5x^2)$. L'erreur « $u' \times v'$ » donnerait $\cos(x) \times 10x$, sans le $5x^2$ dans le cosinus.

## 10. Repères IABD

| Outil | Usage en IA et big data |
|---|---|
| Dérivées | Descente de gradient |
| Intégrales | Quantités cumulées |
| Famille liée | Variables redondantes (multicolinéarité) |
| Matrices | Jeux de données, graphes (adjacence), matrice de confusion, couche dense $\vec y = W\vec x + \vec b$ |
| Systèmes | Contraintes métier (incompatibles ou redondantes) |
| Valeurs propres | Processus itératifs $\vec x_{n+1} = A\vec x_n$ |
| PCA et SVD | Réduction de dimension, compression, visualisation |

## À retenir

- Fil rouge : fonction, vecteur, matrice, système, valeurs propres, PCA.
- Redondance = famille liée = $\det = 0$ = valeur propre nulle = pas de solution unique.
- Réduire pour simplifier : pivot, diagonalisation, PCA.
- Le formulaire ci-dessus suffit pour tout l'examen : apprends surtout les pièges.
