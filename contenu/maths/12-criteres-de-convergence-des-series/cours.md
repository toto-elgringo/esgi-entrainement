# Critères de convergence des séries et synthèse

La séance 7 approfondit le point le plus dense du module : savoir si une série $\sum u_n$ **converge** (sa somme se stabilise) ou **diverge**. En séance 4, on n'avait qu'un outil, le critère grossier, qui sait seulement prouver une divergence. On ajoute ici quatre outils : les **équivalents**, les **séries de Riemann**, la **règle de d'Alembert** et le **critère des séries alternées**. Tous sont **admis** : l'objectif est de savoir les reconnaître et les appliquer, pas de les démontrer. On termine par une synthèse de tout le module.

Dans tout le chapitre (sauf pour les séries alternées), les termes $u_n$ sont **positifs**.

## 1. Rappel : le critère grossier ne suffit pas

> [!tip] Critère grossier (séance 4)
> Si $u_n$ **ne tend pas vers $0$**, la série $\sum u_n$ diverge.

Le problème : quand $u_n \to 0$, il ne dit rien. Exemple : $\frac{1}{n} \to 0$ et $\frac{1}{n^2} \to 0$, mais $\sum \frac1n$ **diverge** alors que $\sum \frac{1}{n^2}$ **converge**. Il faut des outils plus fins pour trancher.

**À retenir :** $u_n \to 0$ est nécessaire pour converger, jamais suffisant.

## 2. Suites équivalentes

> [!tip] Définition
> $(u_n)$ et $(v_n)$ sont **équivalentes**, noté $u_n \sim v_n$, si $\displaystyle\lim_{n \to +\infty} \frac{u_n}{v_n} = 1$.

L'idée : pour $n$ très grand, $u_n$ et $v_n$ sont « presque la même chose ».

**Exemple :** $n^2 + n \sim n^2$, car $\dfrac{n^2 + n}{n^2} = 1 + \dfrac1n \to 1$. Pour $n = 1000$ : $n^2 + n = 1\,001\,000$ et $n^2 = 1\,000\,000$, l'écart relatif n'est que de $0{,}1\,\%$.

### Trouver un équivalent d'une fraction, pas à pas

On garde, en haut et en bas, seulement le **terme de plus haut degré** (celui qui grandit le plus vite), puis on simplifie.

**Exemple résolu :** $u_n = \dfrac{3n + 2}{n^3 + 1}$.

1. En haut, le terme dominant est $3n$ (le $2$ devient négligeable).
2. En bas, le terme dominant est $n^3$.
3. $u_n \sim \dfrac{3n}{n^3} = \dfrac{3}{n^2}$.
4. Contrôle : $\dfrac{u_n}{3/n^2} = \dfrac{(3n + 2)\,n^2}{3(n^3 + 1)} = \dfrac{3n^3 + 2n^2}{3n^3 + 3} \to 1$ ✓.

