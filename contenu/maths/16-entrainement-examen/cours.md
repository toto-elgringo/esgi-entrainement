# Entraînement type examen

> [!info] Pourquoi ce chapitre ?
> C'est la révision finale (séance 8) : une méthode pour chaque type de question qui tombe, puis les **vrais sujets** du module en exercices corrigés : le test de positionnement, les contrôles flash (CC1 et séances 3 et 6) et l'entraînement type examen. Le formulaire complet est dans le chapitre « Synthèse du module et formulaire ».

## 1. Le format des épreuves

| Épreuve | Durée | Conditions | Contenu |
|---|---|---|---|
| Contrôle flash | 20 min | Sans calculatrice, sans document | 5 à 10 questions courtes, barème sur 20 (ou 9 points à ramener sur 20) |
| Entraînement type examen | 1 h 30 | Format proche de l'examen | 6 exercices couvrant tout le module, barème indicatif sur 30 |
| Test de positionnement | 20 à 25 min | Ne compte pas | Prérequis : dérivées, primitives, vecteurs |

> [!tip] Gérer son temps
> Dans un flash, chaque question a un temps indiqué (1 à 3 min). Commence par ce que tu sais faire vite (dériver, calculer un déterminant $2 \times 2$), garde les familles de vecteurs et les bases pour la fin.

## 2. Ce qui revient tout le temps

- **Dériver** un produit, un quotient, une composée.
- **Primitive** et **intégrale** simples.
- **Famille de vecteurs** : libre ou liée, relation de dépendance, base et dimension d'un plan.
- **Matrices** : produit, transposée, déterminant, inverse.
- **Systèmes** : pivot ou Cramer, et les trois issues (une, une infinité, aucune).
- **Valeurs propres** et **PCA** (variance expliquée).

## 3. Méthode : les dérivées

