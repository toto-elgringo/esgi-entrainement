# Entraînement type examen

Ce chapitre rassemble les sujets de révision du module : les trois **contrôles flash** du CC1 (séances 1 à 4), le **contrôle flash** et l'**entraînement type examen** de la séance 8, et l'**examen blanc** (2 h, sans calculatrice ni document). Le cours ci-dessous est la **fiche récap** du formulaire de révision, avec pour chaque bloc la méthode à appliquer et un exemple résolu. Les exercices reprennent les sujets ; les questions déjà travaillées dans un autre chapitre n'y sont pas répétées (le chapitre est indiqué).

> [!tip] Conseils d'examen
> - Sans calculatrice : garde les valeurs exactes ($\ln 5$, $e^{3}$, $\frac{1}{1 + e^{2}}$) au lieu de chercher des décimales.
> - « Justifier » = citer la règle utilisée (critère grossier, Riemann, monotone et bornée…) en une phrase.
> - Vérifie chaque résultat quand c'est possible : remplacer une racine dans le polynôme, recalculer $P(x_i)$ pour une interpolation.

## 1. Ensembles et relations

| Formule | Sens |
|---|---|
| $A \cup B$, $A \cap B$, $A \setminus B$, $\overline{A}$ | union, intersection, différence, complémentaire |
| $\overline{A \cup B} = \overline{A} \cap \overline{B}$ ; $\overline{A \cap B} = \overline{A} \cup \overline{B}$ | lois de De Morgan |
| $A \times B = \{(a, b) \mid a \in A, b \in B\}$ | produit cartésien |

**Exemple résolu :** $A = \{2, 4, 6, 8\}$, $B = \{4, 5, 6, 7\}$ dans $E = \{1, \dots, 8\}$.

1. $A \cap B$ : on parcourt $A$ et on garde ce qui est aussi dans $B$ : $\{4, 6\}$.
2. $A \cup B$ : tout ce qui est dans l'un ou l'autre, sans répétition : $\{2, 4, 5, 6, 7, 8\}$.
3. $A \setminus B$ : les éléments de $A$ **qui ne sont pas** dans $B$ : $\{2, 8\}$.
4. $\overline{A}$ : les éléments de $E$ qui ne sont pas dans $A$ : $\{1, 3, 5, 7\}$.

**Relations binaires.** Une **relation d'équivalence** est réflexive, symétrique et transitive ; elle découpe l'ensemble en **classes** (→ `GROUP BY`). Une **relation d'ordre** est réflexive, antisymétrique et transitive (→ `ORDER BY`).

**Exemple résolu :** sur $\mathbb{Z}$, $x\,R\,y \iff x - y$ est un multiple de $6$.

1. Réflexive : $x - x = 0 = 0 \times 6$ ✓.
2. Symétrique : si $x - y = 6k$, alors $y - x = 6(-k)$ ✓.
3. Transitive : si $x - y = 6k$ et $y - z = 6k'$, alors $x - z = (x - y) + (y - z) = 6(k + k')$ ✓.
4. Classe de $1$ : les $y$ tels que $1 - y$ soit un multiple de $6$, soit $\{\dots, -11, -5, 1, 7, 13, \dots\} = \{1 + 6k \mid k \in \mathbb{Z}\}$.
5. Nombre de classes : une par reste possible dans la division par $6$ ($0$ à $5$), donc **6 classes**.

**À retenir :** « multiple de $n$ » ⇒ $n$ classes ; « même parité » ⇒ 2 classes (pairs, impairs).

## 2. Logique et quantificateurs

| Règle | Formule |
|---|---|
| Négation d'une implication | $\neg(P \Rightarrow Q) \equiv P \wedge \neg Q$ |
| Contraposée (même valeur de vérité) | $P \Rightarrow Q$ devient $\neg Q \Rightarrow \neg P$ |
| Négation de « pour tout » | $\neg(\forall x, P(x)) \equiv \exists x, \neg P(x)$ |
| Négation de « il existe » | $\neg(\exists x, P(x)) \equiv \forall x, \neg P(x)$ |

**Exemple résolu :** « si $n$ est un multiple de $4$, alors $n$ est pair ».

- **Contraposée** : on nie les deux morceaux **et** on les échange : « si $n$ est impair, alors $n$ n'est pas un multiple de $4$ ». Elle est vraie si et seulement si la phrase de départ l'est.
- **Négation** : « $P$ et non $Q$ » : « $n$ est un multiple de $4$ **et** $n$ est impair ». Ce n'est plus une implication !

