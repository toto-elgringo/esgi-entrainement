# Examen blanc 2 : sommes et séries

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **1 h** pour les exercices 7 à 10.
> 2. Fais **tous** les exercices dans l'onglet « Exercices », **sans regarder ce cours** : rédige les preuves sur papier comme à l'examen, puis saisis les résultats.
> 3. Quand le temps est écoulé, lis ce cours en entier, puis les explications et les corrections de chaque question.
> 4. Termine par le quiz pour vérifier que les méthodes sont acquises.
>
> Les exemples de ce cours utilisent **d'autres nombres** que le sujet : ils montrent la méthode sans donner les réponses.

## 1. Le symbole Σ et le changement d'indice

$\sum_{k=m}^{n} a_k$ se lit « somme des $a_k$ pour $k$ allant de $m$ à $n$ » : $a_m + a_{m+1} + \dots + a_n$.

- **Nombre de termes :** $n - m + 1$. De $k = 0$ à $k = n$, il y a $n + 1$ termes.
- **Linéarité :** $\sum (a_k + b_k) = \sum a_k + \sum b_k$ et $\sum c\,a_k = c\sum a_k$ (on sort les constantes).
- **Somme d'une constante :** $\sum_{k=0}^{n} 1 = n + 1$ (on compte les termes), et $\sum_{k=0}^{n} c = c\,(n+1)$.
- **Changement d'indice :** poser $j = k - 1$ (ou $k + 1$) change **en même temps** les bornes et le terme ; le nombre de termes ne bouge pas.

**Exemple résolu 1** : $\sum_{k=2}^{5} (2k + 1)$.

1. Nombre de termes : $5 - 2 + 1 = 4$.
2. On écrit les termes : $k = 2 \to 5$, $k = 3 \to 7$, $k = 4 \to 9$, $k = 5 \to 11$.
3. Somme : $5 + 7 + 9 + 11 = 32$.
4. Contrôle par linéarité : $2\sum_{k=2}^{5} k + \sum_{k=2}^{5} 1 = 2 \times 14 + 4 = 32$ ✓.

