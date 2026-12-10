# Partiel 1.2 : maths pour l'informatique

> [!info] Comment utiliser ce sujet
> Ce sujet reprend **toutes les notions des contrôles de l'année** (CC et flashs), avec d'autres nombres. Fais-le comme un vrai partiel.
> 1. **Lance le chrono** avant de commencer : durée conseillée **2 h 30**.
> 2. Fais **tous les exercices** sans regarder ce cours, sur une feuille, puis entre tes réponses dans le site.
> 3. Ensuite seulement, lis ce cours et les corrections détaillées pour comprendre tes erreurs.
>
> Les exemples ci-dessous utilisent **d'autres nombres** que ceux du sujet : ils montrent les méthodes sans donner les réponses.

## 1. Opérations sur les ensembles

| Notation | Se lit | Contient |
|---|---|---|
| $A \cap B$ | « $A$ inter $B$ » | les éléments dans $A$ **et** dans $B$ |
| $A \cup B$ | « $A$ union $B$ » | les éléments dans $A$ **ou** dans $B$ (sans doublon) |
| $A \setminus B$ | « $A$ privé de $B$ » | les éléments de $A$ qui ne sont **pas** dans $B$ |

**Exemple résolu :** $A = \{1, 2, 3, 5\}$ et $B = \{2, 5, 7\}$.

1. Éléments communs : $2$ et $5$, donc $A \cap B = \{2, 5\}$.
2. Union : tout $A$, plus $7$ : $A \cup B = \{1, 2, 3, 5, 7\}$. Contrôle : $|A \cup B| = 4 + 3 - 2 = 5$ ✓.
3. $A \setminus B$ : on retire $2$ et $5$ de $A$ : $\{1, 3\}$.
4. $B \setminus A$ : on retire $2$ et $5$ de $B$ : $\{7\}$.

> [!tip] À retenir
> $\cap$ = « et », $\cup$ = « ou », $A \setminus B$ = « dans $A$ mais pas dans $B$ ». Commence toujours par repérer les éléments communs.

> [!warning] Pièges
> - $A \setminus B \neq B \setminus A$ : l'ordre compte.
> - Dans l'union, un élément commun ne s'écrit qu'une fois.

## 2. Implication : contraposée, négation, réciproque

Pour une implication « $A \Rightarrow B$ » (« si $A$, alors $B$ ») :

| Nom | Forme | Même valeur de vérité que $A \Rightarrow B$ ? |
|---|---|---|
| Contraposée | $\text{non } B \Rightarrow \text{non } A$ | **oui**, toujours |
| Réciproque | $B \Rightarrow A$ | pas forcément |
| Négation | $A$ **et** $\text{non } B$ | contraire |

**Exemple résolu :** « Si $n$ est un multiple de $10$, alors $n$ est un multiple de $5$. »

1. $A$ = « $n$ multiple de $10$ », $B$ = « $n$ multiple de $5$ ».
2. Contraposée : « Si $n$ n'est pas un multiple de $5$, alors $n$ n'est pas un multiple de $10$. »
3. Négation : « $n$ est un multiple de $10$ **et** $n$ n'est pas un multiple de $5$. »
4. Réciproque : « Si $n$ est un multiple de $5$, alors $n$ est un multiple de $10$. » Fausse : $n = 15$ est un multiple de $5$ mais pas de $10$ (**contre-exemple**).
5. Preuve de l'implication : si $n = 10k$ ($k$ entier), alors $n = 5 \times (2k)$ avec $2k$ entier : $n$ est un multiple de $5$.