> [!warning] Le piège classique
> La négation d'une implication n'est **pas** une autre implication (« si $n$ n'est pas multiple de $4$, alors $n$ est impair » est faux). C'est un « et ».

**Ordre des quantificateurs.** $\forall x, \exists y$ : le $y$ peut changer avec $x$. $\exists y, \forall x$ : **un seul** $y$ pour tous les $x$, c'est plus fort.

**Exemple résolu :** dans $\mathbb{Z}$.

- $\forall x, \exists y, y = x - 5$ : **vrai**, pour chaque $x$ on prend $y = x - 5$ (un $y$ différent pour chaque $x$).
- $\exists y, \forall x, y = x - 5$ : **faux**, un $y$ fixé ne peut pas valoir à la fois $0 - 5$ et $1 - 5$ (essayer $x = 0$ puis $x = 1$).

**À retenir :** négation de « si $P$ alors $Q$ » = « $P$ et non $Q$ » ; $\exists y\,\forall x$ est plus fort que $\forall x\,\exists y$.

## 3. Sommes et produits

| Formule | Exemple |
|---|---|
| $\displaystyle\sum_{k=1}^{n} k = \frac{n(n + 1)}{2}$ | $\sum_{k=1}^{10} k = \frac{10 \times 11}{2} = 55$ |
| Linéarité : $\sum (a_k + b_k) = \sum a_k + \sum b_k$ ; $\sum c\,a_k = c \sum a_k$ | |
| Constante : $\displaystyle\sum_{k=1}^{n} c = n\,c$ | $\sum_{k=1}^{n} 1 = n$ |
| Changement d'indice $j = k + c$ : on décale les bornes | |
| Télescopage : $\displaystyle\sum_{k=1}^{n} (u_{k+1} - u_k) = u_{n+1} - u_1$ | |
| $\displaystyle\prod_{k=1}^{n} k = n!$ | |

**Exemple résolu :** $\displaystyle\sum_{k=1}^{n} (2k + 3)$.

1. Linéarité : $2\sum k + \sum 3$.
2. $2 \times \frac{n(n + 1)}{2} = n(n + 1) = n^2 + n$.
3. $\sum_{k=1}^{n} 3 = 3n$ (on ajoute $n$ fois $3$, pas une fois !).
4. Total : $n^2 + n + 3n = n^2 + 4n$. Contrôle pour $n = 2$ : $5 + 7 = 12 = 4 + 8$ ✓.

**Exemple résolu (télescopage) :** $\displaystyle\sum_{k=1}^{n} \frac{1}{(k + 3)(k + 4)}$, sachant que $\frac{1}{(k + 3)(k + 4)} = \frac{1}{k + 3} - \frac{1}{k + 4}$.

1. On écrit les termes : $\left(\frac14 - \frac15\right) + \left(\frac15 - \frac16\right) + \dots + \left(\frac{1}{n + 3} - \frac{1}{n + 4}\right)$.
2. Tout s'annule deux à deux sauf le premier et le dernier : $\frac14 - \frac{1}{n + 4}$.
3. Au même dénominateur : $\frac{(n + 4) - 4}{4(n + 4)} = \frac{n}{4(n + 4)}$.

> [!warning] Pièges
> $\sum a_k b_k \neq \left(\sum a_k\right)\left(\sum b_k\right)$ ; et $\sum_{k=1}^{n} c = nc$, pas $c$.

**À retenir :** linéarité pour découper, $\frac{n(n+1)}{2}$ pour la somme des entiers, télescopage = premier moins dernier.

## 4. Exponentielle, logarithme, convexité

| Exponentielle | Logarithme |
|---|---|
| $e^{a+b} = e^{a}e^{b}$ ; $e^{-a} = \frac{1}{e^{a}}$ ; $e^{0} = 1$ | $\ln(ab) = \ln a + \ln b$ ; $\ln\frac{a}{b} = \ln a - \ln b$ ; $\ln(a^n) = n\ln a$ |
| $(e^{x})' = e^{x}$, croissante, **convexe** | $(\ln x)' = \frac1x$, croissante sur $]0, +\infty[$, **concave** |
| $e^{x} \to +\infty$ en $+\infty$, $\to 0$ en $-\infty$ | $\ln 1 = 0$, $\ln e = 1$, $\log_a x = \frac{\ln x}{\ln a}$ |

$e^{\ln x} = x$ (pour $x > 0$) et $\ln(e^{x}) = x$ : ce sont des fonctions réciproques.

**Exemple résolu :** simplifier $\ln 9 - 2\ln 3 + \ln(e^{3})$.

1. $\ln 9 = \ln(3^2) = 2\ln 3$.
2. $2\ln 3 - 2\ln 3 = 0$.
3. $\ln(e^{3}) = 3$. Total : $3$.

**Exemple résolu :** résoudre $e^{5x + 2} = 3$.

1. On applique $\ln$ des deux côtés : $5x + 2 = \ln 3$.
2. $5x = \ln 3 - 2$, donc $x = \frac{\ln 3 - 2}{5}$.

Pour $\ln(\text{quelque chose}) = c$ : on écrit $\text{quelque chose} = e^{c}$, et on vérifie que l'intérieur du $\ln$ est **strictement positif** (condition d'existence).