**Exemple résolu 2** (changement d'indice) : réécrire $\sum_{k=1}^{4} 3^{k-1}$ avec $j = k - 1$.

1. Bornes : $k = 1$ donne $j = 0$ ; $k = 4$ donne $j = 3$.
2. Terme : $3^{k-1} = 3^{j}$.
3. Résultat : $\sum_{j=0}^{3} 3^{j} = 1 + 3 + 9 + 27 = 40$ (4 termes des deux côtés ✓).

> [!tip] À retenir
> Avant tout calcul, écris le **premier** et le **dernier** terme de la somme et compte les termes. Le changement d'indice déplace les bornes et le terme ensemble.

> [!warning] Pièges
> - $\sum_{k=0}^{n} 1 = n + 1$, pas $n$.
> - $\sum a_k b_k \neq \left(\sum a_k\right)\left(\sum b_k\right)$ : la linéarité ne marche que pour les sommes et les constantes.

## 2. La somme télescopique

Une somme est **télescopique** quand chaque terme est une différence de deux termes voisins d'une même suite :
$$\sum_{k=m}^{n} \big(a_{k+1} - a_k\big) = a_{n+1} - a_m.$$
Tous les termes intermédiaires s'annulent deux à deux : il reste **le dernier « en avant » moins le premier « en arrière »**.

**Exemple résolu 1** : $\sum_{k=1}^{4} \left(\frac{1}{k} - \frac{1}{k+1}\right)$.

1. On écrit les termes : $\left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \left(\frac14 - \frac15\right)$.
2. $-\frac12$ s'annule avec $+\frac12$, $-\frac13$ avec $+\frac13$, $-\frac14$ avec $+\frac14$.
3. Il reste $1 - \frac15 = \frac45$.

**Exemple résolu 2** (retrouver la somme de Gauss par télescopage) : on veut $\sum_{k=1}^{n} k$.

1. On développe une différence de **carrés** voisins : $(k+1)^2 - k^2 = 2k + 1$.
2. On somme pour $k = 1, \dots, n$. À gauche, télescopage : $\sum_{k=1}^{n}\big((k+1)^2 - k^2\big) = (n+1)^2 - 1^2$.
3. À droite, linéarité : $2\sum_{k=1}^{n} k + \sum_{k=1}^{n} 1 = 2\sum k + n$.
4. Donc $2\sum k + n = (n+1)^2 - 1 = n^2 + 2n$, d'où $2\sum k = n^2 + n$ et $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$.

C'est **la méthode générale** : pour trouver $\sum k^p$, on télescope $(k+1)^{p+1} - k^{p+1}$ (un cran au-dessus), on coupe la droite en sommes déjà connues, puis on isole la somme cherchée. Pour la somme des carrés, on part des **cubes** ; pour la somme des cubes, des **puissances 4**.

> [!tip] À retenir
> $\sum_{k=m}^{n} (a_{k+1} - a_k) = a_{n+1} - a_m$. Pour isoler la somme cherchée, **factorise** par $(n+1)$ dès qu'il apparaît partout, plutôt que de tout développer.

> [!warning] Pièges
> - Le terme qui reste en haut est $a_{n+1}$ (pas $a_n$).
> - Le terme du bas dépend du départ : $a_0$ si la somme commence à $k = 0$, $a_1$ si elle commence à $k = 1$. Avec $a_k = k^3$, $a_0 = 0$ mais $a_1 = 1$.

### Développer $(a+b)^3$ et $(a+b)^4$

Pour télescoper, il faut développer des puissances. Les coefficients se lisent dans le **triangle de Pascal** (chaque nombre est la somme des deux du dessus) :

| Puissance | Coefficients |
|---|---|
| 2 | 1, 2, 1 |
| 3 | 1, 3, 3, 1 |
| 4 | 1, 4, 6, 4, 1 |

$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ et $(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$.

**Exemple résolu** : $(x+2)^3$. Avec $a = x$, $b = 2$ : $x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 4 + 8 = x^3 + 6x^2 + 12x + 8$. Contrôle avec $x = 1$ : $3^3 = 27$ et $1 + 6 + 12 + 8 = 27$ ✓.

## 3. Les sommes usuelles

$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \qquad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}, \qquad \sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2.$$

Commencer à $k = 0$ ou à $k = 1$ ne change rien : le terme $k = 0$ vaut $0$.

```anim
somme-gauss
n: 6
```

**Exemple résolu** (contrôle des trois formules pour $n = 4$) :

| Somme | À la main | Formule |
|---|---|---|
| $\sum k$ | $1 + 2 + 3 + 4 = 10$ | $\frac{4 \times 5}{2} = 10$ |
| $\sum k^2$ | $1 + 4 + 9 + 16 = 30$ | $\frac{4 \times 5 \times 9}{6} = 30$ |
| $\sum k^3$ | $1 + 8 + 27 + 64 = 100$ | $\left(\frac{4 \times 5}{2}\right)^2 = 100$ |

> [!tip] À retenir
> « Vérifier une formule pour $n = \dots$ » : calcule la somme **à la main**, puis la **formule**, et écris que les deux résultats sont égaux. Remarque : $\sum k^3 = \left(\sum k\right)^2$.

> [!warning] Piège
> Dans $\frac{n(n+1)(2n+1)}{6}$, c'est bien $2n + 1$ (pas $2n$ ni $n + 2$). Un contrôle avec $n = 1$ (résultat $1$) détecte presque toutes les erreurs.

## 4. La somme géométrique finie

Pour $x \neq 1$ :
$$\sum_{k=0}^{n} x^k = 1 + x + x^2 + \dots + x^n = \frac{x^{n+1} - 1}{x - 1}.$$
L'exposant du haut est le **nombre de termes** ($n + 1$, de $x^0$ à $x^n$). Pour $x = 1$, la somme vaut simplement $n + 1$.

**Pourquoi** (télescopage) : $(x - 1)(1 + x + \dots + x^n) = (x + x^2 + \dots + x^{n+1}) - (1 + x + \dots + x^n) = x^{n+1} - 1$.

**Exemple résolu** : $1 + 2 + 4 + \dots + 2^6$.

1. Raison $x = 2$, de $2^0$ à $2^6$ : $7$ termes.
2. $\frac{2^7 - 1}{2 - 1} = \frac{128 - 1}{1} = 127$.
3. Contrôle : $1 + 2 + 4 + 8 + 16 + 32 + 64 = 127$ ✓.

Si la somme ne commence pas à $k = 0$, on sort le premier terme : $\sum_{k=1}^{n} 2^k = 2 \sum_{k=0}^{n-1} 2^k = 2(2^n - 1) = 2^{n+1} - 2$.

> [!tip] À retenir
> Somme géométrique = $\frac{\text{raison}^{\text{nombre de termes}} - 1}{\text{raison} - 1} \times$ premier terme.

> [!warning] Piège
> $\frac{1 - x^{n+1}}{1 - x}$ et $\frac{x^{n+1} - 1}{x - 1}$ sont égaux, mais $\frac{1 - x^{n+1}}{x - 1}$ est **faux** (signe opposé).

## 5. Dériver une somme géométrique : $\sum k\,x^{k-1}$

Une somme pondérée par $k$, comme $\sum k\,x^{k-1}$, s'obtient en **dérivant** la somme géométrique, écrite de deux façons :

- **en somme**, terme par terme : $\left(\sum_{k=0}^{n} x^k\right)' = \sum_{k=1}^{n} k\,x^{k-1}$ (le terme $k = 0$ est la constante $1$, sa dérivée est nulle) ;
- **en quotient**, avec $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$.

Deux écritures de la même fonction ont la même dérivée : on égalise.

**Exemple résolu** (avec $n = 3$) : $1 + x + x^2 + x^3 = \frac{x^4 - 1}{x - 1}$.

1. Dérivée de la somme : $1 + 2x + 3x^2$.
2. Dérivée du quotient : $u = x^4 - 1$, $u' = 4x^3$, $v = x - 1$, $v' = 1$, donc $\frac{4x^3(x-1) - (x^4 - 1)}{(x-1)^2} = \frac{3x^4 - 4x^3 + 1}{(x-1)^2}$.
3. Donc $1 + 2x + 3x^2 = \frac{3x^4 - 4x^3 + 1}{(x-1)^2}$.
4. Contrôle en $x = 3$ : à gauche $1 + 6 + 27 = 34$ ; à droite $\frac{243 - 108 + 1}{4} = \frac{136}{4} = 34$ ✓.

Pour passer de $\sum k\,x^{k-1}$ à $\sum k\,x^{k}$, on **multiplie par $x$** (car $x \cdot x^{k-1} = x^k$).

**Version infinie** (utile pour les probabilités) : pour $|q| < 1$, en dérivant $\sum_{n \geq 0} q^n = \frac{1}{1 - q}$,
$$\sum_{n=1}^{+\infty} n\,q^{n-1} = \frac{1}{(1-q)^2}.$$
Exemple : avec $q = \frac{1}{3}$, $\sum n\left(\frac13\right)^{n-1} = \frac{1}{(2/3)^2} = \frac{9}{4}$.

> [!tip] À retenir
> Un $k$ devant $x^k$ → pense « dérivée de la somme géométrique ». Pour simplifier ensuite $a \cdot 2^{n+1} - b \cdot 2^n$, écris $2^{n+1} = 2 \times 2^n$ et factorise par $2^n$.

> [!warning] Pièges
> - $(x^{n+1})' = (n+1)x^n$ : on baisse l'exposant de 1.
> - Dans $u'v - uv'$, le moins devant $u v' = (x^{n+1} - 1) \times 1$ change **les deux** signes.
> - Oublier de multiplier par $x$ quand on veut $\sum k\,x^k$ et pas $\sum k\,x^{k-1}$.

## 6. L'astuce $qS - S$ (sans dérivée)

Pour une somme du type $S = \sum k\,q^k$, on calcule $qS - S$ : en multipliant par $q$, les puissances avancent d'un cran ; après un **décalage d'indice**, les coefficients ne diffèrent plus que de $1$ et il reste une simple somme géométrique.

**Exemple résolu** : $S = \sum_{k=1}^{n} k\,3^k$.

1. $3S = \sum_{k=1}^{n} k\,3^{k+1} = \sum_{j=2}^{n+1} (j - 1)\,3^j$ (on a posé $j = k + 1$).
2. On soustrait $S = \sum_{j=1}^{n} j\,3^j$, terme à terme pour les puissances communes :
   - la puissance $3^{n+1}$ n'apparaît que dans $3S$ : elle donne $n\,3^{n+1}$ ;
   - la puissance $3^1$ n'apparaît que dans $S$ : elle donne $-3$ ;
   - pour $2 \leq j \leq n$ : $(j - 1) - j = -1$, il reste $-3^j$.
3. $3S - S = 2S = n\,3^{n+1} - \sum_{j=1}^{n} 3^j = n\,3^{n+1} - \frac{3^{n+1} - 3}{2}$.
4. $S = \frac{(2n - 1)\,3^{n+1} + 3}{4}$. Contrôle avec $n = 2$ : $3 + 2 \times 9 = 21$ et $\frac{3 \times 27 + 3}{4} = \frac{84}{4} = 21$ ✓.

> [!tip] À retenir
> $qS - S$ « fait glisser » la somme d'un cran : les termes du milieu se simplifient presque comme dans un télescopage, il reste une somme géométrique.

## 7. Les séries et la série géométrique

Une **série** $\sum u_n$ est une somme infinie. On regarde ses **sommes partielles** $S_N = \sum_{n=0}^{N} u_n$ : la série **converge** si $(S_N)$ a une limite finie, appelée somme de la série ; sinon elle **diverge**.

**Série géométrique :**
$$\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q} \quad \text{si et seulement si } |q| < 1.$$
Si $|q| \geq 1$, la série diverge (les termes ne tendent même pas vers $0$).

