# Suites et séries

## Définitions

- **Suite explicite** : $u_n = f(n)$, on remplace $n$.
- **Suite récurrente** : $u_{n+1} = f(u_n)$ et $u_0$ donné, on calcule terme après terme (comme une boucle).
- **Converge vers $\ell$** : $u_n$ aussi proche qu'on veut de $\ell$ quand $n$ grandit. Limite **unique**.
- **Diverge** : pas de limite, vers l'infini ($2n$) ou en oscillant ($(-1)^n$).
- **Croissante** : chaque terme $\ge$ le précédent. **Majorée par $M$** : tous les termes $\le M$. **Minorée** : il existe un plancher.
- **Point fixe** : $\ell$ tel que $\ell = f(\ell)$.
- **Somme partielle** : $S_N = \sum_{n=0}^{N} u_n = u_0 + u_1 + \dots + u_N$. La **série** $\sum u_n$ converge si $(S_N)$ converge.
- **Série entière** : $\sum_{n=0}^{+\infty} a_n x^n$ ; converge près de $0$, frontière = **rayon de convergence**.
- **Factorielle** : $n! = 1 \times 2 \times \dots \times n$, $0! = 1$ ($1, 1, 2, 6, 24, 120$).

## Formules

| | Arithmétique | Géométrique |
|---|---|---|
| Récurrence | $u_{n+1} = u_n + r$ | $u_{n+1} = q \times u_n$ |
| Explicite | $u_n = u_0 + n\,r$ | $u_n = u_0 \times q^n$ |
| Comportement | diverge si $r \neq 0$ | $\to 0$ si $\lvert q \rvert < 1$, diverge si $\lvert q \rvert > 1$ |

| $q$ | $q^n$ |
|---|---|
| $-1 < q < 1$ | tend vers $0$ |
| $q = 1$ | constante |
| $q = -1$ | oscille entre $1$ et $-1$ |
| $q > 1$ | diverge vers $+\infty$ |
| $q < -1$ | oscille de plus en plus fort |

| Notion | Formule |
|---|---|
| Arithmético-géométrique $u_{n+1} = a\,u_n + b$ | $\ell = \dfrac{b}{1 - a}$ ($a \neq 1$), $u_n = \ell + (u_0 - \ell)\,a^n$ |
| Somme géométrique finie ($q \neq 1$) | $\sum_{n=0}^{N} q^n = \dfrac{1 - q^{N+1}}{1 - q}$ |
| Série géométrique, $\lvert q \rvert < 1$ | $\sum_{n=0}^{+\infty} q^n = \dfrac{1}{1 - q}$ ; diverge si $\lvert q \rvert \ge 1$ |
| Exponentielle (converge pour tout $x$) | $e^x = \sum_{n=0}^{+\infty} \dfrac{x^n}{n!} = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \dots$ |
| Descente de gradient | $\theta_{n+1} = (1 - \eta)\,\theta_n$, $\theta_n = \theta_0 (1 - \eta)^n$, converge $\iff 0 < \eta < 2$ |

## Théorèmes

- **Monotone et bornée** : croissante + majorée ⇒ converge ; décroissante + minorée ⇒ converge (limite pas forcément égale au majorant : seulement $\le M$).
- **Critère grossier** : si $u_n$ ne tend pas vers $0$ (ou n'a pas de limite), $\sum u_n$ **diverge**. Si $u_n \to 0$ : ne permet **pas** de conclure.

## Méthodes

- **Limite** : un nombre fixe sur quelque chose qui grandit → $0$ ; un morceau qui tend vers $0$ disparaît d'une somme ; $\dfrac{an + b}{n} = a + \dfrac{b}{n} \to a$.
- **Monotone et bornée** : sens de variation = le morceau qui bouge grandit ou rétrécit ; borne = son signe.
- **Arithmético-géométrique** : 1) point fixe $\ell = a\ell + b$ ; 2) $v_n = u_n - \ell$ géométrique de raison $a$, $v_0 = u_0 - \ell$ ; 3) $u_n = \ell + v_0\,a^n$ ; contrôle avec $n = 0$ et $n = 1$. $\lvert a \rvert < 1$ ⇒ converge vers $\ell$.
- **Somme qui commence à $n = 1$** : retirer le terme $q^0 = 1$.
- **Diagramme en escalier** : courbe $y = f(x)$ et droite $y = x$, point fixe au croisement. Pente $a > 0$ : escalier ; $a < 0$ : spirale ; $\lvert a \rvert < 1$ : se rapproche de $\ell$, $\lvert a \rvert > 1$ : s'éloigne.

## Pièges

- $u_n \to 0$ ne garantit **pas** que la série converge ($\sum \frac{1}{n}$ diverge).
- Raison négative ≠ divergence : c'est $\lvert q \rvert$ qui compte.
- $q^{N+1}$ (et pas $q^N$) : il y a $N + 1$ termes de $0$ à $N$.
- $\dfrac{1}{1 - q}$ interdit si $\lvert q \rvert \ge 1$.
- $u_0 \times q^n$, pas $(u_0 \times q)^n$ ; $u_0 + n\,r$, pas $u_0\,n + r$.
- Écart de départ $u_0 - \ell$ (pas $\ell - u_0$) ; raison $a$ (pas $b$) ; $1 - (-0{,}5) = 1{,}5$.
- Croissante seule ne suffit pas (il faut aussi majorée) ; un seul terme ne prouve rien.
- Récurrence : le premier calcul donne $u_1$, pas $u_0$.
