# Exponentielle et logarithme

## Définitions

- **Exponentielle** $e^x$ : définie sur tout $\mathbb{R}$, toujours $e^x > 0$ ; $e \approx 2{,}718$.
- **Logarithme népérien** $\ln$ : réciproque de $\exp$, défini pour $x > 0$ seulement. $\ln x$ = la puissance de $e$ qui donne $x$.
- **Logarithme en base $a$** ($a > 0$, $a \neq 1$) : $\log_a(x) = \dfrac{\ln x}{\ln a}$ ; $\log_a(x) = n \iff a^n = x$.
- **$\log_2 n$** : nombre de divisions par 2 pour arriver à 1 = étapes d'une recherche dichotomique.
- **Convexe** : courbe sous ses cordes, $f'' > 0$. **Concave** : courbe au-dessus de ses cordes, $f'' < 0$.
- **$\ll$** : « est négligeable devant ».

## Formules

| Exponentielle | Logarithme ($a, b > 0$) |
|---|---|
| $e^{a+b} = e^a \times e^b$ | $\ln(ab) = \ln a + \ln b$ |
| $e^{a-b} = \dfrac{e^a}{e^b}$ | $\ln\dfrac{a}{b} = \ln a - \ln b$ |
| $(e^a)^n = e^{na}$ | $\ln(a^n) = n \ln a$ |
| $e^{-a} = \dfrac{1}{e^a}$ | $\ln\dfrac{1}{a} = -\ln a$ |
| $e^0 = 1$ | $\ln 1 = 0$, $\ln e = 1$ |

- $\ln(e^x) = x$ pour tout $x$ ; $e^{\ln x} = x$ pour $x > 0$.
- $a^x = e^{x \ln a}$. $\log_a(a^n) = n$, $\log_a(a) = 1$, $\log_a(1) = 0$.
- Repères : $2^{10} = 1\,024 \approx 10^3$, $\log_2 10 \approx 3{,}32$, $\ln 10 \approx 2{,}3$.

| Fonction | Dérivée | Limites | Forme |
|---|---|---|---|
| $e^x$ | $e^x$ | $0$ en $-\infty$, $+\infty$ en $+\infty$ | croissante, convexe |
| $e^{u}$ | $u'\, e^{u}$ | | |
| $\ln x$ | $\dfrac{1}{x}$ ($f'' = -\dfrac{1}{x^2}$) | $-\infty$ en $0^+$, $+\infty$ en $+\infty$ | croissante, concave |
| $\ln u$ | $\dfrac{u'}{u}$ | | |
| $uv$ | $u'v + uv'$ | | |
| $\dfrac{u}{v}$ | $\dfrac{u'v - uv'}{v^2}$ | | |

- Signe de $\ln x$ : $< 0$ sur $]0, 1[$, $0$ en $1$, $> 0$ sur $]1, +\infty[$.

| Équation / inéquation | Solution |
|---|---|
| $e^x = a$ ($a > 0$) | $x = \ln a$ (aucune solution si $a \le 0$) |
| $\ln x = b$ | $x = e^b$ |
| $e^x > a$ ($a > 0$) | $x > \ln a$ |
| $\ln x \le b$ | $0 < x \le e^b$ |

- **Croissances comparées** : $\ln x \ll x^a \ll e^x$ ($a > 0$) ; $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$, $\lim\limits_{x \to +\infty} \dfrac{x}{e^x} = 0$, $\dfrac{e^x}{x} \to +\infty$.
- **Complexités** : $O(\log n) \ll O(n) \ll O(n \log n) \ll O(n^2) \ll O(2^n)$.
- **Doublement** tous les $T$ : $Q(t) = Q_0 \times 2^{t/T} = Q_0\, e^{kt}$ avec $k = \dfrac{\ln 2}{T}$.
- **Linéarisation** : $y = a\,e^{bx} \Rightarrow z = \ln y = \ln a + b\,x$ (pente $b$, ordonnée à l'origine $\ln a$).
- **Log-loss** : $\text{perte}(\hat{p}, y) = -\big(y \ln \hat{p} + (1 - y)\ln(1 - \hat{p})\big)$ = $-\ln$(probabilité donnée à la vraie classe).
- Second degré $ax^2 + bx + c = 0$ : $\Delta = b^2 - 4ac$, si $\Delta > 0$ : $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.

## Méthodes

- **Regrouper en $\ln N$** : coefficients en exposant ($n \ln a = \ln a^n$), puis somme → produit, différence → quotient.
- **Domaine** : une condition « intérieur $> 0$ » par $\ln$, toutes vraies à la fois.
- **Équation** : condition, isoler $e^{\dots}$ ou $\ln$, appliquer la réciproque, isoler $x$, éliminer les candidats hors domaine.
- **Inéquation** : $\exp$ et $\ln$ croissantes → le sens ne change jamais ; ajouter $x > 0$ avec un $\ln$.
- **Grand logarithme** : faire descendre l'exposant ($\ln(10^k) = k \ln 10$) ; $\log_2(1\,024\, n) = 10 + \log_2 n$.
- **Limite $\frac{\infty}{\infty}$** : le plus haut dans $\ln x \ll x^a \ll e^x$ gagne (en bas : $0$, en haut : $+\infty$).
- **Seuil de doublement** : diviser par $Q_0$, écrire le seuil en puissance de 2 (ou passer au $\ln$).
- **Étude de fonction** : dérivée, signe de la dérivée, tableau de variations, limites aux bornes ($\frac{\ln x}{x}$ : max $\frac{1}{e}$ en $x = e$).

## Pièges

- $e^{a+b} \neq e^a + e^b$ ; $\ln(a + b) \neq \ln a + \ln b$ (aucune formule).
- $e^0 = 1$ (ni 0 ni $e$) ; $\ln 1 = 0$ mais $\ln e = 1$.
- $\ln(\dots) = 0$ veut dire $(\dots) = 1$, pas 0.
- Composée : ne pas oublier $u'$ ; produit : toujours les deux termes ; quotient : $u'v - uv'$ dans cet ordre, sur $v^2$.
- $\ln x$ monte sans plafond, même très lentement.
- $\sqrt{10^8} = 10^4$ (on divise l'exposant par 2).
- Bases différentes, valeurs différentes : $\log_{10}(10^4) = 4$, $\ln(10^4) \approx 9{,}2$.
- Valeur du maximum ($f(e)$) ≠ endroit du maximum ($x = e$).
- Log-loss avec $y = 0$ : $-\ln(1 - \hat{p})$, pas $-\ln \hat{p}$.