Erreurs fréquentes : garder le terme constant au lieu du terme dominant ; oublier le coefficient ($\frac{1}{n^2}$ au lieu de $\frac{3}{n^2}$ : ce n'est plus un équivalent, même si la conclusion sur la nature reste la même).

> [!tip] Résultat clé (admis)
> Si $u_n \sim v_n$ avec $u_n, v_n \ge 0$, alors $\sum u_n$ et $\sum v_n$ ont **la même nature** : toutes deux convergentes, ou toutes deux divergentes.

Pourquoi c'est puissant : on remplace un terme compliqué par un équivalent simple (souvent une puissance de $n$), et on se ramène à un cas connu : les séries de Riemann.

**À retenir :** équivalent d'une fraction = terme dominant du haut sur terme dominant du bas.

## 3. Les séries de Riemann

> [!tip] Séries de Riemann (admis)
> $$\sum_{n=1}^{+\infty} \frac{1}{n^{\alpha}} \text{ converge} \iff \alpha > 1$$

| $\alpha$ | Série | Nature |
|---|---|---|
| $\frac12$ | $\sum \frac{1}{\sqrt n}$ | diverge ($\frac12 \le 1$) |
| $1$ | $\sum \frac1n$ (série **harmonique**) | diverge |
| $1{,}5$ | $\sum \frac{1}{n\sqrt n}$ | converge |
| $2$ | $\sum \frac{1}{n^2}$ | converge |
| $3$ | $\sum \frac{1}{n^3}$ | converge |

> [!warning] Le cas limite $\alpha = 1$
> La série harmonique $\sum \frac1n$ **diverge**, alors que $\frac1n \to 0$. C'est l'exemple classique qui montre que le critère grossier ne suffit pas. La condition est $\alpha > 1$ **strictement**.

Pour lire $\alpha$, on écrit le terme sous la forme $\frac{1}{n^{\alpha}}$ : $\sqrt n = n^{1/2}$, donc $\frac{1}{\sqrt n} = \frac{1}{n^{0{,}5}}$ ; et $n\sqrt n = n^{1} \times n^{0{,}5} = n^{1{,}5}$.

Un coefficient devant ne change rien : $\sum \frac{3}{n^2} = 3 \sum \frac{1}{n^2}$ converge aussi.

**À retenir :** $\sum \frac{1}{n^{\alpha}}$ converge si et seulement si $\alpha > 1$ ; la série harmonique ($\alpha = 1$) diverge.

## 4. Combiner équivalent et Riemann

C'est la méthode la plus fréquente. Trois étapes :

1. Trouver un équivalent simple $\frac{c}{n^{\alpha}}$ du terme général.
2. Regarder $\alpha$ : converge si $\alpha > 1$, diverge sinon.
3. Conclure : la série de départ a la même nature.

**Exemple résolu (converge) :** $\displaystyle\sum \frac{n}{n^3 + 1}$.

1. $\dfrac{n}{n^3 + 1} \sim \dfrac{n}{n^3} = \dfrac{1}{n^2}$.
2. $\sum \frac{1}{n^2}$ converge (Riemann, $\alpha = 2 > 1$).
3. Donc $\sum \frac{n}{n^3 + 1}$ converge.

**Exemple résolu (diverge) :** $\displaystyle\sum \frac{n + 1}{n^2 + 3}$.

1. $\dfrac{n + 1}{n^2 + 3} \sim \dfrac{n}{n^2} = \dfrac{1}{n}$.
2. $\sum \frac1n$ diverge (Riemann, $\alpha = 1$).
3. Donc la série de départ diverge, même si son terme tend vers $0$.

**À retenir :** « terme qui ressemble à une puissance de $n$ » ⇒ équivalent, puis Riemann.

## 5. La règle de d'Alembert

> [!tip] Principe (admis)
> Pour $u_n > 0$, on calcule $L = \displaystyle\lim_{n \to +\infty} \frac{u_{n+1}}{u_n}$.
> - $L < 1$ : la série **converge** ;
> - $L > 1$ : la série **diverge** ;
> - $L = 1$ : on **ne peut pas conclure** (essayer une autre méthode).

L'idée : si chaque terme est environ $L$ fois le précédent, la série ressemble à une série géométrique de raison $L$.

**Exemple résolu :** $u_n = \dfrac{n}{2^n}$.

1. $u_{n+1} = \dfrac{n + 1}{2^{n+1}}$ (on remplace **chaque** $n$ par $n + 1$).
2. $\dfrac{u_{n+1}}{u_n} = \dfrac{n + 1}{2^{n+1}} \times \dfrac{2^n}{n}$ (diviser par une fraction = multiplier par son inverse).
3. $\dfrac{2^n}{2^{n+1}} = \dfrac12$, donc le rapport vaut $\dfrac{n + 1}{2n}$.
4. $\dfrac{n + 1}{2n} = \dfrac12 + \dfrac{1}{2n} \to \dfrac12$.
5. $L = \frac12 < 1$ : $\sum \frac{n}{2^n}$ converge.

**Avec une factorielle :** $u_n = \dfrac{3^n}{n!}$. Comme $(n + 1)! = (n + 1) \times n!$ et $3^{n+1} = 3 \times 3^n$, le rapport vaut $\dfrac{3}{n + 1} \to 0$. $L = 0 < 1$ : la série converge.

> [!warning] Le cas $L = 1$
> Pour $u_n = \frac{1}{n^2}$ : $\frac{u_{n+1}}{u_n} = \frac{n^2}{(n + 1)^2} \to 1$. D'Alembert ne conclut pas… alors que la série converge (Riemann). Pour $\frac1n$, on trouve aussi $L = 1$, et la série diverge. $L = 1$ ne dit donc **rien**.

Quand l'utiliser : dès que le terme contient une puissance $q^n$ ou une factorielle $n!$ : le rapport se simplifie bien.

**À retenir :** calcule $\frac{u_{n+1}}{u_n}$, simplifie les puissances et les factorielles, puis compare la limite à $1$.

## 6. Les séries alternées

Une série **alternée** a des termes de signes alternés : $\sum (-1)^n u_n$ avec $u_n \ge 0$ (par exemple $1 - \frac12 + \frac13 - \frac14 + \dots$).

> [!tip] Critère spécial des séries alternées (admis)
> Si $(u_n)$ est **positive**, **décroissante** et **tend vers $0$**, alors $\sum (-1)^n u_n$ **converge**.

**Exemple marquant :** $\displaystyle\sum \frac{(-1)^n}{n}$ (harmonique alternée).

1. $u_n = \frac1n$ est positive ✓.
2. Décroissante : $1, \frac12, \frac13, \dots$ ✓.
3. Tend vers $0$ ✓.
4. Donc la série **converge**, alors que $\sum \frac1n$ (sans l'alternance) diverge ! Les termes positifs et négatifs se compensent.

> [!warning] Les trois conditions sont obligatoires
> $\sum (-1)^n \dfrac{n + 1}{n}$ : ici $u_n = \frac{n + 1}{n} \to 1$, pas $0$. Le critère ne s'applique pas, et le critère grossier montre que la série **diverge** (son terme ne tend pas vers $0$). Ce critère n'est pas un outil général : il ne sert qu'aux séries alternées qui vérifient les trois conditions.

**À retenir :** alternée + $u_n$ positive, décroissante, de limite $0$ ⇒ convergente.

## 7. Boîte à outils : quel critère utiliser ?

Dans l'ordre, se poser ces questions :

| Question | Si oui | Exemple |
|---|---|---|
| 1. $u_n$ ne tend pas vers $0$ ? | divergence (critère grossier) | $\sum \frac{n}{n + 3}$ |
| 2. Le terme ressemble à une puissance de $n$ (fraction de polynômes, racines) ? | équivalent, puis Riemann | $\sum \frac{n + 5}{n^3}$ |
| 3. Il y a $q^n$ ou $n!$ ? | d'Alembert | $\sum \frac{5^n}{n!}$ |
| 4. Forme $\sum (-1)^n u_n$ avec $u_n$ positive décroissante vers $0$ ? | critère des séries alternées | $\sum \frac{(-1)^n}{n + 2}$ |

**Exemple résolu :** $\displaystyle\sum \frac{5^n}{n!}$.

1. Question 1 : on ne voit pas tout de suite la limite, on passe.
2. Question 2 : il y a une puissance $5^n$ et une factorielle, ce n'est pas une simple puissance de $n$.
3. Question 3 : oui. $\frac{u_{n+1}}{u_n} = \frac{5^{n+1}}{(n + 1)!} \times \frac{n!}{5^n} = \frac{5}{n + 1} \to 0 < 1$ : la série converge.

**À retenir :** grossier d'abord, puis équivalent + Riemann pour les puissances de $n$, d'Alembert pour $q^n$ et $n!$, critère spécial pour les signes alternés.

## 8. Synthèse du module

### Les quatre grands blocs

| Bloc | Séances | Objet | Lien IABD |
|---|---|---|---|
| Fondations logiques | 1 et 2 | ensembles, logique, quantificateurs, sommes | SQL : `UNION`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING` ; agrégats |
| Fonctions de référence | 3 (et 6) | exponentielle, logarithme, convexité, sigmoïde | croissance de données, complexité $O(\log n)$, log-loss, régression logistique |
| Dynamique | 4 et 7 | suites, séries, convergence | convergence d'un algorithme itératif, taux d'apprentissage |
| Approximation | 5 (et 6) | polynômes, interpolation, DL, reste de Taylor | régression, approximation numérique, sur-ajustement |

Chaque bloc fournit un langage ou un outil pour modéliser un aspect des données : ensembles → bases de données, sommes → agrégats, exponentielle → croissance, suites → algorithmes itératifs, polynômes → régression.

### Les trois fils rouges

1. **Approcher, modéliser** : remplacer un objet compliqué par un plus simple. Un polynôme approche une fonction (DL), une exponentielle modélise une croissance, une suite modélise une itération, un équivalent remplace un terme de série.
2. **Décomposer** : un ensemble se décompose en opérations, une somme double en sommes imbriquées, un DL en somme de monômes, un polynôme en facteurs.
3. **Admettre pour se concentrer sur l'usage** : De Morgan, convergence monotone, Taylor, critères de convergence… ont été admis. Ce qui compte est de savoir **quand** et **comment** les utiliser.

**À retenir :** chaque outil du module répond à une question concrète de l'IABD ; à l'examen, on reconnaît la situation puis on applique la bonne méthode.

## À retenir

> [!tip] L'essentiel
> - $u_n \sim v_n$ si $\frac{u_n}{v_n} \to 1$ ; termes positifs équivalents ⇒ séries de même nature.
> - Riemann : $\sum \frac{1}{n^{\alpha}}$ converge $\iff \alpha > 1$ ; $\sum \frac1n$ diverge.
> - D'Alembert : $L = \lim \frac{u_{n+1}}{u_n}$ ; $L < 1$ converge, $L > 1$ diverge, $L = 1$ ne conclut pas.
> - Séries alternées : $u_n$ positive, décroissante, vers $0$ ⇒ $\sum (-1)^n u_n$ converge.

> [!warning] Les pièges
> - $u_n \to 0$ ne suffit jamais : $\sum \frac1n$ diverge.
> - $\alpha = 1$ diverge : la condition est $\alpha > 1$ strictement.
> - D'Alembert avec $L = 1$ : aucune conclusion, changer de méthode.
> - Le critère des séries alternées exige les trois conditions.
