# PCA et SVD

> [!info] Pourquoi ce chapitre ?
> C'est l'aboutissement du module. La **PCA** (*Principal Component Analysis*, analyse en composantes principales) prend des données à beaucoup de variables et les résume avec **peu** de nouvelles variables, en perdant le moins d'information possible. Elle réutilise tout : vecteurs et familles liées (séance 2), produit matriciel et transposée (séance 3), déterminant (séance 4), valeurs et vecteurs propres (séance 5).

## 0. Rappels utiles

**Moyenne** d'une colonne de $n$ nombres : on additionne tout, on divise par $n$. Exemple : $\bar x = \frac{1 + 2 + 3 + 4 + 5}{5} = 3$.

**Valeurs propres d'une matrice $2 \times 2$** : on résout $\det(A - \lambda I) = 0$, c'est-à-dire on retire $\lambda$ **sur la diagonale** puis on calcule $ad - bc$.

**Produit scalaire** de deux vecteurs : on multiplie coordonnée par coordonnée, puis on additionne : $(a, b) \cdot (c, d) = ac + bd$.

**Norme** (longueur) : $\|(a, b)\| = \sqrt{a^2 + b^2}$. Un vecteur de norme 1 est dit **unitaire** (ou normalisé). Pour normaliser $(1, 1)$, on le divise par sa norme $\sqrt 2$ : $\frac{1}{\sqrt 2}(1, 1)$.

**À retenir :** moyenne, $\det(A - \lambda I) = 0$, produit scalaire et norme : ce sont les quatre seuls calculs de la PCA.

## 1. Pourquoi réduire la dimension ?

Un jeu de données a souvent des dizaines de variables (colonnes), presque toujours **corrélées** entre elles : elles ne sont jamais parfaitement indépendantes. En séance 2, des colonnes exactement redondantes formaient une **famille liée** : les données vivaient dans un sous-espace plus petit. La PCA va plus loin : même sans relation exacte, elle cherche un petit nombre $k$ (bien plus petit que $n$) de **nouvelles directions** qui capturent **l'essentiel** de l'information.

Deux façons équivalentes de dire ce qu'on cherche (résultat admis) :

- les directions qui **maximisent la variance** des données projetées (le nuage y est le plus étalé) ;
- les directions qui **minimisent l'erreur de reconstruction** (distance entre un point et son projeté).

> [!info] Résultat clé (admis, sans démonstration)
> Ces directions optimales sont exactement les **vecteurs propres de la matrice de covariance** des données, rangés par **valeur propre décroissante**.

**À retenir :** PCA = diagonaliser la matrice de covariance et garder les directions aux plus grandes valeurs propres.

## 2. Les cinq étapes de la PCA

1. **Centrer** : retirer à chaque colonne sa moyenne.
2. **Covariance** : calculer la matrice de covariance $\Sigma$.
3. **Diagonaliser** $\Sigma$ : valeurs propres $\lambda_i$ et vecteurs propres unitaires $\vec u_i$.
4. **Trier** les valeurs propres par ordre décroissant : chacune mesure la variance expliquée par sa direction.
5. **Projeter** chaque point sur les $k$ premiers vecteurs propres (les **composantes principales**).

On suit ces étapes sur l'exemple du cours : 5 points $(1, 2)$, $(2, 1)$, $(3, 4)$, $(4, 3)$, $(5, 5)$.

![Les 5 points de départ, dans le plan (x, y)](images/donnees-depart.webp "Le nuage de points de l'exemple : il monte en diagonale")

## 3. Étape 1 : centrer les données

On soustrait la moyenne de chaque colonne, pour que le nuage soit centré en $\vec 0$ : la PCA cherche des **directions**, pas une position.

$$X_{\text{centré}} = X - \bar X$$

**Exemple résolu :**

1. $\bar x = \frac{1 + 2 + 3 + 4 + 5}{5} = \frac{15}{5} = 3$.
2. $\bar y = \frac{2 + 1 + 4 + 3 + 5}{5} = \frac{15}{5} = 3$.
3. On retire 3 à chaque $x$ et 3 à chaque $y$ :

| Point | $x$ | $y$ | $x - \bar x$ | $y - \bar y$ |
|---|---|---|---|---|
| 1 | 1 | 2 | $-2$ | $-1$ |
| 2 | 2 | 1 | $-1$ | $-2$ |
| 3 | 3 | 4 | $0$ | $1$ |
| 4 | 4 | 3 | $1$ | $0$ |
| 5 | 5 | 5 | $2$ | $2$ |