> [!tip] À retenir
> Contraposée = **nier et échanger**. Négation = « hypothèse **et** contraire de la conclusion » (plus d'implication). Réciproque = **échanger seulement**. Un contre-exemple suffit pour montrer qu'un « pour tout » est faux.

> [!warning] Pièges
> - Écrire la négation sous forme « si… alors… » : c'est faux.
> - Croire qu'une implication vraie a une réciproque vraie.
> - Prouver une implication sur un exemple : il faut un $k$ quelconque.

## 3. Quantificateurs

- $\forall$ : « pour tout » ; $\exists$ : « il existe ».
- **L'ordre compte** : dans « $\forall x, \exists y$ », $y$ peut dépendre de $x$ ; dans « $\exists y, \forall x$ », le même $y$ doit marcher pour tous les $x$.
- **Négation :** on change chaque $\forall$ en $\exists$ et inversement, **dans le même ordre**, puis on nie la fin ($<$ devient $\geq$, $>$ devient $\leq$, $=$ devient $\neq$).

**Exemple résolu :** sur $\mathbb{N}$ (entiers $0, 1, 2, \dots$).

1. « $\forall n \in \mathbb{N}, \exists m \in \mathbb{N}, m > 2n$ » : vraie, on prend $m = 2n + 1$.
2. « $\exists m \in \mathbb{N}, \forall n \in \mathbb{N}, m > 2n$ » : fausse ; pour $n = m$, on aurait $m > 2m$, soit $0 > m$, impossible dans $\mathbb{N}$.
3. Négation de 1 : « $\exists n \in \mathbb{N}, \forall m \in \mathbb{N}, m \leq 2n$ ».

> [!tip] À retenir
> Pour montrer un « $\forall x, \exists y$ », donne $y$ **en fonction de** $x$. Pour montrer qu'un « $\exists y, \forall x$ » est faux, choisis un $x$ bien placé (souvent $x = y$).

## 4. Relation d'équivalence et classes

Une relation $R$ est une **relation d'équivalence** si elle est :

- **réflexive** : $x \, R \, x$ pour tout $x$ ;
- **symétrique** : si $x \, R \, y$, alors $y \, R \, x$ ;
- **transitive** : si $x \, R \, y$ et $y \, R \, z$, alors $x \, R \, z$.

La **classe** de $a$ est l'ensemble des éléments en relation avec $a$.

**Exemple résolu :** sur $\mathbb{Z}$, $x \, R \, y \iff x - y$ est un multiple de $5$.

1. Réflexive : $x - x = 0 = 5 \times 0$.
2. Symétrique : si $x - y = 5k$, alors $y - x = 5 \times (-k)$, avec $-k$ entier.
3. Transitive : si $x - y = 5k$ et $y - z = 5k'$, on additionne : $x - z = 5(k + k')$.
4. Classe de $3$ : $y - 3 = 5k \iff y = 5k + 3$, soit $\{\dots, -7, -2, 3, 8, 13, \dots\}$.
5. Est-ce que $-12$ est dans la classe de $3$ ? $-12 - 3 = -15 = 5 \times (-3)$ : oui. Et $9$ ? $9 - 3 = 6$ : non.
6. Nombre de classes : une par reste de la division par $5$ ($0, 1, 2, 3, 4$), donc **$5$ classes**.

> [!tip] À retenir
> « $x - y$ multiple de $n$ » : preuve avec « $= nk$, $k$ entier » ; classe de $a$ = $\{nk + a \mid k \in \mathbb{Z}\}$ ; exactement $n$ classes.

> [!warning] Pièges
> - Prendre le même $k$ dans les deux égalités de la transitivité.
> - Oublier les entiers négatifs dans une classe ($-15$ **est** un multiple de $5$).

## 5. Sommes usuelles

$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2} \qquad \sum_{k=1}^{n} c = nc \qquad \sum_{k=0}^{n} q^k = \frac{q^{n+1} - 1}{q - 1} \;(q \neq 1)$$

On utilise la **linéarité** : $\sum (a\,u_k + b\,v_k) = a\sum u_k + b\sum v_k$.

**Exemple résolu 1 :** $\sum_{k=1}^{n} (4k + 1)$.

1. $4\sum k + \sum 1 = 4 \cdot \frac{n(n+1)}{2} + n$.
2. $= 2n^2 + 2n + n = 2n^2 + 3n$.
3. Contrôle : $n = 1$ : $5 = 2 + 3$ ✓ ; $n = 2$ : $5 + 9 = 14 = 8 + 6$ ✓.