**Convexité.** $f$ est **convexe** là où $f'' \ge 0$ (la courbe est en dessous de ses cordes, « en forme de U ») et **concave** là où $f'' \le 0$. Une fonction de perte convexe n'a pas de minimum local piège : la descente de gradient trouve le minimum global.

**Exemple résolu :** convexité de $f(x) = x^3 + 3x^2 - 2x$.

1. $f'(x) = 3x^2 + 6x - 2$.
2. $f''(x) = 6x + 6 = 6(x + 1)$.
3. $f''(x) \ge 0 \iff x \ge -1$ : $f$ est convexe sur $[-1, +\infty[$ et concave sur $]-\infty, -1]$. Le changement a lieu en $x = -1$ (point d'inflexion).

**Croissances comparées :** $\ln x \ll x \ll e^{x}$ quand $x \to +\infty$ (les quotients « plus petit sur plus grand » tendent vers $0$).

> [!warning] Pièges
> $e^{a+b} \neq e^{a} + e^{b}$ et $\ln(a + b) \neq \ln a + \ln b$.

**À retenir :** pour résoudre, on applique la fonction réciproque ; pour la convexité, on étudie le signe de $f''$.

## 5. Sigmoïde

$\sigma(x) = \frac{1}{1 + e^{-x}}$, valeurs dans $]0, 1[$, $\sigma(0) = 0{,}5$, $\sigma(-x) = 1 - \sigma(x)$, $\sigma'(x) = \sigma(x)(1 - \sigma(x))$ (admis), donc $\sigma'(0) = 0{,}25$. Détails et exercices : chapitre « Sigmoïde et révision approfondie ».

## 6. Suites

| Notion | Formule |
|---|---|
| Monotone et bornée | croissante + majorée (ou décroissante + minorée) ⇒ convergente (admis) |
| Arithmétique | $u_n = u_0 + nr$ |
| Géométrique | $u_n = u_0\,q^n$, tend vers $0$ si et seulement si $\lvert q \rvert < 1$ |
| Arithmético-géométrique $u_{n+1} = a\,u_n + b$ | point fixe $\ell = \frac{b}{1 - a}$, et $v_n = u_n - \ell$ est géométrique de raison $a$ |

**Exemple résolu :** $u_0 = 0$ et $u_{n+1} = \frac13 u_n + 4$.

1. Point fixe : $\ell = \frac13\ell + 4 \iff \frac23\ell = 4 \iff \ell = 6$.
2. $v_n = u_n - 6$ : $v_{n+1} = \frac13 u_n + 4 - 6 = \frac13(u_n - 6) = \frac13 v_n$, géométrique de raison $\frac13$.
3. $v_0 = 0 - 6 = -6$, donc $v_n = -6\left(\frac13\right)^n \to 0$ car $\left\lvert \frac13 \right\rvert < 1$.
4. $u_n = 6 + v_n \to 6$.

**Exemple résolu :** limite de $u_n = \frac{3n + 2}{n - 1}$. On divise en haut et en bas par $n$ : $\frac{3 + \frac2n}{1 - \frac1n} \to \frac{3}{1} = 3$.

**À retenir :** suite $au_n + b$ : point fixe, puis écart géométrique ; quotient de polynômes de même degré : rapport des coefficients dominants.

## 7. Séries

| Notion | Résultat |
|---|---|
| Série géométrique | $\sum_{n=0}^{N} q^n = \frac{1 - q^{N+1}}{1 - q}$ ; $\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q}$ si $\lvert q \rvert < 1$, diverge si $\lvert q \rvert \ge 1$ |
| Critère grossier | $u_n \not\to 0$ ⇒ divergence (réciproque fausse) |
| Série entière | $e^{x} = \sum \frac{x^n}{n!}$ |
| Équivalents | $u_n \sim v_n$, termes positifs ⇒ même nature |
| Riemann | $\sum \frac{1}{n^{\alpha}}$ converge $\iff \alpha > 1$ |
| D'Alembert | $L = \lim \frac{u_{n+1}}{u_n}$ : $L < 1$ converge, $L > 1$ diverge, $L = 1$ ne conclut pas |
| Séries alternées | $(u_n)$ positive, décroissante, vers $0$ ⇒ $\sum (-1)^n u_n$ converge |

