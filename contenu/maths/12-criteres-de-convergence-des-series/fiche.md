# Critères de convergence des séries et synthèse

## Définitions

- **Suites équivalentes** : $u_n \sim v_n$ si $\displaystyle\lim_{n \to +\infty} \frac{u_n}{v_n} = 1$.
- **Série de Riemann** : $\sum \dfrac{1}{n^{\alpha}}$ ; **série harmonique** : $\sum \dfrac{1}{n}$ ($\alpha = 1$).
- **Série alternée** : $\sum (-1)^n u_n$ avec $u_n \ge 0$.

## Formules

| Critère (admis) | Énoncé |
|---|---|
| Grossier | $u_n$ ne tend pas vers $0$ ⇒ $\sum u_n$ diverge ($u_n \to 0$ : aucune conclusion) |
| Équivalents | $u_n \sim v_n$, $u_n, v_n \ge 0$ ⇒ $\sum u_n$ et $\sum v_n$ ont la **même nature** |
| Riemann | $\sum_{n=1}^{+\infty} \dfrac{1}{n^{\alpha}}$ converge $\iff \alpha > 1$ |
| D'Alembert ($u_n > 0$) | $L = \lim \dfrac{u_{n+1}}{u_n}$ : $L < 1$ converge, $L > 1$ diverge, $L = 1$ aucune conclusion |
| Séries alternées | $u_n$ positive, décroissante, de limite $0$ ⇒ $\sum (-1)^n u_n$ converge |

- $\sqrt n = n^{1/2}$, $n\sqrt n = n^{1{,}5}$ ; un coefficient devant ne change pas la nature ($\sum \frac{3}{n^2}$ converge).
- $(n + 1)! = (n + 1) \times n!$ et $q^{n+1} = q \times q^n$.
- $\sum \frac{(-1)^n}{n}$ converge alors que $\sum \frac{1}{n}$ diverge.

## Méthodes

- **Équivalent d'une fraction** : terme dominant du haut sur terme dominant du bas, coefficient compris ($\frac{3n + 2}{n^3 + 1} \sim \frac{3}{n^2}$).
- **Équivalent + Riemann** : équivalent $\frac{c}{n^{\alpha}}$, puis converge si $\alpha > 1$, diverge sinon ; même nature pour la série de départ.
- **D'Alembert** : écrire $u_{n+1}$ (remplacer **chaque** $n$), multiplier par l'inverse de $u_n$, simplifier puissances et factorielles, comparer la limite à 1.

| Ordre de la boîte à outils | Si oui |
|---|---|
| 1. $u_n$ ne tend pas vers $0$ ? | diverge (critère grossier) |
| 2. Puissance de $n$ (fraction de polynômes, racines) ? | équivalent, puis Riemann |
| 3. $q^n$ ou $n!$ ? | d'Alembert |
| 4. $\sum (-1)^n u_n$, $u_n$ positive décroissante vers $0$ ? | critère des séries alternées |

## Synthèse du module

| Bloc | Objet | Lien IABD |
|---|---|---|
| Fondations logiques | ensembles, logique, quantificateurs, sommes | SQL (`UNION`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING`), agrégats |
| Fonctions de référence | exponentielle, logarithme, convexité, sigmoïde | croissance de données, $O(\log n)$, log-loss, régression logistique |
| Dynamique | suites, séries, convergence | convergence d'un algorithme itératif, taux d'apprentissage |
| Approximation | polynômes, interpolation, DL, reste de Taylor | régression, approximation numérique, sur-ajustement |

- Fils rouges : **approcher, modéliser** (DL, équivalent, exponentielle, suite) ; **décomposer** ; **admettre** pour se concentrer sur l'usage.

## Pièges

- $u_n \to 0$ ne suffit jamais : $\sum \frac{1}{n}$ diverge.
- $\alpha = 1$ diverge : il faut $\alpha > 1$ **strictement**.
- D'Alembert avec $L = 1$ ($\frac{1}{n}$ comme $\frac{1}{n^2}$) : changer de méthode.
- Séries alternées : les trois conditions sont obligatoires ($(-1)^n \frac{n + 1}{n}$ : $u_n \to 1$, diverge par le critère grossier).
- Équivalent : garder le terme dominant, pas la constante.
