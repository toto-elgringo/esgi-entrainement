# Étude de fonctions

## Définitions

- **Continue** en $x_0$ : pas de saut (tracée sans lever le crayon). Non définie en $x_0$ ⇒ pas continue en $x_0$.
- **Dérivable** en $x_0$ : tangente unique (ni pointe ni saut). **Nombre dérivé** $f'(x_0)$ = pente de la tangente : $f'(x_0) = \lim\limits_{h \to 0} \dfrac{f(x_0 + h) - f(x_0)}{h}$.
- **Pente** de $y = ax + b$ : le nombre $a$ devant $x$ ($a > 0$ monte, $a < 0$ descend, $a = 0$ horizontale).
- **Cercle trigonométrique** (rayon 1) : l'angle $\theta$ donne le point $(\cos\theta, \sin\theta)$ ; $\cos$ = abscisse, $\sin$ = ordonnée.
- **Primitive** : $F' = f$ ; définie à une constante près ($F + C$).
- **Intégrale** : aire algébrique entre la courbe et l'axe (en dessous de l'axe = négatif).
- **Débit** : son intégrale sur une période = **total accumulé**.

## Formules

| Fonction | Valeurs interdites |
|---|---|
| polynôme | aucune : continu sur $\mathbb{R}$ |
| fraction $\dfrac{A}{B}$ | $B = 0$ |
| $\ln(\dots)$ | intérieur $\leq 0$ |

| $f(x)$ | $f'(x)$ | Une primitive $F(x)$ |
|---|---|---|
| $k$ | $0$ | $kx$ |
| $x^n$ | $n\,x^{n-1}$ | $\dfrac{x^{n+1}}{n+1}$ ($n \neq -1$) |
| $\dfrac{1}{x}$ ($x > 0$) | $-\dfrac{1}{x^2}$ | $\ln x$ |
| $e^x$ | $e^x$ | $e^x$ |
| $e^{ax}$ | $a\,e^{ax}$ | $\dfrac{1}{a}e^{ax}$ ($a \neq 0$) |
| $\ln x$ | $\dfrac{1}{x}$ | |
| $\sin x$ | $\cos x$ | $-\cos x$ |
| $\cos x$ | $-\sin x$ | $\sin x$ |
| $\tan x$ | $1 + \tan^2 x = \dfrac{1}{\cos^2 x}$ | |

| Règle | Dérivée |
|---|---|
| Somme, constante | $(u + v)' = u' + v'$, $(k\,u)' = k\,u'$ |
| Produit | $(uv)' = u'v + uv'$ |
| Quotient | $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$ ; $\left(\dfrac{1}{v}\right)' = \dfrac{-v'}{v^2}$ |
| Composée | $\big(u(v(x))\big)' = v'(x) \times u'\big(v(x)\big)$ |
| $e^{v}$, $\ln v$, $v^n$ | $v'\,e^{v}$, $\dfrac{v'}{v}$, $n\,v^{n-1}\,v'$ |
| $\sin v$, $\cos v$ | $v' \cos v$, $-v' \sin v$ |

| $x$ | $0$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |
|---|---|---|---|---|---|
| $\sin x$ | $0$ | $1$ | $0$ | $-1$ | $0$ |
| $\cos x$ | $1$ | $0$ | $-1$ | $0$ | $1$ |

- $\sin$, $\cos$ : continues sur $\mathbb{R}$, à valeurs dans $[-1, 1]$, période $2\pi$.
- $\tan x = \dfrac{\sin x}{\cos x}$, non définie en $x = \dfrac{\pi}{2} + k\pi$ (sur $[0, 2\pi]$ : $\frac{\pi}{2}$ et $\frac{3\pi}{2}$).
- $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a) = \Big[F(x)\Big]_a^b$.
- Descente de gradient : $x \leftarrow x - \eta\,f'(x)$ (sens opposé au signe de la dérivée).

## Méthodes

- **Continuité au raccord** : les deux formules au point de raccord ; égales = continue, différentes = saut.
- **Dérivabilité au raccord** : même valeur **et** même pente (dériver chaque morceau, **puis** remplacer $x$ par le point).
- **Minimum** : $f'(x) = 0$ donne $x_0$ (**où**) ; $f'$ négative avant, positive après ; $f(x_0)$ donne la **valeur**.
- **Signe de $f'$** : $> 0$ monte, $< 0$ descend, $= 0$ tangente horizontale.
- **Trigo** : placer le point sur le cercle, lire l'abscisse ($\cos$) ou l'ordonnée ($\sin$).
- **Primitive** : monter la puissance et diviser par la nouvelle ; somme terme à terme ; facteur constant devant ; vérifier en dérivant.
- **Intégrale** : primitive, puis $F(\text{haut}) - F(\text{bas})$.

## Pièges

- Dérivable ⇒ continue, pas l'inverse : $|x|$ est continue en 0 mais a une pointe (pentes $-1$ et $+1$).
- $(uv)' \neq u'v'$ ; quotient : $u'v - uv'$ dans cet ordre, $v^2$ en bas, le moins porte sur toute la parenthèse.
- Composée : ne pas oublier la dérivée de l'intérieur ($(e^{3x})' = 3e^{3x}$).
- $(kx)' = k$ (pas 0) ; primitive de $k$ = $kx$ (pas $k$).
- Pas de $\dfrac{x^{n+1}}{n+1}$ pour $n = -1$ : primitive de $\dfrac{1}{x}$ = $\ln x$.
- Le moins n'apparaît qu'en dérivant $\cos$ ; primitive de $\sin$ = $-\cos$.
- $e^0 = 1$ (pas 0), $\ln 1 = 0$ aux bornes.
- Pente en un point : remplacer $x$ dans $f'$, pas dans $f$.
- Courbe sous l'axe ⇒ intégrale négative (normal).