Justification : $S_N = \frac{1 - q^{N+1}}{1 - q}$ et $q^{N+1} \to 0$ quand $|q| < 1$.

**Exemple résolu** : $\sum_{n=2}^{+\infty} \left(\frac12\right)^n$.

1. Raison $q = \frac12$, $|q| < 1$ : la série converge.
2. Premier terme : $\left(\frac12\right)^2 = \frac14$.
3. Somme $= \frac{\text{premier terme}}{1 - q} = \frac{1/4}{1/2} = \frac12$.

> [!tip] À retenir
> Série géométrique : **écris d'abord $|q| < 1$**, puis somme $= \frac{\text{premier terme}}{1 - \text{raison}}$.

> [!warning] Pièges
> - Le premier terme dépend de l'indice de départ : $\sum_{n \geq 0} q^n = \frac{1}{1-q}$ mais $\sum_{n \geq 1} q^n = \frac{q}{1-q}$.
> - Dans $\sum a\,q^{n-1}$, le nombre $a$ est le premier terme, la raison est $q$ (ce qui est mis à la puissance).

## 8. Nombre moyen d'essais (loi géométrique)

On répète une expérience jusqu'au premier succès ; chaque essai réussit avec la probabilité $p \in \,]0\,;1]$, indépendamment des autres. On note $q = 1 - p$ (probabilité d'échec).