Vérification : chaque colonne centrée a une somme nulle ($-2 - 1 + 0 + 1 + 2 = 0$).

**À retenir :** après centrage, la somme de chaque colonne vaut 0 ; si ce n'est pas le cas, la moyenne est fausse.

## 4. Étape 2 : la matrice de covariance

Pour des données centrées (une ligne par point, $n$ points) :

$$\Sigma = \frac{1}{n - 1} X_{\text{centré}}^T X_{\text{centré}}$$

En pratique, avec deux variables $x$ et $y$ (déjà centrées) :

- $\text{Var}(x) = \dfrac{\text{somme des } x^2}{n - 1}$ (sur la diagonale) ;
- $\text{Var}(y) = \dfrac{\text{somme des } y^2}{n - 1}$ (sur la diagonale) ;
- $\text{Cov}(x, y) = \dfrac{\text{somme des produits } x \times y}{n - 1}$ (hors de la diagonale, aux deux places).

$$\Sigma = \begin{pmatrix} \text{Var}(x) & \text{Cov}(x, y) \\ \text{Cov}(x, y) & \text{Var}(y) \end{pmatrix}$$

La covariance mesure si les deux variables **varient ensemble** : positive si elles montent ensemble, négative si l'une descend quand l'autre monte, proche de 0 si elles n'ont pas de lien linéaire. $\Sigma$ est toujours **symétrique**.

**Exemple résolu** ($n = 5$, donc on divise par $n - 1 = 4$) :

| Point centré | $x^2$ | $y^2$ | $x \times y$ |
|---|---|---|---|
| $(-2, -1)$ | 4 | 1 | 2 |
| $(-1, -2)$ | 1 | 4 | 2 |
| $(0, 1)$ | 0 | 1 | 0 |
| $(1, 0)$ | 1 | 0 | 0 |
| $(2, 2)$ | 4 | 4 | 4 |
| **Somme** | **10** | **10** | **8** |

$\text{Var}(x) = \frac{10}{4} = 2{,}5$, $\text{Var}(y) = \frac{10}{4} = 2{,}5$, $\text{Cov}(x, y) = \frac{8}{4} = 2$.

$$\Sigma = \begin{pmatrix} 2{,}5 & 2 \\ 2 & 2{,}5 \end{pmatrix}$$

Lecture : même variance pour $x$ et $y$, et une covariance positive assez forte : les deux variables augmentent globalement ensemble, comme le montre le nuage allongé en diagonale.

> [!warning] Diviser par $n - 1$, pas par $n$
> Le cours divise par $n - 1$ (ici 4, pas 5). Diviser par 5 donnerait $\text{Var}(x) = 2$ : faux pour cet exercice.

> [!tip] La force du lien : la corrélation
> Le coefficient de corrélation $r = \frac{\text{Cov}(x, y)}{\sqrt{\text{Var}(x)\,\text{Var}(y)}}$ est toujours entre $-1$ et $1$. Ici $r = \frac{2}{2{,}5} = 0{,}8$ : lien fort. Plus $|r|$ est proche de 1, plus une seule direction résume bien le nuage.

**À retenir :** variances sur la diagonale, covariance hors diagonale, tout divisé par $n - 1$.

## 5. Étape 3 : valeurs propres et vecteurs propres de $\Sigma$

On applique la séance 5 à $\Sigma$.

**Exemple résolu :**

1. $\det(\Sigma - \lambda I) = \begin{vmatrix} 2{,}5 - \lambda & 2 \\ 2 & 2{,}5 - \lambda \end{vmatrix} = (2{,}5 - \lambda)^2 - 4 = 0$.
2. Donc $(2{,}5 - \lambda)^2 = 4$, soit $2{,}5 - \lambda = 2$ ou $2{,}5 - \lambda = -2$.
3. $\lambda_1 = 4{,}5$ et $\lambda_2 = 0{,}5$.
4. Pour $\lambda_1 = 4{,}5$ : $\Sigma - 4{,}5 I = \begin{pmatrix} -2 & 2 \\ 2 & -2 \end{pmatrix}$ donne $-2v_1 + 2v_2 = 0$, donc $v_1 = v_2$ : direction $(1, 1)$, normalisée $\vec u_1 = \frac{1}{\sqrt 2}(1, 1)$ (diagonale montante).
5. Pour $\lambda_2 = 0{,}5$ : $\Sigma - 0{,}5 I = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$ donne $v_1 = -v_2$ : $\vec u_2 = \frac{1}{\sqrt 2}(1, -1)$ (diagonale descendante, perpendiculaire à $\vec u_1$).