| Forme | Règle |
|---|---|
| $uv$ | $u'v + uv'$ |
| $\frac{u}{v}$ | $\frac{u'v - uv'}{v^2}$ |
| $e^{u}$ | $u'e^{u}$ |
| $\ln u$ | $\frac{u'}{u}$ |
| $\sin u$, $\cos u$ | $u'\cos u$, $-u'\sin u$ |

**Exemple résolu** (produit, flash CC1) : $f(x) = x^2e^{3x}$.

1. $u = x^2$, $u' = 2x$ ; $v = e^{3x}$, $v' = 3e^{3x}$ (composée : la dérivée de $3x$ est $3$).
2. $f'(x) = 2x \cdot e^{3x} + x^2 \cdot 3e^{3x}$.
3. On factorise par $xe^{3x}$ : $f'(x) = xe^{3x}(2 + 3x)$.

**Exemple résolu** (quotient) : $h(x) = \frac{x}{x^2 + 1}$.

1. $u = x$, $u' = 1$ ; $v = x^2 + 1$, $v' = 2x$.
2. $h'(x) = \frac{1 \cdot (x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{x^2 + 1 - 2x^2}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}$.

**Exemple résolu** (forme $\frac{u'}{u}$) : $g(x) = \ln(x^2 + 1)$, avec $u = x^2 + 1$ et $u' = 2x$ : $g'(x) = \frac{2x}{x^2 + 1}$.

> [!warning] Pièges
> - Oublier le facteur de la composée : $(e^{3x})' = 3e^{3x}$, pas $e^{3x}$.
> - Dans le quotient, l'ordre compte : $u'v - uv'$, et le carré est **en bas**.
> - $(\cos u)' = -u'\sin u$ : ne pas oublier le signe moins.

**À retenir :** repère la forme ($uv$, $\frac{u}{v}$, composée), écris $u$, $u'$, $v$, $v'$, puis applique la règle et simplifie.

## 4. Méthode : primitives et intégrales

On prend une primitive terme par terme avec la table ($x^n \to \frac{x^{n+1}}{n+1}$, $\frac1x \to \ln x$, $\sin \to -\cos$, $\cos \to \sin$, $e^x \to e^x$), puis $\int_a^b f = F(b) - F(a)$.

**Exemple résolu** : une primitive de $f(x) = \frac{2}{x} - 3\sin x$ sur $]0, +\infty[$.

1. $\frac{2}{x} = 2 \times \frac{1}{x}$ donne $2\ln x$.
2. $-3\sin x$ donne $-3 \times (-\cos x) = 3\cos x$.
3. $F(x) = 2\ln x + 3\cos x + C$.

**Exemple résolu** : $\int_0^1 (3x^2 + 2x)\,dx$. Primitive $F(x) = x^3 + x^2$ ; $F(1) - F(0) = 2 - 0 = 2$.

**À retenir :** vérifie toujours en dérivant ta primitive : tu dois retrouver $f$.

## 5. Méthode : familles de vecteurs

### Libre ou liée, et la relation

On cherche $a$ et $b$ tels que $\vec w = a\vec u + b\vec v$. Astuce : utilise les coordonnées où $\vec u$ ou $\vec v$ a un $0$.

**Exemple résolu** (flash CC1) : $\vec u = (1, 0, 1)$, $\vec v = (0, 1, 1)$, $\vec w = (1, 1, 2)$.

1. 1re coordonnée : $a \times 1 + b \times 0 = 1$, donc $a = 1$.
2. 2e coordonnée : $a \times 0 + b \times 1 = 1$, donc $b = 1$.
3. Vérification sur la 3e : $1 \times 1 + 1 \times 1 = 2$ ✓.
4. $\vec w = \vec u + \vec v$, soit $\vec u + \vec v - \vec w = \vec 0$ : la famille est **liée**.

### Base et dimension d'un plan $ax + by + cz = 0$

**Exemple résolu** : $F = \{(x, y, z) \mid x + y + z = 0\}$.

1. On isole une variable : $y = -x - z$.
2. $(x, y, z) = (x, -x - z, z) = x(1, -1, 0) + z(0, -1, 1)$.
3. $(1, -1, 0)$ et $(0, -1, 1)$ ne sont pas proportionnels : ils sont libres, c'est une **base** de $F$ (pas la seule possible).
4. $\dim F = 2$ (un plan de $\mathbb{R}^3$ : $3 - 1 = 2$).

### Combien de vecteurs ?

Dans $\mathbb{R}^n$ : une famille **libre** a au plus $n$ vecteurs, une famille **génératrice** au moins $n$.

| Famille | Libre possible ? | Génératrice possible ? |
|---|---|---|
| 2 vecteurs de $\mathbb{R}^3$ | Oui | Non (il en faut au moins 3) |
| 4 vecteurs de $\mathbb{R}^3$ | Non (au plus 3) | Oui |
| 5 vecteurs de $\mathbb{R}^4$ | Non (au plus 4) | Oui |

**À retenir :** une relation non triviale $= \vec 0$ prouve « liée » ; pour une base d'un plan, isole une variable et sépare les paramètres.

## 6. Méthode : matrices, déterminants, systèmes

**Exemple résolu** (entraînement, exercice 3) : $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$.

1. Case $(1, 1)$ de $AB$ : ligne $(1, 2)$, colonne $(2, 1)$ : $2 + 2 = 4$.
2. Case $(1, 2)$ : ligne $(1, 2)$, colonne $(0, 3)$ : $0 + 6 = 6$.
3. Case $(2, 1)$ : ligne $(0, 1)$, colonne $(2, 1)$ : $0 + 1 = 1$.
4. Case $(2, 2)$ : ligne $(0, 1)$, colonne $(0, 3)$ : $0 + 3 = 3$.
5. $AB = \begin{pmatrix} 4 & 6 \\ 1 & 3 \end{pmatrix}$ et $A^T = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$ (les lignes deviennent les colonnes).

**Exemple résolu** (exercice 4) : $x + 3y = 7$ et $2x - y = 0$.

1. $\det = 1 \times (-1) - 3 \times 2 = -7 \neq 0$ : une solution unique.
2. La 2e équation donne $y = 2x$ ; on remplace dans la 1re : $x + 6x = 7$, donc $x = 1$, puis $y = 2$.

**À retenir :** le déterminant annonce le nombre de solutions ; le pivot (ou la substitution, ou Cramer) les trouve.

## 7. Méthode : valeurs propres et PCA

**Exemple résolu** (exercice 6) : $\Sigma = \begin{pmatrix} 4 & 1{,}5 \\ 1{,}5 & 3 \end{pmatrix}$.

1. Variance totale = somme de la diagonale : $4 + 3 = 7$.
2. $\det(\Sigma - \lambda I) = (4 - \lambda)(3 - \lambda) - 1{,}5^2 = \lambda^2 - 7\lambda + 12 - 2{,}25 = \lambda^2 - 7\lambda + 9{,}75$.
3. $\Delta = 49 - 4 \times 9{,}75 = 49 - 39 = 10$, donc $\lambda = \frac{7 \pm \sqrt{10}}{2}$ : $\lambda_1 \approx 5{,}08$ et $\lambda_2 \approx 1{,}92$.
4. Part de la 1re composante : $\frac{5{,}08}{7} \approx 72{,}6\,\%$.

> [!tip] Vérification gratuite
> La somme des valeurs propres vaut la somme de la diagonale ($5{,}08 + 1{,}92 = 7$) et leur produit vaut le déterminant ($12 - 2{,}25 = 9{,}75$).

**À retenir :** pour la PCA, la variance totale est la trace : pas besoin des valeurs propres pour la calculer.

## À retenir

- Dérivées : $u'v + uv'$, $\frac{u'v - uv'}{v^2}$, composée $v' \times u'(v)$.
- Familles : chercher $\vec w = a\vec u + b\vec v$ ; base d'un plan en isolant une variable ; libre $\leq n$, génératrice $\geq n$.
- $\det \neq 0$ : solution unique ; ligne $0 = 0$ : infinité ; $0 = c$ : aucune.
- PCA : trace = variance totale, part $= \lambda_1 / \text{trace}$.
