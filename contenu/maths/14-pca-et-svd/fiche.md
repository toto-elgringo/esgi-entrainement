# PCA et SVD

## Définitions

- **PCA** : résumer des données à beaucoup de variables par $k$ nouvelles directions, en perdant le moins d'information.
- **Composantes principales** : vecteurs propres de la matrice de covariance, rangés par valeur propre décroissante (directions qui maximisent la variance projetée = minimisent l'erreur de reconstruction).
- **Covariance** : positive si les variables montent ensemble, négative si l'une descend quand l'autre monte, proche de $0$ sans lien linéaire.
- **Vecteur unitaire** : norme $1$ ; normaliser = diviser par la norme.
- **Variance totale** : somme des valeurs propres = trace de $\Sigma$ (somme de sa diagonale).
- **SVD** : $X = U\Sigma V^T$ pour **toute** matrice $X$ ($m \times n$, même rectangulaire) ; $U$ ($m \times m$) et $V$ ($n \times n$) orthogonales, $\Sigma$ ($m \times n$) diagonale avec les **valeurs singulières** $\sigma_1 \geq \sigma_2 \geq \dots \geq 0$.

## Formules

| Notion | Formule |
|---|---|
| Moyenne | $\bar x = \dfrac{x_1 + \dots + x_n}{n}$ |
| Centrage | $X_{\text{centré}} = X - \bar X$ (chaque colonne centrée a une somme nulle) |
| Covariance (données centrées) | $\Sigma = \dfrac{1}{n - 1} X_{\text{centré}}^T X_{\text{centré}}$ |
| Variances | $\text{Var}(x) = \dfrac{\text{somme des } x^2}{n - 1}$, $\text{Var}(y) = \dfrac{\text{somme des } y^2}{n - 1}$ |
| Covariance | $\text{Cov}(x, y) = \dfrac{\text{somme des } x \times y}{n - 1}$ |
| Matrice $2 \times 2$ | $\Sigma = \begin{pmatrix} \text{Var}(x) & \text{Cov}(x, y) \\ \text{Cov}(x, y) & \text{Var}(y) \end{pmatrix}$ (symétrique) |
| Corrélation | $r = \dfrac{\text{Cov}(x, y)}{\sqrt{\text{Var}(x)\,\text{Var}(y)}}$, entre $-1$ et $1$ |
| Valeurs propres | $\det(\Sigma - \lambda I) = 0$ |
| Raccourci $\begin{pmatrix} a & b \\ b & a \end{pmatrix}$ | $\lambda = a + b$ pour $(1, 1)$, $\lambda = a - b$ pour $(1, -1)$ |
| Part de variance | $\dfrac{\lambda_i}{\lambda_1 + \dots + \lambda_n}$ |
| Projection | $z = \vec p \cdot \vec u_1$ ($\vec p$ centré, $\vec u_1$ unitaire) ; avec $\vec u_1 = \frac{1}{\sqrt 2}(1, 1)$ : $z = \frac{x + y}{\sqrt 2}$ |
| Produit scalaire, norme | $(a, b) \cdot (c, d) = ac + bd$, $\|(a, b)\| = \sqrt{a^2 + b^2}$ |
| Lien SVD / PCA | colonnes de $V$ = vecteurs propres de la covariance, $\sigma_i^2 = (n - 1)\lambda_i$ |

- Vecteurs propres de la covariance : **perpendiculaires** (produit scalaire nul), pris de norme $1$.
- Variance des projections sur $\vec u_1$ = $\lambda_1$.
- Tailles : données $m \times n$ → covariance $n \times n$ (une ligne et une colonne par variable), $U$ : $m \times m$, $\Sigma$ : $m \times n$, $V$ : $n \times n$.

## Méthodes

- **PCA en 5 étapes** : 1) centrer ; 2) covariance ($\div (n - 1)$) ; 3) diagonaliser (vecteurs propres unitaires) ; 4) trier les $\lambda$ par ordre décroissant ; 5) projeter sur les $k$ premiers vecteurs propres.
- **Combien de composantes** : additionner les parts dans l'ordre décroissant jusqu'au seuil (souvent $90\,\%$ ou $95\,\%$) ; ou **règle du coude** (s'arrêter où la courbe des valeurs propres s'aplatit).
- Plus les variables sont corrélées, mieux la PCA réduit. Données parfaitement alignées : une valeur propre **nulle** ($\det \Sigma = 0$), $100\,\%$ sur une direction.
- **SVD en pratique** : directement sur la matrice de données (non carrée) sans former la covariance, plus stable numériquement que les valeurs propres de $X^TX$ ; compression d'image, recommandation, débruitage.
- **Usages** : visualisation (2D, 3D), prétraitement (bruit, redondance), compression, détection d'anomalies (point mal reconstruit = suspect).

## Pièges

- Oublier de centrer avant la covariance ; projeter les points de départ au lieu des points centrés.
- Diviser par $n$ au lieu de $n - 1$.
- Projeter sur un vecteur **non normalisé** ($(1, 1)$ au lieu de $\frac{1}{\sqrt 2}(1, 1)$ : tout multiplié par $\sqrt 2$).
- Dans la SVD, $\Sigma$ = valeurs singulières, pas la covariance.
- La SVD marche aussi sur les matrices rectangulaires ; valeurs singulières **décroissantes**.