- **Probabilité qu'il faille exactement $n$ essais** : $n - 1$ échecs puis un succès, soit $p_n = q^{n-1}\,p$.
- **Somme des probabilités** : $\sum_{n \geq 1} q^{n-1}p = p \cdot \frac{1}{1 - q} = 1$ (on finit toujours par réussir).
- **Nombre moyen d'essais** : $E = \sum_{n \geq 1} n\,p_n = p\sum_{n \geq 1} n\,q^{n-1} = p \cdot \frac{1}{(1-q)^2} = \frac{1}{p}$.

**Exemple résolu** : on tire une carte dans un jeu de 52 (avec remise) jusqu'à obtenir un cœur, $p = \frac14$.

1. $p_n = \left(\frac34\right)^{n-1} \cdot \frac14$. Par exemple $p_2 = \frac34 \times \frac14 = \frac{3}{16}$.
2. $\sum p_n = \frac14 \cdot \frac{1}{1 - 3/4} = \frac14 \times 4 = 1$ ✓ (raison $\frac34$, $\left|\frac34\right| < 1$).
3. $E = \frac14 \cdot \frac{1}{(1 - 3/4)^2} = \frac14 \times 16 = 4$ : il faut en moyenne **4 tirages**.

> [!tip] À retenir
> Probabilité $p$ à chaque essai → en moyenne $\frac{1}{p}$ essais jusqu'au premier succès (1 chance sur 10 → 10 essais).