**Exemple résolu 2 :** $\sum_{k=0}^{n} 2^k = \frac{2^{n+1} - 1}{2 - 1} = 2^{n+1} - 1$. Contrôle $n = 2$ : $1 + 2 + 4 = 7 = 8 - 1$ ✓.

> [!tip] À retenir
> Une constante sommée de $k = 1$ à $n$ vaut $n$ fois la constante. Dans la somme géométrique, l'exposant du haut est le **nombre de termes**. Teste toujours $n = 1$ et $n = 2$.

## 6. Sommes télescopiques

Si chaque terme s'écrit $a_k - a_{k+1}$, tout s'annule sauf le premier et le dernier :

$$\sum_{k=1}^{n} (a_k - a_{k+1}) = a_1 - a_{n+1}$$

**Exemple résolu :** $S_n = \sum_{k=1}^{n} \dfrac{1}{k(k+1)}$.

1. Décomposition : $\frac1k - \frac{1}{k+1} = \frac{(k+1) - k}{k(k+1)} = \frac{1}{k(k+1)}$ ✓.
2. $S_n = \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \dots + \left(\frac1n - \frac{1}{n+1}\right)$.
3. Il reste $S_n = 1 - \frac{1}{n+1} = \frac{n}{n+1}$. Contrôle $n = 1$ : $\frac12$ ✓.
4. Limite : $\frac{1}{n+1} \to 0$, donc $S_n \to 1$.

> [!tip] À retenir
> Écris les deux premiers termes et le dernier en entier, barre ce qui s'annule. Le premier terme restant dépend de l'**indice de départ**.

## 7. Exponentielle et logarithme

| Règle | Exemple |
|---|---|
| $\ln(ab) = \ln a + \ln b$ | $\ln 6 = \ln 2 + \ln 3$ |
| $\ln\left(\frac ab\right) = \ln a - \ln b$ | |
| $\ln(a^n) = n \ln a$ | $\ln 32 = 5 \ln 2$ |
| $\ln(e^x) = x$, $e^{\ln x} = x$ | $\ln(e^4) = 4$ |
| $e^a = b \iff a = \ln b$ ($b > 0$) | |

**Exemple résolu 1 (simplifier) :** $\ln(125) - 3\ln(5) + \ln(e^2) = 3\ln 5 - 3\ln 5 + 2 = 2$.

**Exemple résolu 2 (équation exponentielle) :** $e^{2x - 3} = 4 \iff 2x - 3 = \ln 4 \iff x = \frac{3 + \ln 4}{2}$.

**Exemple résolu 3 (équation avec des $\ln$) :** $\ln(x) + \ln(x + 1) = \ln(6)$.