> [!tip] Raccourci pour $\begin{pmatrix} a & b \\ b & a \end{pmatrix}$
> Quand les deux variances sont égales, les valeurs propres sont $a + b$ et $a - b$, de vecteurs propres $(1, 1)$ et $(1, -1)$. Exemple : $2{,}5 + 2 = 4{,}5$ et $2{,}5 - 2 = 0{,}5$.

**À retenir :** les vecteurs propres d'une matrice de covariance sont perpendiculaires ; on les prend **de norme 1**.

## 6. Étape 4 : la variance expliquée

La **variance totale** est la somme des valeurs propres (c'est aussi la somme de la diagonale de $\Sigma$, sa **trace**). La part expliquée par la direction $\vec u_i$ vaut

$$\frac{\lambda_i}{\lambda_1 + \dots + \lambda_n}$$

**Exemple résolu :**

1. Variance totale : $\lambda_1 + \lambda_2 = 4{,}5 + 0{,}5 = 5$ (et bien $2{,}5 + 2{,}5 = 5$ sur la diagonale de $\Sigma$).
2. Part de $\vec u_1$ : $\frac{4{,}5}{5} = 90\,\%$.
3. Part de $\vec u_2$ : $\frac{0{,}5}{5} = 10\,\%$.

Décision : $\vec u_1$ (la **première composante principale**) capture à elle seule $90\,\%$ de la variance : on peut représenter ces données en **1 dimension** au lieu de 2 en ne perdant que $10\,\%$ de l'information.

**À retenir :** part d'une composante = sa valeur propre divisée par la somme des valeurs propres.

## 7. Étape 5 : projeter

On remplace chaque point centré $\vec p$ par un seul nombre : sa coordonnée sur $\vec u_1$,

$$z = \vec p \cdot \vec u_1$$

Avec $\vec u_1 = \frac{1}{\sqrt 2}(1, 1)$ : $z = \frac{x + y}{\sqrt 2}$.

| Point centré | Calcul | Projection sur $\vec u_1$ |
|---|---|---|
| $(-2, -1)$ | $\frac{-2 - 1}{\sqrt 2}$ | $-3/\sqrt 2 \approx -2{,}12$ |
| $(-1, -2)$ | $\frac{-1 - 2}{\sqrt 2}$ | $-3/\sqrt 2 \approx -2{,}12$ |
| $(0, 1)$ | $\frac{0 + 1}{\sqrt 2}$ | $1/\sqrt 2 \approx 0{,}71$ |
| $(1, 0)$ | $\frac{1 + 0}{\sqrt 2}$ | $1/\sqrt 2 \approx 0{,}71$ |
| $(2, 2)$ | $\frac{2 + 2}{\sqrt 2}$ | $4/\sqrt 2 \approx 2{,}83$ |

Chaque point (2 nombres) est maintenant résumé par **un seul nombre**. Vérification : la variance de ces 5 projections vaut $\frac{4{,}5 + 4{,}5 + 0{,}5 + 0{,}5 + 8}{4} = \frac{18}{4} = 4{,}5 = \lambda_1$.

![Le nuage de points avec la droite rouge u1 et la droite verte pointillée u2](images/composantes-principales.webp "La droite rouge u1 suit l'allongement du nuage ; la verte u2, perpendiculaire, capte le peu de dispersion restante")

> [!warning] Projeter avec un vecteur de norme 1
> Avec $(1, 1)$ au lieu de $\frac{1}{\sqrt 2}(1, 1)$, toutes les projections seraient multipliées par $\sqrt 2$ : fausses. Et on projette les points **centrés**, pas les points de départ.

**À retenir :** projection = produit scalaire du point centré avec le vecteur propre unitaire ; la variance des projections vaut $\lambda_1$.

## 8. Combien de composantes garder ?

- **Variance cumulée** : on garde assez de composantes pour atteindre un seuil (souvent $90\,\%$ ou $95\,\%$) de variance expliquée **cumulée**.
- **Règle du coude** (*scree plot*) : on trace les valeurs propres par ordre décroissant et on s'arrête là où la courbe s'aplatit brutalement.

**Exemple résolu :** valeurs propres $8$ ; $1{,}5$ ; $0{,}5$ et seuil $90\,\%$.

1. Variance totale : $8 + 1{,}5 + 0{,}5 = 10$.
2. 1 composante : $\frac{8}{10} = 80\,\%$, en dessous de $90\,\%$.
3. 2 composantes : $\frac{8 + 1{,}5}{10} = 95\,\%$, le seuil est atteint.
4. On garde **2** composantes.

Sur l'exemple du cours, une seule composante suffit ($90\,\%$). Dans un vrai jeu de données à des dizaines de variables, on en garde typiquement 2 à 10.

**À retenir :** on additionne les parts dans l'ordre décroissant jusqu'à dépasser le seuil.

## 9. Toutes les données ne se réduisent pas aussi bien

Le même calcul sur les points $(1, 1)$, $(2, 4)$, $(3, 2)$, $(4, 5)$, $(5, 3)$ (fiche d'exercices) donne $\Sigma = \begin{pmatrix} 2{,}5 & 1{,}25 \\ 1{,}25 & 2{,}5 \end{pmatrix}$, des valeurs propres $3{,}75$ et $1{,}25$, et seulement $75\,\%$ pour la première composante. La corrélation n'est que $\frac{1{,}25}{2{,}5} = 0{,}5$ (contre $0{,}8$ dans l'exemple) : les variables sont moins liées, une seule direction résume moins bien le nuage.

À l'opposé, des données **parfaitement alignées** (colonnes liées, séance 2) donnent une valeur propre **nulle** : $100\,\%$ de la variance sur une seule direction, sans aucune perte.

**À retenir :** plus les variables sont corrélées, plus la PCA réduit efficacement.

## 10. Aperçu de la SVD

> [!info] Définition (admise)
> Toute matrice $X$, **même rectangulaire** ($m \times n$), se décompose en
> $$X = U \Sigma V^T$$
> où $U$ ($m \times m$) et $V$ ($n \times n$) sont **orthogonales** et $\Sigma$ ($m \times n$) est diagonale, à coefficients **positifs et décroissants** : les **valeurs singulières** $\sigma_1 \geq \sigma_2 \geq \dots$

Attention : ici $\Sigma$ désigne la matrice des valeurs singulières, pas la matrice de covariance.

**Lien avec la PCA** (données centrées) : les colonnes de $V$ sont exactement les vecteurs propres de la matrice de covariance, et

$$\sigma_i^2 = (n - 1)\lambda_i$$

Exemple : dans l'exemple du cours ($n = 5$, $\lambda_1 = 4{,}5$), $\sigma_1^2 = 4 \times 4{,}5 = 18$.

**Pourquoi la SVD en pratique :**

- elle marche directement sur la matrice de données, **non carrée** (le cas général), sans former la matrice de covariance ;
- elle est **plus stable numériquement** que le calcul direct des valeurs propres de $X^TX$ ;
- elle est à la base de nombreux algorithmes : **compression d'image** (une image est une matrice de pixels : on ne garde que les $k$ premières valeurs singulières), **systèmes de recommandation** (factorisation de la matrice utilisateurs × produits), **débruitage** de signal.

**Exemple :** une matrice de données $1000 \times 50$ (1000 observations, 50 variables) a une matrice de covariance $50 \times 50$ (une ligne et une colonne par variable). Sa SVD donne $U$ de taille $1000 \times 1000$, $\Sigma$ de taille $1000 \times 50$ et $V$ de taille $50 \times 50$.

**À retenir :** SVD = généralisation de la PCA aux matrices rectangulaires, $X = U\Sigma V^T$, valeurs singulières triées par ordre décroissant.

## 11. Les usages en IABD

- **Visualisation** : projeter des données à des dizaines de variables en 2D ou 3D pour les dessiner.
- **Prétraitement** : réduire le bruit et la redondance avant d'entraîner un modèle de classification ou de clustering.
- **Compression** : images, signaux, grandes matrices creuses.
- **Détection d'anomalies** : un point mal reconstruit après projection puis retour (erreur de reconstruction élevée) est suspect.

## À retenir

- PCA : **centrer**, **covariance** ($\div (n - 1)$), **diagonaliser**, **trier**, **projeter**.
- Valeurs propres de la covariance = variance expliquée par chaque direction ; part $= \lambda_i / \sum \lambda$.
- Choix de $k$ : variance cumulée (90 à 95 %) ou règle du coude.
- SVD : $X = U\Sigma V^T$ pour toute matrice, $\sigma_i^2 = (n - 1)\lambda_i$, base numérique de la PCA.

> [!warning] Pièges
> - Oublier de centrer avant de calculer la covariance.
> - Diviser par $n$ au lieu de $n - 1$.
> - Projeter sur un vecteur propre **non normalisé**.
> - Croire que la SVD ne marche que sur des matrices carrées, ou que les valeurs singulières sont croissantes.
