# Sigmoïde et révision approfondie

## Définitions

- **Sigmoïde** : $\sigma(x) = \dfrac{1}{1 + e^{-x}}$ ; transforme un score réel en probabilité **strictement entre 0 et 1** (régression logistique, fonction d'activation).
- **Sortie d'un classifieur** : $\hat p = \sigma(\text{score})$, probabilité de la classe 1.
- **Confiance** : distance de $\hat p$ à $0{,}5$ ($\hat p$ proche de $0{,}5$ = incertitude maximale).

## Formules

| Sigmoïde | Valeur |
|---|---|
| $\sigma(0)$ | $0{,}5$ |
| Limites | $\sigma(x) \to 1$ en $+\infty$, $\sigma(x) \to 0$ en $-\infty$ (jamais atteintes) |
| Symétrie | $\sigma(-x) = 1 - \sigma(x)$, donc $\sigma(x) + \sigma(-x) = 1$ |
| $1 - \sigma(x)$ | $\dfrac{e^{-x}}{1 + e^{-x}} = \dfrac{1}{1 + e^{x}}$ |
| Dérivée (admise) | $\sigma'(x) = \sigma(x)\,\big(1 - \sigma(x)\big)$ |
| Maximum de $\sigma'$ | en $x = 0$, $\sigma'(0) = 0{,}25$ ; $\sigma'(-x) = \sigma'(x)$ |

- Repères : $\sigma(2) \approx 0{,}881$, $\sigma(-2) \approx 0{,}119$, $\sigma'(\pm 2) \approx 0{,}105$.
- $\sigma(x)$ proche de 0 ou de 1 ⇒ $\sigma'(x)$ presque nulle.
- Log-loss avec $y = 0$ : $-\ln(1 - \hat p)$ ; une erreur commise avec assurance est très pénalisée.
- $\cos(x) \approx 1 - \dfrac{x^2}{2}$ près de 0, reste de l'ordre de $\dfrac{x^4}{24}$ (pour $e^x$ : $\dfrac{x^3}{6}$).

## Méthodes

- **Calculer $\sigma(-a)$** : $\dfrac{1}{1 + e^{a}}$, ou $1 - \sigma(a)$ sans recalculer.
- **Étude de $x^k e^{-x}$** : $(e^{-x})' = -e^{-x}$ ; $e^{-x} > 0$, donc le signe de la dérivée est celui de l'autre facteur ; en $+\infty$, forme « $\infty \times 0$ » tranchée par $x \ll e^{x}$ (limite 0). Exemple : $x\,e^{-x}$, dérivée $(1 - x)\,e^{-x}$, maximum $\frac{1}{e}$ en $x = 1$.
- **Division posée par $(x - x_0)$** : diviser le terme de plus haut degré par $x$, retirer (terme $\times (x - x_0)$), recommencer ; reste 0 si $x_0$ est racine.
- **Racine double** : si le quotient $Q$ s'annule encore en $x_0$, alors $(x - x_0)^2$ divise $P$.

## Pièges

- $\sigma(-2) = \dfrac{1}{1 + e^{2}}$ : $-(-2) = +2$.
- $\sigma'(0) = 0{,}25$, pas $0{,}5$ (faire le produit $\sigma(1 - \sigma)$).
- Ne pas perdre le moins de $(e^{-x})' = -e^{-x}$.
- Reste : diviser par $6$ ou $24$ ; $0{,}1^3 = 0{,}001$.