1. **Domaine** : $x > 0$ et $x + 1 > 0$, soit $]0, +\infty[$.
2. $\ln(x(x + 1)) = \ln 6 \iff x^2 + x - 6 = 0$.
3. $\Delta = 1 + 24 = 25$, racines $\frac{-1 - 5}{2} = -3$ et $\frac{-1 + 5}{2} = 2$.
4. $-3$ est hors du domaine : $S = \{2\}$.

> [!warning] Pièges
> - Oublier le domaine et garder une racine négative.
> - $\ln(a + b) \neq \ln a + \ln b$.
> - En isolant $x$, diviser **tout** le membre de droite.

## 8. Limites et croissances comparées

En $+\infty$ : $\ln x \ll x^n \ll e^x$ (pour $n > 0$). Donc :

$$\lim_{x \to +\infty} \frac{x^n}{e^x} = 0 \qquad \lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty \qquad \lim_{x \to +\infty} \frac{\ln x}{x^n} = 0 \qquad \lim_{x \to 0^+} x^n \ln x = 0$$

**Exemple résolu :** $\lim_{x \to +\infty} \frac{x^2 + \ln x}{e^x}$. On coupe : $\frac{x^2}{e^x} + \frac{\ln x}{e^x} \to 0 + 0 = 0$.

**Autre exemple :** $\lim_{x \to 0^+} x^3 \ln x = 0$ (forme $0 \times (-\infty)$, la puissance gagne).

> [!tip] À retenir
> Le plus rapide décide : au numérateur il impose $+\infty$, au dénominateur il impose $0$.

> [!warning] Pièges
> $\frac{\infty}{\infty}$ et $0 \times \infty$ sont des formes **indéterminées** : jamais « $= 1$ » ni « $= 0$ » sans argument.

## 9. Dérivées

| Fonction | Dérivée |
|---|---|
| $uv$ | $u'v + uv'$ |
| $\frac{u}{v}$ | $\frac{u'v - uv'}{v^2}$ |
| $e^u$ | $u' e^u$ |
| $\ln u$ | $\frac{u'}{u}$ |
| $\cos u$ | $-u' \sin u$ |
| $\sin u$ | $u' \cos u$ |

**Exemples résolus :**

1. $f(x) = x^2 e^{-3x}$ : $f'(x) = 2x e^{-3x} + x^2 \times (-3e^{-3x}) = x e^{-3x}(2 - 3x)$.
2. $g(x) = \ln(x^2 + 1)$ : $g'(x) = \frac{2x}{x^2 + 1}$.
3. $h(x) = \frac{x}{x^2 + 1}$ : $h'(x) = \frac{1 \cdot (x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}$.
4. $k(x) = \sin(x^3)$ : $k'(x) = 3x^2 \cos(x^3)$.

> [!tip] À retenir
> Reconnais d'abord la **forme** (produit, quotient, composée), écris $u$, $u'$, $v$, $v'$, puis applique la formule. Factorise à la fin.

> [!warning] Pièges
> $(e^{-x})' = -e^{-x}$ ; $\cos' = -\sin$ ; dans un quotient, c'est $u'v - uv'$ (pas l'inverse).

## 10. Primitives et intégrales

| $f$ | Primitive $F$ |
|---|---|
| $x^n$ ($n \neq -1$) | $\frac{x^{n+1}}{n+1}$ |
| $\frac1x$ ($x > 0$) | $\ln x$ |
| $e^x$ | $e^x$ |
| $\cos x$ | $\sin x$ |
| $\sin x$ | $-\cos x$ |

$$\int_a^b f(x)\,dx = \big[F(x)\big]_a^b = F(b) - F(a)$$

**Exemple résolu 1 :** primitive de $9x^2 + 2x - e^x$ : $3x^3 + x^2 - e^x$ (vérification en dérivant ✓).

**Exemple résolu 2 :** primitive de $\frac5x - 3\sin x$ sur $]0, +\infty[$ : $5\ln x + 3\cos x$ (car $-3 \times (-\cos x) = 3\cos x$).

**Exemple résolu 3 :** $\int_0^1 (6x^2 - 2x + 3)\,dx = \big[2x^3 - x^2 + 3x\big]_0^1 = (2 - 1 + 3) - 0 = 4$.

> [!tip] À retenir
> On monte l'exposant de $1$ et on divise par le nouvel exposant. **Vérifie toujours en dérivant.**

## 11. Convexité et point d'inflexion

- $f'' \geq 0$ sur un intervalle : $f$ est **convexe** (courbe « en sourire », au-dessus de ses tangentes).
- $f'' \leq 0$ : $f$ est **concave** (« en grimace »).
- **Point d'inflexion** : $f''$ s'annule **en changeant de signe** ; ses coordonnées sont $(a, f(a))$.

**Exemple résolu :** $f(x) = x^3 + 3x^2 - 1$.

1. $f'(x) = 3x^2 + 6x$, $f''(x) = 6x + 6 = 6(x + 1)$.
2. $f''(x) \leq 0$ sur $]-\infty, -1]$ : concave ; $f''(x) \geq 0$ sur $[-1, +\infty[$ : convexe.
3. Inflexion en $x = -1$ : $f(-1) = -1 + 3 - 1 = 1$, point $(-1, 1)$.

> [!warning] Pièges
> - Les zéros de $f'$ donnent les extremums, pas l'inflexion.
> - L'ordonnée se calcule avec $f$, pas avec $f''$.

## 12. Espaces vectoriels : liberté, base, dimension

- $(v_1, \dots, v_p)$ est **libre** si $a_1 v_1 + \dots + a_p v_p = 0$ impose $a_1 = \dots = a_p = 0$. Sinon elle est **liée** (un vecteur s'écrit avec les autres).
- Une **base** est une famille libre et génératrice ; la **dimension** est son nombre de vecteurs.
- Dans $\mathbb{R}^n$ : plus de $n$ vecteurs → toujours liée ; moins de $n$ → jamais génératrice ; exactement $n$ vecteurs libres → base.

**Exemple résolu 1 (liberté) :** $u = (1, 1, 0)$, $v = (0, 1, 1)$, $w = (1, 3, 2)$.

1. $au + bv + cw = (a + c, \; a + b + 3c, \; b + 2c) = (0, 0, 0)$.
2. $a = -c$ et $b = -2c$ ; dans la 2e : $-c - 2c + 3c = 0$, toujours vrai.
3. $c$ est libre : avec $c = -1$, $a = 1$, $b = 2$ : $u + 2v - w = 0$, soit $w = u + 2v$. Famille **liée**.
4. Contrôle : $u + 2v = (1, 3, 2) = w$ ✓.

**Exemple résolu 2 (base d'un sous-espace) :** $G = \{(x, y, z) \mid 2x + y - z = 0\}$.

1. $z = 2x + y$.
2. $(x, y, z) = (x, y, 2x + y) = x(1, 0, 2) + y(0, 1, 1)$.
3. Ces deux vecteurs ne sont pas proportionnels : base $\big((1, 0, 2), (0, 1, 1)\big)$, $\dim G = 2$.
4. Contrôle : $2 + 0 - 2 = 0$ ✓ et $0 + 1 - 1 = 0$ ✓.

> [!tip] À retenir
> Liberté : résoudre le système ; une équation qui devient $0 = 0$ laisse une inconnue libre → liée. Base : isoler une inconnue et factoriser par les paramètres.

> [!warning] Pièges
> - « Aucun vecteur n'est proportionnel à un autre » ne prouve la liberté que pour **deux** vecteurs.
> - Les coefficients de l'équation ($(2, 1, -1)$ ici) ne forment **pas** un vecteur de $G$.

## 13. Suites arithmético-géométriques

Pour $u_{n+1} = a\,u_n + b$ avec $a \neq 1$ :

1. **Point fixe** : $\ell = a\ell + b$, soit $\ell = \frac{b}{1 - a}$.
2. $v_n = u_n - \ell$ est **géométrique de raison $a$** : $v_{n+1} = a\,v_n$.
3. $v_n = v_0\,a^n$, donc $u_n = \ell + (u_0 - \ell)\,a^n$.
4. Si $|a| < 1$ : $a^n \to 0$ et $u_n \to \ell$.

**Exemple résolu :** $u_0 = 3$, $u_{n+1} = \frac12 u_n + 5$.

1. $\ell = \frac12 \ell + 5 \iff \frac12 \ell = 5 \iff \ell = 10$.
2. $v_{n+1} = u_{n+1} - 10 = \frac12 u_n - 5 = \frac12(u_n - 10) = \frac12 v_n$.
3. $v_0 = 3 - 10 = -7$, donc $u_n = 10 - 7\left(\frac12\right)^n$.
4. Contrôle : $u_1 = \frac32 + 5 = \frac{13}{2}$ et $10 - \frac72 = \frac{13}{2}$ ✓. Limite : $10$.

> [!warning] Pièges
> $v_0 = u_0 - \ell$ (pas $\ell - u_0$) ; ne pas oublier de rajouter $\ell$ à la fin.

## 14. Séries numériques

**Méthode, dans l'ordre :**

1. **Le terme tend-il vers $0$ ?** Sinon : **divergence grossière**.
2. **Série géométrique** $\sum q^n$ : converge $\iff |q| < 1$, et $\sum_{n \geq n_0} q^n = \dfrac{q^{n_0}}{1 - q}$ (premier terme sur $1 - q$).
3. **Riemann** $\sum \frac{1}{n^\alpha}$ : converge $\iff \alpha > 1$. Une racine est une puissance : $\sqrt[3]{n} = n^{1/3}$.
4. **Équivalents** (termes positifs) : pour une fraction, on garde le plus haut degré en haut et en bas, puis Riemann.
5. **D'Alembert** (factorielles, exponentielles) : $\frac{u_{n+1}}{u_n} \to L$ ; $L < 1$ converge, $L > 1$ diverge, $L = 1$ on ne conclut pas.

**Exemples résolus :**

- $\sum_{n \geq 0} \frac{3}{4^n} = \frac{3}{1 - \frac14} = 4$.
- $\sum_{n \geq 1} \left(\frac12\right)^n = \frac{\frac12}{1 - \frac12} = 1$.
- $\sum \frac{1}{n^{3/2}}$ : $\alpha = \frac32 > 1$, converge. $\sum \frac{1}{\sqrt n}$ : $\alpha = \frac12$, diverge.
- $\sum \frac{n^2}{n^5 + 1}$ : $\sim \frac{1}{n^3}$, converge.
- $\sum \frac{2n + 1}{n + 3}$ : terme $\to 2 \neq 0$, divergence grossière.
- $\sum \frac{n}{2^n}$ : $\frac{u_{n+1}}{u_n} = \frac{n+1}{2n} \to \frac12 < 1$, converge.
- $\sum \frac{5^n}{n!}$ : $\frac{u_{n+1}}{u_n} = \frac{5}{n+1} \to 0$, converge (on utilise $(n+1)! = (n+1)\,n!$).

> [!warning] Pièges
> - Terme $\to 0$ ne suffit **pas** pour converger ($\sum \frac1n$ diverge).
> - Une somme qui commence à $n = 1$ n'a pas la même valeur qu'à $n = 0$.

## 15. Polynômes : racine évidente et division euclidienne

Si $P(a) = 0$, alors $P(x) = (x - a)\,Q(x)$. On trouve $Q$ par **division euclidienne** : on divise le terme dominant, on multiplie, on soustrait, on recommence.

**Exemple résolu :** $P(x) = x^3 - 4x^2 + x + 6$.

1. Racine évidente : $P(-1) = -1 - 4 - 1 + 6 = 0$.
2. Division par $(x + 1)$ :
   - $x^3 \div x = x^2$ ; $x^2(x + 1) = x^3 + x^2$ ; reste $-5x^2 + x + 6$.
   - $-5x^2 \div x = -5x$ ; $-5x(x + 1) = -5x^2 - 5x$ ; reste $6x + 6$.
   - $6x \div x = 6$ ; $6(x + 1) = 6x + 6$ ; reste $0$.
3. $P(x) = (x + 1)(x^2 - 5x + 6) = (x + 1)(x - 2)(x - 3)$, racines $-1$, $2$, $3$.

> [!tip] À retenir
> Teste les diviseurs du terme constant ($\pm 1, \pm 2, \dots$). Soustrais **toute** la ligne entre parenthèses. Le reste doit valoir $0$.

## 16. Interpolation de Lagrange

Pour passer par $n + 1$ points $(x_i, y_i)$ avec un polynôme de degré $\leq n$ :

$$L_i(x) = \prod_{j \neq i} \frac{x - x_j}{x_i - x_j} \qquad Q(x) = \sum_i y_i\,L_i(x)$$

$L_i$ vaut $1$ en $x_i$ et $0$ aux autres abscisses.

**Exemple résolu :** points $(0\,;\,1)$, $(1\,;\,3)$, $(2\,;\,7)$.

1. $L_0(x) = \frac{(x - 1)(x - 2)}{(0 - 1)(0 - 2)} = \frac{(x - 1)(x - 2)}{2}$.
2. $L_1(x) = \frac{(x - 0)(x - 2)}{(1 - 0)(1 - 2)} = -x(x - 2)$.
3. $L_2(x) = \frac{(x - 0)(x - 1)}{(2 - 0)(2 - 1)} = \frac{x(x - 1)}{2}$.
4. $Q = 1 \cdot L_0 + 3 L_1 + 7 L_2 = \frac{x^2 - 3x + 2}{2} - 3x^2 + 6x + \frac{7x^2 - 7x}{2} = x^2 + x + 1$.
5. Contrôle : $Q(0) = 1$ ✓, $Q(1) = 3$ ✓, $Q(2) = 7$ ✓.

> [!tip] À retenir
> Contrôle $L_i(x_i) = 1$, puis vérifie $Q$ sur **tous** les points : ça attrape toutes les erreurs de signe.

## 17. Développements limités en 0

Les trois DL de base (à connaître par cœur) :

$$e^x = 1 + x + \frac{x^2}{2} + o(x^2) \qquad \ln(1 + x) = x - \frac{x^2}{2} + o(x^2) \qquad \frac{1}{1 - x} = 1 + x + x^2 + o(x^2)$$

- **Substitution** : on remplace $x$ par $(-x)$, $(3x)$… **entre parenthèses** : $(-x)^2 = x^2$, $(3x)^2 = 9x^2$.
- **Somme / différence** : on additionne les DL terme à terme.
- **Limite $\frac00$** : on remplace par le DL jusqu'à l'ordre du dénominateur.
- **Valeur approchée** : on remplace $x$ par un petit nombre dans le polynôme.

**Exemples résolus :**

1. $e^{-2x} = 1 - 2x + \frac{4x^2}{2} = 1 - 2x + 2x^2 + o(x^2)$.
2. $\frac{1}{1 + 2x} = 1 - 2x + 4x^2 + o(x^2)$ (on remplace $x$ par $-2x$ dans $\frac{1}{1 - x}$).
3. $e^x + \ln(1 + x) = 1 + 2x + 0 \cdot x^2 + o(x^2) = 1 + 2x + o(x^2)$.
4. $\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ : numérateur $= \frac{x^2}{2} + o(x^2)$, limite $\frac12$.
5. $e^{0{,}1} \approx 1 + 0{,}1 + \frac{0{,}01}{2} = 1{,}105$ (vraie valeur $1{,}10517\dots$).

> [!warning] Pièges
> - Oublier la factorielle dans $e^x$ ($\frac{x^2}{2}$, pas $x^2$).
> - Oublier les parenthèses dans une substitution.
> - S'arrêter à l'ordre $1$ pour une limite divisée par $x^2$ (on trouve $\frac00$ à nouveau).

## 18. Ce qu'il faut savoir faire au partiel

| On te demande… | Méthode |
|---|---|
| $\cap$, $\cup$, $\setminus$ | Repérer les éléments communs, puis garder / ajouter / retirer |
| Contraposée, négation, réciproque | Nier et échanger / « $A$ et non $B$ » / échanger seulement |
| Vrai ou faux avec $\forall$, $\exists$ | Lire dans l'ordre ; donner $y$ en fonction de $x$, ou trouver un contre-exemple |
| Relation d'équivalence | Réflexive, symétrique, transitive avec « $= nk$ » ; $n$ classes |
| Une somme | Linéarité + formules ; vérifier $n = 1$, $n = 2$ |
| Une somme télescopique | Premier terme $-$ dernier terme |
| Équation avec $\ln$ | Domaine, regrouper, résoudre, éliminer |
| Une limite | Croissances comparées ou DL |
| Une dérivée | Forme, puis formule ; factoriser |
| Une primitive, une intégrale | Formules, vérifier en dérivant ; $F(b) - F(a)$ |
| Convexité | Signe de $f''$ ; inflexion $(a, f(a))$ |
| Famille libre ? Base ? | Système $\sum a_i v_i = 0$ ; isoler une inconnue |
| $u_{n+1} = au_n + b$ | Point fixe, $v_n = u_n - \ell$ géométrique, $u_n = \ell + (u_0 - \ell)a^n$ |
| Nature d'une série | Terme $\to 0$ ? Géométrique, Riemann, équivalent, d'Alembert |
| Factoriser un polynôme | Racine évidente, division euclidienne, discriminant |
| Lagrange | Un $L_i$ par point, $Q = \sum y_i L_i$, vérifier sur les points |
| DL, limite, approximation | DL de base, substitution entre parenthèses |