**Exemple résolu :** $\displaystyle\sum_{n=0}^{+\infty} 5 \times 0{,}8^n$.

1. C'est $5$ fois une série géométrique de raison $q = 0{,}8$.
2. $\lvert 0{,}8 \rvert < 1$ : elle converge.
3. Somme : $5 \times \frac{1}{1 - 0{,}8} = \frac{5}{0{,}2} = 25$.

**Exemple résolu :** $\displaystyle\sum_{n=0}^{3} 2 \times 0{,}5^n = 2 \times \frac{1 - 0{,}5^4}{1 - 0{,}5} = 2 \times \frac{1 - 0{,}0625}{0{,}5} = 2 \times 1{,}875 = 3{,}75$. Contrôle : $2 + 1 + 0{,}5 + 0{,}25 = 3{,}75$ ✓.

**Lien DL / série :** le DL de $e^{x}$ à l'ordre $2$, $1 + x + \frac{x^2}{2}$, est la somme des trois premiers termes de la série $\sum \frac{x^n}{n!}$ ; avec une infinité de termes, on retrouve exactement $e^{x}$.

**À retenir :** géométrique : vérifier $\lvert q \rvert < 1$, puis $\frac{\text{premier terme}}{1 - q}$ ; pour les autres séries, la boîte à outils du chapitre « Critères de convergence ».

## 8. Polynômes, interpolation, DL

| Notion | Résultat |
|---|---|
| Racines | un polynôme de degré $n$ a **au plus** $n$ racines réelles ; $\Delta < 0$ : deux racines complexes conjuguées |
| Factorisation | racine connue $x_0$ ⇒ $P(x) = (x - x_0)\,Q(x)$ (division euclidienne) |
| Lagrange | $P(x) = \sum_i y_i \prod_{j \neq i} \frac{x - x_j}{x_i - x_j}$, unique polynôme de degré $\le n$ par $n + 1$ points |
| Newton | même polynôme, construit point par point (différences divisées) |
| DL en $0$, ordre 2 | $e^{x} \approx 1 + x + \frac{x^2}{2}$ ; $\ln(1 + x) \approx x - \frac{x^2}{2}$ ; $\frac{1}{1 - x} \approx 1 + x + x^2$ ; reste en $O(x^3)$ |

**Exemple résolu (Lagrange sur deux points) :** la droite passant par $(1, 3)$ et $(3, 11)$.

1. $P(x) = 3 \times \frac{x - 3}{1 - 3} + 11 \times \frac{x - 1}{3 - 1}$.
2. $= 3 \times \frac{x - 3}{-2} + 11 \times \frac{x - 1}{2} = -1{,}5(x - 3) + 5{,}5(x - 1)$.
3. $= -1{,}5x + 4{,}5 + 5{,}5x - 5{,}5 = 4x - 1$.
4. Contrôle : $P(1) = 3$ ✓, $P(3) = 11$ ✓.

**Exemple résolu (DL) :** $\ln(1{,}04)$ avec $x = 0{,}04$ : $0{,}04 - \frac{0{,}0016}{2} = 0{,}04 - 0{,}0008 = 0{,}0392$ (valeur exacte $\approx 0{,}03922$).

> [!warning] Pièges
> Un polynôme de haut degré qui passe par tous les points **sur-ajuste** (oscille entre les points) : il généralise mal. Un DL ne vaut que **près de $0$**.

**À retenir :** Lagrange : un terme par point, chacun vaut $1$ en son point et $0$ aux autres ; contrôle en remplaçant.

## 9. Repères IABD

- Ensembles, logique, relations → SQL (jointures, `WHERE`, `GROUP BY`, `ORDER BY`).
- Exponentielle, logarithme → croissance de données, complexité $O(\log n)$, log-loss ; sigmoïde → régression logistique.
- Suites, séries → convergence d'algorithmes itératifs (taux d'apprentissage).
- Polynômes, DL → régression, approximation numérique, sur-ajustement.

## À retenir

> [!tip] Les pièges classiques du formulaire
> - $e^{a+b} \neq e^{a} + e^{b}$ ; $\ln(a + b) \neq \ln a + \ln b$.
> - $\sum a_k b_k \neq \left(\sum a_k\right)\left(\sum b_k\right)$.
> - $\forall x\,\exists y$ n'est pas équivalent à $\exists y\,\forall x$.
> - $u_n \to 0$ n'implique **pas** la convergence de $\sum u_n$ (série harmonique).
> - Polynôme de haut degré ⇒ risque de sur-ajustement.
