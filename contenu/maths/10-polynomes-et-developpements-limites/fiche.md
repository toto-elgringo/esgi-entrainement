# Polynômes, interpolation et développements limités

## Définitions

- **Polynôme de degré $n$** : $P(x) = a_n x^n + \dots + a_1 x + a_0$ avec $a_n \neq 0$ ($a_i$ = coefficients).
- **Racine** : $x_0$ tel que $P(x_0) = 0$ (la courbe coupe l'axe horizontal).
- **Racine double** : apparaît deux fois dans la factorisation ($(x - 3)^2$) ; compte pour deux.
- **Nombre $i$** : $i^2 = -1$ ($\sqrt{-25} = 5i$).
- **Interpolation** : polynôme qui passe **exactement** par des points ; estimer **entre** les mesures. **Extrapolation** : en dehors (peu fiable).
- **Développement limité (DL)** : polynôme qui approche une fonction **près d'un point**.
- **Reste** $R_2(x) = O(x^3)$ : erreur du DL d'ordre 2, de l'ordre de $x^3$.
- **Régression** : polynôme qui passe **au plus près** de beaucoup de points bruités. **Sur-ajustement** (overfitting) : polynôme de grand degré qui colle au bruit et oscille entre les points.

## Formules

| Notion | Formule |
|---|---|
| Discriminant | $\Delta = b^2 - 4ac$ |
| $\Delta > 0$ | $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | racine double $x = -\dfrac{b}{2a}$ |
| $\Delta < 0$ | $x = \alpha \pm i\beta$, $\alpha = -\dfrac{b}{2a}$, $\beta = \dfrac{\sqrt{-\Delta}}{2a}$ (conjuguées) |
| Racine connue $x_0$ | $P(x) = (x - x_0)\,Q(x)$, $\deg Q = \deg P - 1$ |
| Lagrange | $L_i(x) = \prod_{j \neq i} \dfrac{x - x_j}{x_i - x_j}$, $P(x) = \sum_{i=0}^{n} y_i\,L_i(x)$ |
| Newton, ordre 1 | $f[x_i, x_{i+1}] = \dfrac{y_{i+1} - y_i}{x_{i+1} - x_i}$ |
| Newton, ordre 2 | $f[x_i, x_{i+1}, x_{i+2}] = \dfrac{f[x_{i+1}, x_{i+2}] - f[x_i, x_{i+1}]}{x_{i+2} - x_i}$ |
| Polynôme de Newton | $P(x) = y_0 + f[x_0, x_1](x - x_0) + f[x_0, x_1, x_2](x - x_0)(x - x_1) + \dots$ |
| Taylor ordre 2 en $0$ | $f(x) \approx f(0) + f'(0)\,x + \dfrac{f''(0)}{2}\,x^2$ |
| Tangente en $a$ (= DL ordre 1) | $y = f(a) + f'(a)(x - a)$ |
| Dérivées utiles | $(e^{kx})' = k\,e^{kx}$, $\left((1 + x)^p\right)' = p\,(1 + x)^{p - 1}$ |

| DL ordre 2 en $0$ | Terme oublié (ordre du reste) |
|---|---|
| $e^x \approx 1 + x + \dfrac{x^2}{2}$ | $\dfrac{x^3}{6}$ |
| $\ln(1 + x) \approx x - \dfrac{x^2}{2}$ | $\dfrac{x^3}{3}$ |
| $\dfrac{1}{1 - x} \approx 1 + x + x^2$ | $x^3$ |
| $\sqrt{1 + x} \approx 1 + \dfrac{x}{2} - \dfrac{x^2}{8}$ | |

- Degré $n$ : **au plus** $n$ racines réelles ; **exactement** $n$ en comptant complexes et multiplicités.
- $n + 1$ points d'abscisses différentes : **un seul** polynôme de degré au plus $n$ (Lagrange et Newton donnent le même).
- $L_i(x_i) = 1$ et $L_i(x_j) = 0$ pour $j \neq i$.
- **Écart** = $\lvert \text{vraie valeur} - \text{approximation} \rvert$ ; **erreur relative** = écart / vraie valeur. Le reste donne seulement l'**ordre de grandeur** de l'écart.

## Méthodes

- **Calculer $P(a)$** : remplacer $x$ par $(a)$, puissances avant multiplications.
- **Factoriser** : trouver une racine en essayant $1, -1, 2, -2$ ; développer $(x - x_0)(ax^2 + bx + c)$, identifier les coefficients ; racines de $P$ = $x_0$ + racines de $Q$.
- **Lagrange** : numérateur de $L_i$ = produit des $(x - x_j)$ des autres points ; dénominateur = ce produit en $x = x_i$ ; vérifier $P(x_i) = y_i$.
- **Newton** : tableau en colonnes, la première valeur de chaque colonne est un coefficient ; nouveau point = une ligne de plus et un terme de plus (coefficient nul : le point était déjà sur la courbe).
- **Utiliser un DL** : écrire le nombre sous la forme $e^x$, $\ln(1 + x)$ ou $\dfrac{1}{1 - x}$ avec $x$ petit ($\ln(0{,}9)$ : $x = -0{,}1$).
- **Construire un DL** : tableau $f(0)$, $f'(0)$, $f''(0)$, puis Taylor ; ou substitution dans un DL connu ($e^{-x}$ : $u = -x$, $(kx)^2 = k^2 x^2$).
- **Choisir** : peu de points fiables → interpolation ; beaucoup de points bruités → régression de petit degré.

## Pièges

- $(-2)^3 = -8$, $(-2)^2 = 4$ ; $-3x^2 = -3 \times (x^2)$.
- $x^2 + c$ avec $c > 0$ : aucune racine réelle.
- Racine $x_0 = 4$ → facteur $(x - 4)$ ; racine $-4$ → $(x + 4)$.
- $\alpha = -\dfrac{b}{2a}$ (signe moins) ; $\beta$ aussi divisé par $2a$, pris positif.
- Lagrange : dénominateur $x_i - x_j$ (le point allumé moins les autres).
- Newton ordre 2 : diviser par $x_{i+2} - x_i$ (premier et dernier $x$), pas $x_{i+2} - x_{i+1}$ ; $x(x - 1) \neq x^2$.
- Diviser $f''(0)$ par $2$. $\ln(1 + x)$ : pas de constante, moins devant $x^2$ ; $\dfrac{1}{1 - x}$ : aucun $\dfrac{1}{2}$.
- Un DL n'est valable que **près de 0** ($e^3$ : $8{,}5$ au lieu de $20{,}1$).