> [!warning] Pièges
> - Oublier le facteur $p$ sorti devant la somme (on trouve $\frac{1}{p^2}$).
> - Confondre le nombre d'**essais** ($\frac1p$) et le nombre d'**échecs** avant le succès ($\frac1p - 1$).

## 9. Comparer une série et une intégrale

Si $f$ est **positive et décroissante** sur $[1\,;+\infty[$, alors sur chaque intervalle de longueur $1$ la fonction est la plus grande à gauche et la plus petite à droite :

- sur $[k\,;k+1]$ : $f(k+1) \leq \int_{k}^{k+1} f(x)\,dx \leq f(k)$ ;
- sur $[k-1\,;k]$ ($k \geq 2$) : $f(k) \leq \int_{k-1}^{k} f(x)\,dx \leq f(k-1)$.

En image : l'aire sous la courbe est coincée entre un rectangle « bas » et un rectangle « haut » de largeur $1$.

```anim
integrale
fonction: inverse
methode: droite
n: 4
consigne: La fonction 1/x décroît. Avec la hauteur prise à droite, chaque rectangle reste sous la courbe : la somme des f(k) est plus petite que l’intégrale. Passe à la hauteur prise à gauche : les rectangles dépassent, la somme devient plus grande.
```

En **sommant** ces inégalités, la relation de **Chasles** recolle les petites intégrales : $\int_1^2 + \int_2^3 + \dots + \int_{n-1}^{n} = \int_1^n$.

**Exemple résolu** : majorer $\sum_{k=1}^{n} \frac{1}{k^3}$.

1. Pour $k \geq 2$ et $x \in [k-1\,;k]$ : $0 < x \leq k$, donc $\frac{1}{x^3} \geq \frac{1}{k^3}$ ($t \mapsto \frac{1}{t^3}$ décroissante sur $]0\,;+\infty[$). En intégrant sur un intervalle de longueur $1$ : $\frac{1}{k^3} \leq \int_{k-1}^{k} \frac{dx}{x^3}$.
2. On met le terme $k = 1$ à part, puis on somme pour $k = 2, \dots, n$ : $\sum_{k=1}^{n} \frac{1}{k^3} \leq 1 + \int_1^n \frac{dx}{x^3}$.
3. Primitive de $x^{-3}$ : $\frac{x^{-2}}{-2} = -\frac{1}{2x^2}$, donc $\int_1^n \frac{dx}{x^3} = \frac12 - \frac{1}{2n^2}$.
4. Conclusion : $\sum_{k=1}^{n} \frac{1}{k^3} \leq \frac32 - \frac{1}{2n^2} \leq \frac32$.

> [!tip] À retenir
> Pour **majorer** une somme de termes décroissants, compare $f(k)$ à l'intégrale sur l'intervalle **à sa gauche** $[k-1\,;k]$ ; pour la **minorer**, à l'intégrale sur l'intervalle **à sa droite** $[k\,;k+1]$.

> [!warning] Pièges
> - Le sens des inégalités vient de la **décroissance** : $x \leq k$ donne $f(x) \geq f(k)$.
> - Mettre à part le premier terme quand l'intégrale à sa gauche n'existe pas ($\int_0^1 \frac{dx}{x^3}$ est infinie).
> - L'intégrale d'une constante $c$ sur $[a\,;b]$ vaut $c\,(b - a)$ : écris que la longueur vaut $1$.

## 10. Les séries de Riemann $\sum \frac1n$ et $\sum \frac{1}{n^2}$

- $\sum \frac{1}{n}$ (série harmonique) **diverge** : en comparant à $\int \frac{dx}{x}$, on a $H_n = \sum_{k=1}^{n} \frac1k \geq \ln(n+1) \to +\infty$. Elle grandit très lentement : $H_{1000} \approx 7{,}49$.
- $\sum \frac{1}{n^2}$ **converge** : la comparaison à $\int \frac{dx}{x^2}$ majore ses sommes partielles (c'est l'exercice 10). Sa somme vaut $\frac{\pi^2}{6} \approx 1{,}645$ (Euler).
- Plus généralement, $\sum \frac{1}{n^\alpha}$ **converge si et seulement si $\alpha > 1$** (série de Riemann).

Toute la différence se voit sur les intégrales : $\int_1^N \frac{dx}{x} = \ln N \to +\infty$ (aire infinie), alors que pour $\alpha > 1$ l'aire sous $\frac{1}{x^\alpha}$ reste finie (exemple : $\int_1^N \frac{dx}{x^3} = \frac12 - \frac{1}{2N^2} \to \frac12$).

> [!warning] Le piège classique
> « $u_n \to 0$ » est **nécessaire** pour que $\sum u_n$ converge, mais **pas suffisant** : $\frac1n \to 0$ et $\sum \frac1n$ diverge. Écrire « la série converge car son terme tend vers 0 » est une erreur sanctionnée.

> [!tip] À retenir
> $\sum \frac1n$ diverge, $\sum \frac{1}{n^2}$ converge ; les deux termes tendent vers $0$, mais $\frac{1}{n^2}$ décroît assez vite.

## 11. Suite croissante et majorée

**Théorème de la limite monotone :** une suite **croissante** et **majorée** converge (vers une limite inférieure ou égale au majorant).

Pour une série à termes **positifs**, les sommes partielles sont croissantes : $S_{n+1} - S_n = u_{n+1} \geq 0$. Il suffit donc de les **majorer** pour prouver la convergence.

**Exemple résolu** : $S_n = \sum_{k=1}^{n} \frac{1}{k^3}$.

1. Croissante : $S_{n+1} - S_n = \frac{1}{(n+1)^3} > 0$.
2. Majorée : $S_n \leq \frac32$ (partie 9).
3. Donc $(S_n)$ converge : la série $\sum \frac{1}{n^3}$ converge, et sa somme est $\leq \frac32$ (elle vaut environ $1{,}202$).

> [!warning] Piège
> Un majorant n'est pas la limite : « majorée par $\frac32$ » ne veut pas dire « tend vers $\frac32$ ».

> [!tip] À retenir
> Série à termes positifs + sommes partielles majorées ⇒ série convergente.

## 12. Ce qu'il faut savoir faire à l'examen

| On te demande… | Méthode |
|---|---|
| Développer $(i+1)^p - i^p$ | Triangle de Pascal ; le $i^p$ disparaît |
| Calculer $\sum i^p$ « en sommant » | Télescopage à gauche ($a_{n+1} - a_0$), linéarité à droite, sommes connues, factoriser par $(n+1)$ |
| Vérifier une formule pour $n$ donné | Somme à la main **et** formule, puis conclure qu'elles sont égales |
| Rappeler $\sum_{k=0}^{n} x^k$ | $\frac{x^{n+1} - 1}{x - 1}$ pour $x \neq 1$ (exposant = nombre de termes) |
| Calculer $\sum k\,x^{k-1}$ | Dériver la somme (terme par terme) et le quotient ($\frac{u'v - uv'}{v^2}$), égaliser |
| Calculer $\sum k\,x^k$ | Multiplier le résultat précédent par $x$, ou astuce $xS - S$ |
| Somme d'une série géométrique | Écrire $\lvert q \rvert < 1$, puis $\frac{\text{premier terme}}{1 - q}$ |
| Nombre moyen d'essais | $E = p\sum n\,q^{n-1} = \frac{1}{p}$ |
| Comparer $f(k)$ et une intégrale | Encadrer $x$, appliquer $f$ décroissante (sens inversé), intégrer sur une longueur $1$ |
| Majorer une somme | Premier terme à part + somme des intégrales (Chasles) + calcul de l'intégrale |
| Prouver qu'une série converge | Sommes partielles croissantes (termes positifs) et majorées |
| Comparer $\sum \frac1n$ et $\sum \frac{1}{n^2}$ | Même « terme → 0 », conclusions opposées : critère nécessaire, pas suffisant |

> [!tip] Réflexes de rédaction
> - Toujours **justifier** : « télescopage », « linéarité », « Chasles », « $\lvert q \rvert < 1$ », « $f$ décroissante », « croissance de l'intégrale », « croissante et majorée ».
> - Après chaque formule démontrée, un **contrôle** rapide avec $n = 1$ ou $n = 2$ évite de perdre des points sur une erreur de calcul.
> - Écrire une **phrase de conclusion** (« il faut en moyenne 4 tirages », « la série converge »).
