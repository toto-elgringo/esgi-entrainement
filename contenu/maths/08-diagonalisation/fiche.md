# Valeurs propres et diagonalisation

## Définitions

- **Vecteur propre** : $\vec v \neq \vec 0$ tel que $A\vec v = \lambda \vec v$ ($A$ carrée) : $A$ l'étire ou le rétrécit sans changer sa direction ($\lambda < 0$ : retourné).
- **Valeur propre** : le nombre $\lambda$ associé. Elle peut valoir $0$ ($\iff \det(A) = 0$).
- **Équation caractéristique** : $\det(A - \lambda I) = 0$ ($\lambda$ retiré **seulement sur la diagonale**).
- **Diagonalisable** : $A$ ($n \times n$) a $n$ vecteurs propres non alignés qui forment une base.
- **Trigonaliser** : si pas diagonalisable, $A = PTP^{-1}$ avec $T$ triangulaire (calcul hors programme).

## Formules

| Notion | Formule |
|---|---|
| Valeurs propres | solutions de $\det(A - \lambda I) = 0$ |
| Vecteurs propres de $\lambda$ | solutions non nulles de $(A - \lambda I)\vec v = \vec 0$ |
| Triangulaire ou diagonale | valeurs propres = coefficients de la diagonale |
| Contrôle $2 \times 2$ | $\lambda_1 + \lambda_2 = $ trace (somme de la diagonale), $\lambda_1 \lambda_2 = \det(A)$ |
| Diagonalisation | $A = PDP^{-1}$ |
| Vérifier sans $P^{-1}$ | $AP = PD$ |
| Puissances | $A^n = PD^nP^{-1}$, $D^n = \begin{pmatrix} \lambda_1^n & 0 \\ 0 & \lambda_2^n \end{pmatrix}$ |
| Inverse $2 \times 2$ | $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ |
| Second degré $\lambda^2 + p\lambda + q$ | $\Delta = p^2 - 4q$, $\lambda = \dfrac{-p \pm \sqrt{\Delta}}{2}$ (ou somme $-p$, produit $q$) |
| Par blocs | $\begin{pmatrix} A & B \\ C & D \end{pmatrix} \begin{pmatrix} E \\ F \end{pmatrix} = \begin{pmatrix} AE + BF \\ CE + DF \end{pmatrix}$ |
| Part de variance (PCA) | $\dfrac{\lambda_i}{\lambda_1 + \lambda_2 + \dots + \lambda_n}$ |

- Si $\vec v$ est propre pour $\lambda$, $k\vec v$ ($k \neq 0$) l'est aussi : défini à un facteur près.
- $P$ : vecteurs propres **en colonnes** ; $D$ : valeurs propres sur la diagonale, **même ordre**.
- $PD^n$ : chaque **colonne** de $P$ multipliée par son $\lambda^n$.

## Méthodes

- **Tester un vecteur** : calculer $A\vec x$, puis diviser coordonnée par coordonnée : même nombre partout = valeur propre.
- **Diagonaliser** : 1) $\det(A - \lambda I) = 0$ ; 2) pour chaque $\lambda$, une ligne de $A - \lambda I$ donne la relation entre $v_1$ et $v_2$, choisir une valeur simple ; 3) ranger $P$ et $D$ ; 4) vérifier $\det(P) \neq 0$.
- **Puissance** : $D^n$, puis $PD^n$, puis ligne × colonne de $P^{-1}$ ; contrôle avec $n = 1$ (on retrouve $A$).
- **Processus $\vec x_{n+1} = A\vec x_n$** : $\vec x_n = A^n \vec x_0$ ; si $A$ diagonale, coordonnée $i$ = départ $\times \lambda_i^n$.
- **Composantes à garder (PCA)** : variance totale = somme des $\lambda$ ; additionner les parts dans l'ordre décroissant, s'arrêter à la première qui atteint le seuil.

| $\lambda$ | $\lambda^n$ |
|---|---|
| $0 < \lambda < 1$ | tend vers $0$ |
| $\lambda = 1$ | constant |
| $\lambda > 1$ | explose |
| $-1 < \lambda < 0$ | change de signe, tend vers $0$ |
| $\lambda = -1$ | oscille ($1, -1, 1, \dots$) |
| $\lambda < -1$ | change de signe et explose |

- Convergence vers $\vec 0$ : **toutes** les $|\lambda| < 1$. Une seule $|\lambda| > 1$ : explose.
- **Blocs** : même résultat et même nombre de multiplications ; sert à répartir le calcul (big data, calcul distribué).
- **PCA** : directions = vecteurs propres de la matrice de covariance, importance = valeur propre.

## Pièges

- Un vecteur propre n'est **jamais** nul ; une valeur propre peut valoir $0$.
- Oublier le « $- bc$ » dans $\det(A - \lambda I)$.
- Échanger l'ordre dans $D$ ⇒ échanger aussi les **colonnes** de $P$ (pas les lignes).
- $A^2$ n'est pas la matrice des carrés (sauf si $A$ est diagonale). $\lambda^n \neq \lambda n$.
- Si $(A - \lambda I)\vec v = \vec 0$ ne donne que $\vec 0$, la valeur propre est fausse.
- Toutes les matrices ne sont pas diagonalisables (ex. $\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}$ : une seule direction propre).
