# Examen blanc 1 : partie entière et intégrales

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **1 h 30** pour les 6 exercices, comme à l'examen.
> 2. Fais **tous les exercices sans regarder ce cours** ni les indices, sur une feuille, en rédigeant comme sur une copie.
> 3. Quand le temps est écoulé, entre tes réponses dans le site, puis lis ce cours et les corrections détaillées de chaque question.
> 4. Pour les questions « Justifier » ou « Montrer que », compare ta rédaction à la réponse modèle, étape par étape.

Les exemples ci-dessous utilisent **d'autres nombres** que le sujet : ils montrent la méthode sans donner les réponses.

## 1. La partie entière

**Définition :** pour tout réel $x$, la partie entière $\lfloor x \rfloor$ est l'**unique entier** $n$ tel que
$$n \le x < n + 1.$$
C'est l'entier juste en dessous de $x$ (ou $x$ lui-même s'il est entier). On a toujours $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$, autrement dit $x - 1 < \lfloor x \rfloor \le x$.

**Exemples résolus pas à pas :**

| $x$ | On cherche $n$ avec $n \le x < n + 1$ | $\lfloor x \rfloor$ |
|---|---|---|
| $3{,}7$ | $3 \le 3{,}7 < 4$ | $3$ |
| $5$ | $5 \le 5 < 6$ | $5$ |
| $-2{,}3$ | $-3 \le -2{,}3 < -2$ ($-2$ ne marche pas : $-2 > -2{,}3$) | $-3$ |
| $-0{,}4$ | $-1 \le -0{,}4 < 0$ | $-1$ |

**La partie décimale** (ou fractionnaire) est $t = x - \lfloor x \rfloor$. Elle est toujours dans $[0;1[$ : $3{,}7 = 3 + 0{,}7$, et $-2{,}3 = -3 + 0{,}7$.

> [!tip] À retenir
> - Pour prouver que $\lfloor y \rfloor = m$, on montre que $m$ est entier et que $m \le y < m + 1$.
> - Si $y = m + s$ avec $m$ **entier** et $s \in [0;1[$, alors $\lfloor y \rfloor = m$.
> - On peut sortir un entier d'une partie entière : $\lfloor m + y \rfloor = m + \lfloor y \rfloor$ si $m \in \mathbb{Z}$.

> [!warning] Pièges
> - Pour un négatif, **effacer les décimales est faux** : $\lfloor -2{,}3 \rfloor = -3$, pas $-2$. La partie entière descend toujours (vers $-\infty$).
> - Ce n'est pas un arrondi : $\lfloor 4{,}9 \rfloor = 4$, pas $5$.
> - En général $\lfloor a + b \rfloor \ne \lfloor a \rfloor + \lfloor b \rfloor$ : $\lfloor 0{,}6 + 0{,}6 \rfloor = 1$ mais $\lfloor 0{,}6 \rfloor + \lfloor 0{,}6 \rfloor = 0$. De même $\lfloor 2x \rfloor \ne 2\lfloor x \rfloor$ en général.

## 2. Compter avec la partie entière

### Nombre de multiples de $k$ entre $1$ et $n$

Les multiples de $k$ entre $1$ et $n$ sont $k, 2k, \dots, mk$ où $m$ est le plus grand entier tel que $mk \le n$. On a $mk \le n < (m+1)k$, donc $m \le \frac{n}{k} < m + 1$ : c'est la définition de la partie entière, donc **il y en a $\lfloor n/k \rfloor$**.

**Exemple résolu :** combien de multiples de $9$ entre $1$ et $200$ ?
1. $\frac{200}{9} \approx 22{,}2$.
2. $\lfloor 22{,}2 \rfloor = 22$.
3. Vérification : $22 \times 9 = 198 \le 200$ et $23 \times 9 = 207 > 200$. Il y en a $22$.

### « Divisible par $a$ ou par $b$ » : l'inclusion-exclusion

$$|A \cup B| = |A| + |B| - |A \cap B|.$$
En additionnant les multiples de $a$ et ceux de $b$, on compte **deux fois** les nombres divisibles par les deux, c'est-à-dire les multiples du **PPCM** de $a$ et $b$. On les retire une fois.

**Exemple résolu :** combien d'entiers entre $1$ et $500$ sont divisibles par $4$ ou par $6$ ?
1. Multiples de $4$ : $\lfloor 500/4 \rfloor = 125$.
2. Multiples de $6$ : $\lfloor 500/6 \rfloor = \lfloor 83{,}3 \rfloor = 83$.
3. Divisibles par $4$ **et** par $6$ : multiples de $\text{ppcm}(4, 6) = 12$ : $\lfloor 500/12 \rfloor = \lfloor 41{,}7 \rfloor = 41$.
4. Total : $125 + 83 - 41 = 167$.

> [!warning] Pièges
> - Oublier de retirer les doublons (ici on trouverait $208$).
> - Retirer les multiples du **produit** $4 \times 6 = 24$ au lieu du PPCM $12$ : le nombre $12$ est divisible par $4$ et par $6$, mais pas par $24$. Le produit ne marche que si $a$ et $b$ n'ont aucun diviseur commun (par exemple $3$ et $7$ : PPCM $= 21$).
> - Retirer les doublons **deux fois** : on obtient « par $a$ ou par $b$ mais pas les deux » (ou exclusif), ce n'est pas la question.

### Les zéros à la fin d'une factorielle (formule de Legendre)

$n! = 1 \times 2 \times \dots \times n$. Chaque zéro final est un facteur $10 = 2 \times 5$. Il y a toujours plus de facteurs $2$ que de facteurs $5$ (un nombre sur deux est pair, un sur cinq est multiple de $5$), donc **le nombre de zéros est le nombre de facteurs $5$** de $n!$ :
$$\left\lfloor \frac{n}{5} \right\rfloor + \left\lfloor \frac{n}{25} \right\rfloor + \left\lfloor \frac{n}{125} \right\rfloor + \dots$$
- $\lfloor n/5 \rfloor$ : chaque multiple de $5$ apporte un facteur $5$ ;
- $\lfloor n/25 \rfloor$ : chaque multiple de $25 = 5^2$ en apporte un **deuxième** ;
- $\lfloor n/125 \rfloor$ : chaque multiple de $125 = 5^3$ en apporte un **troisième**, etc.

**Exemple résolu :** par combien de zéros se termine $60!$ ?
1. $\lfloor 60/5 \rfloor = 12$.
2. $\lfloor 60/25 \rfloor = 2$ ($25$ et $50$).
3. $\lfloor 60/125 \rfloor = 0$, on s'arrête.
4. Total : $12 + 2 = 14$ zéros.

**Autre exemple :** $130!$ : $\lfloor 130/5 \rfloor = 26$, $\lfloor 130/25 \rfloor = 5$, $\lfloor 130/125 \rfloor = 1$ ($125 = 5^3$ apporte trois $5$ en tout). Total : $26 + 5 + 1 = 32$ zéros.

La même formule marche pour n'importe quel nombre premier $p$ : le nombre de facteurs $p$ dans $n!$ est $\lfloor n/p \rfloor + \lfloor n/p^2 \rfloor + \dots$ Par exemple, facteurs $2$ dans $20!$ : $10 + 5 + 2 + 1 = 18$.

> [!tip] À retenir
> - Multiples de $k$ entre $1$ et $n$ : $\lfloor n/k \rfloor$.
> - « Par $a$ ou par $b$ » : $\lfloor n/a \rfloor + \lfloor n/b \rfloor - \lfloor n/\text{ppcm}(a,b) \rfloor$.
> - Zéros de $n!$ : $\lfloor n/5 \rfloor + \lfloor n/25 \rfloor + \lfloor n/125 \rfloor + \dots$

> [!warning] Pièges
> - Oublier les multiples de $25$, $125$… qui apportent plusieurs $5$.
> - Compter les facteurs $2$ : c'est le facteur le **plus rare** ($5$) qui limite le nombre de paires $2 \times 5$.
> - Compter seulement les multiples de $10$ : $4 \times 5 = 20$ donne aussi un zéro.

## 3. Nombre de chiffres d'un entier

Un entier $n \ge 1$ s'écrit avec $d$ chiffres en base $10$ exactement quand
$$10^{d-1} \le n < 10^d.$$
(Le plus petit nombre à $d$ chiffres est $10^{d-1}$, par exemple $1000$ pour $d = 4$ ; le plus grand est $10^d - 1$, par exemple $9999$.)

La fonction $\log_{10}$ est **croissante** : elle garde l'ordre. Comme $\log_{10}(10^p) = p$ :
$$d - 1 \le \log_{10} n < d \quad\text{donc}\quad \lfloor \log_{10} n \rfloor = d - 1 \quad\text{et}\quad d = \lfloor \log_{10} n \rfloor + 1.$$

**Exemple résolu :** combien de chiffres a $5^{40}$, sachant que $\log_{10} 5 \approx 0{,}69897$ ?
1. $\log_{10}(5^{40}) = 40 \times \log_{10} 5 \approx 40 \times 0{,}69897 = 27{,}9588$ (on utilise $\log_{10}(a^p) = p \log_{10} a$).
2. $\lfloor 27{,}9588 \rfloor = 27$.
3. Nombre de chiffres : $27 + 1 = 28$.

**En base 2 (nombre de bits) :** même raisonnement, $n$ a $b$ bits quand $2^{b-1} \le n < 2^b$, donc $b = \lfloor \log_2 n \rfloor + 1$. En pratique, on encadre $n$ entre deux puissances de $2$.

**Exemple résolu :** combien de bits pour écrire $300$ ?
1. Puissances de $2$ : $2^8 = 256$ et $2^9 = 512$.
2. $256 \le 300 < 512$, donc $8 \le \log_2 300 < 9$ et $\lfloor \log_2 300 \rfloor = 8$.
3. Il faut $8 + 1 = 9$ bits. (Vérification : $300 = 256 + 32 + 8 + 4 = 100101100_2$.)

| Puissance | $2^5$ | $2^6$ | $2^7$ | $2^8$ | $2^9$ | $2^{10}$ |
|---|---|---|---|---|---|---|
| Valeur | $32$ | $64$ | $128$ | $256$ | $512$ | $1024$ |

> [!tip] À retenir
> - Chiffres en base $10$ : $\lfloor \log_{10} n \rfloor + 1$. Bits : $\lfloor \log_2 n \rfloor + 1$.
> - Pour une puissance : $\log_{10}(a^p) = p\log_{10} a$.
> - Dans une preuve, dire **pourquoi** l'ordre est gardé : $\log$ est croissante.

> [!warning] Pièges
> - Oublier le $+1$ : $10^{3} = 1000$ a $4$ chiffres, pas $3$.
> - Écrire $10^{d-1} < n$ (strict) : faux pour $n = 10^{d-1}$ lui-même. L'inégalité est **large** à gauche, **stricte** à droite.
> - Confondre nombre de chiffres et nombre de bits.

## 4. Démontrer une identité : disjonction de cas sur la partie décimale

**Méthode :**
1. On écrit $x = n + t$ avec $n = \lfloor x \rfloor$ (entier) et $t = x - \lfloor x \rfloor \in [0;1[$.
2. On découpe $[0;1[$ en cas, selon la valeur de $t$ (souvent $t < \frac12$ et $t \ge \frac12$, ou $t = 0$ et $t > 0$).
3. Dans chaque cas, on écrit chaque nombre comme « **entier + morceau dans $[0;1[$** » : l'entier est sa partie entière.
4. On compare les deux membres, puis on conclut : « les cas couvrent tout $[0;1[$, donc l'égalité est vraie pour tout $x$ ».

**Exemple résolu :** montrer que $\lfloor x \rfloor + \lfloor -x \rfloor$ vaut $0$ si $x$ est entier et $-1$ sinon.

On écrit $x = n + t$, $n$ entier, $t \in [0;1[$.
- **Cas $t = 0$** ($x$ entier) : $-x = -n$ est entier, donc $\lfloor -x \rfloor = -n$ et la somme vaut $n + (-n) = 0$.
- **Cas $t > 0$** : $-x = -n - t$. Le morceau $-t$ est dans $]-1;0[$, pas dans $[0;1[$ : on fait passer $1$. $-x = (-n - 1) + (1 - t)$ avec $1 - t \in\, ]0;1[$. Donc $\lfloor -x \rfloor = -n - 1$ et la somme vaut $n + (-n - 1) = -1$.

Les deux cas couvrent tout $t \in [0;1[$ : la propriété est démontrée. Vérification numérique : $x = 2{,}4$ donne $2 + \lfloor -2{,}4 \rfloor = 2 + (-3) = -1$ ✓.

**Encadrer le morceau :** si $0 \le t < \frac13$, alors en multipliant par $3$ : $0 \le 3t < 1$ ; si $\frac13 \le t < \frac23$, alors $1 \le 3t < 2$, donc $3t - 1 \in [0;1[$. C'est le même genre de calcul qui sert à trouver $\lfloor 3x \rfloor$ ($3n$, $3n + 1$ ou $3n + 2$ selon le cas).

> [!tip] À retenir
> Si le morceau dépasse $1$ (ou est négatif), on retire $1$ au morceau et on l'ajoute à l'entier (ou l'inverse), jusqu'à avoir un morceau dans $[0;1[$.

> [!warning] Pièges
> - Sortir d'une partie entière un nombre qui n'est **pas entier**.
> - Oublier la phrase de conclusion « tous les cas sont couverts ».
> - Vérifier sur des exemples **n'est pas** une démonstration : c'est seulement un contrôle.

## 5. Intégrale d'une fonction en escalier et relation de Chasles

**Relation de Chasles :** pour $a \le b \le c$,
$$\int_a^c f(x)\,dx = \int_a^b f(x)\,dx + \int_b^c f(x)\,dx.$$
Elle permet de couper une intégrale en morceaux, et inversement de **recoller** des morceaux qui se suivent : $\int_1^2 + \int_2^3 + \dots + \int_{m}^{m+1} = \int_1^{m+1}$.

**Intégrale d'une constante :** $\int_a^b c \, dx = c \times (b - a)$ (aire d'un rectangle). Sur un intervalle de longueur $1$, elle vaut $c$.

**Fonction en escalier :** $\lfloor x \rfloor$ est constante sur chaque $[k;k+1[$ (elle vaut $k$). Changer la valeur d'une fonction **en un seul point** (ici en $x = k + 1$) ne change pas l'intégrale. Donc
$$\int_k^{k+1} \lfloor x \rfloor \, dx = k.$$

**Exemple résolu :** $\int_1^4 \lfloor x \rfloor \, dx$.
1. Chasles : $\int_1^4 = \int_1^2 + \int_2^3 + \int_3^4$.
2. Sur $[1;2[$, $\lfloor x \rfloor = 1$ ; sur $[2;3[$, $2$ ; sur $[3;4[$, $3$.
3. Total : $1 + 2 + 3 = 6$.

**Exemple avec un bout de marche :** $\int_0^{2{,}5} \lfloor x \rfloor \, dx = \int_0^1 0\,dx + \int_1^2 1\,dx + \int_2^{2{,}5} 2\,dx = 0 + 1 + 2 \times 0{,}5 = 2$.

**Somme des entiers :** pour finir ce genre de calcul, on utilise
$$1 + 2 + \dots + m = \sum_{k=1}^{m} k = \frac{m(m+1)}{2}.$$
Exemple : $0 + 1 + \dots + 9 = \frac{9 \times 10}{2} = 45$. Attention au **dernier terme** : si la somme s'arrête à $m - 1$, la formule devient $\frac{(m-1)m}{2}$.

> [!tip] À retenir
> Intégrale d'une fonction en escalier = somme des « hauteur × largeur » de chaque marche, en coupant avec Chasles là où la fonction change de valeur.

> [!warning] Pièges
> - Se tromper sur la dernière marche : sur $[0;m]$, la dernière marche est $[m-1;m]$, de hauteur $m - 1$ (pas $m$).
> - Mal compter les marches : sur $[0;m]$, il y en a $m$, de hauteurs $0, 1, \dots, m - 1$ (la première, de hauteur $0$, n'ajoute rien mais compte dans le nombre de marches).

## 6. Valeur moyenne d'une fonction

**Définition :** la valeur moyenne de $f$ sur $[a;b]$ (avec $a < b$) est
$$\mu = \frac{1}{b - a} \int_a^b f(x)\,dx.$$
C'est la hauteur du rectangle de base $[a;b]$ qui a la même aire que la courbe.

**Exemple résolu :** valeur moyenne de $f(x) = x^2$ sur $[0;2]$.
1. $\int_0^2 x^2 \, dx = \left[\frac{x^3}{3}\right]_0^2 = \frac83$.
2. Longueur : $2 - 0 = 2$.
3. $\mu = \frac{1}{2} \times \frac{8}{3} = \frac43$.

**Exemple résolu :** valeur moyenne de $g(x) = 2x$ sur $[0;4]$ : $\int_0^4 2x\,dx = \left[x^2\right]_0^4 = 16$, puis $\frac{16}{4} = 4$. C'est $g(2)$, la valeur au **milieu** : pour une fonction affine, la moyenne est la valeur au milieu de l'intervalle.

**Linéarité :** $\int (f - g) = \int f - \int g$. Elle permet de déduire une intégrale de deux autres déjà calculées.

**Exemple :** la partie décimale $x - \lfloor x \rfloor$ sur $[2;3]$ vaut $x - 2$, qui monte de $0$ à $1$ : c'est un triangle d'aire $\frac12$, donc sa moyenne sur $[2;3]$ est $\frac12$.

> [!tip] À retenir
> - Moyenne = intégrale ÷ longueur ; intégrale = moyenne × longueur.
> - Comparer deux moyennes = comparer « en moyenne » deux fonctions.

> [!warning] Pièges
> - Oublier de diviser par la longueur (on donne l'intégrale au lieu de la moyenne).
> - Faire $\frac{f(a) + f(b)}{2}$ : ça ne marche **que** pour une fonction affine ($x^2$ sur $[0;2]$ donnerait $2$ au lieu de $\frac43$).

## 7. Vérifier une primitive en dérivant, et identifier des coefficients

**Principe :** $F$ est une primitive de $f$ sur $I$ si $F'(x) = f(x)$ pour tout $x \in I$. Pour **vérifier** (ou « montrer ») qu'une fonction donnée est une primitive, on la **dérive**. Puis $\int_a^b f(x)\,dx = F(b) - F(a)$.

**Rappel de dérivées :** $(uv)' = u'v + uv'$, $(\ln x)' = \frac1x$, $(e^x)' = e^x$, $(x^n)' = nx^{n-1}$.

**Exemple résolu :** montrer que $G(x) = \frac{x^3}{3}\ln x - \frac{x^3}{9}$ est une primitive de $x^2 \ln x$ sur $]0;+\infty[$.
1. Produit $\frac{x^3}{3} \ln x$ : $u = \frac{x^3}{3}$, $u' = x^2$ ; $v = \ln x$, $v' = \frac1x$. Dérivée : $x^2 \ln x + \frac{x^3}{3} \cdot \frac1x = x^2 \ln x + \frac{x^2}{3}$.
2. $\left(\frac{x^3}{9}\right)' = \frac{3x^2}{9} = \frac{x^2}{3}$.
3. $G'(x) = x^2 \ln x + \frac{x^2}{3} - \frac{x^2}{3} = x^2 \ln x$ ✓.

**Calcul d'intégrale :** avec $F(x) = (x - 1)e^x$, primitive de $xe^x$ (on vérifie : $F'(x) = e^x + (x - 1)e^x = xe^x$),
$$\int_0^1 xe^x\,dx = F(1) - F(0) = 0 \times e - (-1) \times 1 = 1.$$

**Identification des coefficients :** quand on connaît la **forme** de la primitive, on dérive la forme générale et on identifie. Deux polynômes sont égaux si et seulement si leurs coefficients de même degré sont égaux.

**Exemple résolu :** une primitive de $xe^{2x}$ sous la forme $H(x) = (ax + b)e^{2x}$.
1. Dérivée (produit, et $(e^{2x})' = 2e^{2x}$) : $H'(x) = a e^{2x} + (ax + b) \cdot 2e^{2x} = \left(2a\,x + (a + 2b)\right)e^{2x}$.
2. On veut $H'(x) = xe^{2x} = (1 \cdot x + 0)e^{2x}$.
3. Coefficient de $x$ : $2a = 1$, donc $a = \frac12$. Constante : $a + 2b = 0$, donc $b = -\frac14$.
4. $H(x) = \left(\frac{x}{2} - \frac14\right)e^{2x}$. Vérification : $H'(x) = \frac12 e^{2x} + \left(x - \frac12\right)e^{2x} = xe^{2x}$ ✓.

> [!tip] À retenir
> - « Montrer que $F$ est une primitive de $f$ » = calculer $F'$ et retrouver $f$.
> - Forme connue : dériver la forme générale, **regrouper par puissance de $x$**, écrire la cible avec ses coefficients nuls, identifier degré par degré, en cascade.

> [!warning] Pièges
> - La dérivée d'un produit n'est **pas** le produit des dérivées ; et on n'intègre pas un produit facteur par facteur.
> - $\ln 1 = 0$ et $e^0 = 1$ : en calculant $F(a)$, garde **tous** les termes ($F(1) = 1 \times \ln 1 - 1 = -1$ pour $F(x) = x\ln x - x$, pas $0$).
> - Toujours « $F(\text{haut}) - F(\text{bas})$ », avec des parenthèses autour de $F(\text{bas})$.

## 8. Comparer une somme et une intégrale

**Croissance de l'intégrale :** si $f(x) \le g(x)$ pour tout $x \in [a;b]$ avec $a \le b$, alors $\int_a^b f \le \int_a^b g$.

**Méthode pour une fonction décroissante $f$ :**
1. Pour $x \in [k;k+1]$ : $f(k+1) \le f(x) \le f(k)$ (une fonction décroissante renverse l'ordre).
2. On intègre sur $[k;k+1]$, de longueur $1$ : $f(k+1) \le \int_k^{k+1} f(x)\,dx \le f(k)$.
3. On somme sur $k$ ; Chasles recolle les intégrales en une seule.
4. On obtient un encadrement de la somme $\sum f(k)$ par des intégrales que l'on sait calculer.

**Exemple résolu :** $S_n = \sum_{k=1}^{n} \frac{1}{\sqrt k}$, avec $f(x) = \frac{1}{\sqrt x}$ décroissante sur $]0;+\infty[$.
1. Pour $x \in [k;k+1]$ : $\frac{1}{\sqrt{k+1}} \le \frac{1}{\sqrt x} \le \frac{1}{\sqrt k}$.
2. On intègre : $\int_k^{k+1} \frac{dx}{\sqrt x} \le \frac{1}{\sqrt k}$.
3. On somme pour $k = 1, \dots, n$ : $\int_1^{n+1} \frac{dx}{\sqrt x} \le S_n$.
4. Une primitive de $\frac{1}{\sqrt x}$ est $2\sqrt x$ : $\int_1^{n+1} \frac{dx}{\sqrt x} = 2\sqrt{n+1} - 2$.
5. Donc $S_n \ge 2\sqrt{n+1} - 2 \to +\infty$ : $S_n \to +\infty$.

**Choisir les indices :** pour l'autre côté, on somme $f(k+1) \le \int_k^{k+1} f$ pour $k = 1, \dots, n - 1$ : à gauche on obtient $f(2) + \dots + f(n) = S_n - f(1)$, à droite $\int_1^n f$.

**Limites utiles :**
- **Comparaison :** si $u_n \ge v_n$ et $v_n \to +\infty$, alors $u_n \to +\infty$.
- **Gendarmes (encadrement) :** si $v_n \le u_n \le w_n$ et $v_n \to \ell$, $w_n \to \ell$, alors $u_n \to \ell$.
- $\ln(n+1) = \ln n + \ln\left(1 + \frac1n\right)$ et $\ln\left(1 + \frac1n\right) \to 0$.

**Séries :** la série $\sum u_n$ **converge** si ses sommes partielles $u_1 + \dots + u_n$ ont une limite **finie**. Si la série converge, alors $u_n \to 0$ (condition **nécessaire**). Mais la réciproque est fausse : dans l'exemple, $\frac{1}{\sqrt n} \to 0$ et pourtant $\sum \frac{1}{\sqrt n}$ diverge.

> [!tip] À retenir
> - Fonction décroissante : $f(k+1) \le \int_k^{k+1} f \le f(k)$, puis on somme et on recolle avec Chasles.
> - « $u_n \to 0$ » est **nécessaire** pour que $\sum u_n$ converge, **pas suffisant**.

> [!warning] Pièges
> - Garder le sens des inégalités en passant à l'inverse : pour des positifs, $a \le b \Rightarrow \frac1a \ge \frac1b$.
> - Diviser une inégalité par $\ln n$ sans dire que $\ln n > 0$ (vrai seulement pour $n \ge 2$).
> - Écrire $\frac{+\infty}{+\infty} = 1$ : c'est une forme indéterminée, il faut transformer l'expression.

## Ce qu'il faut savoir faire à l'examen

| Question | Méthode |
|---|---|
| Calculer $\lfloor x \rfloor$ | Trouver l'entier $n$ avec $n \le x < n + 1$ (attention aux négatifs) |
| Montrer que $\lfloor y \rfloor = m$ | Montrer $m$ entier et $m \le y < m + 1$ |
| Compter des multiples | $\lfloor n/k \rfloor$ ; « ou » : inclusion-exclusion avec le PPCM |
| Zéros de $n!$ | $\lfloor n/5 \rfloor + \lfloor n/25 \rfloor + \lfloor n/125 \rfloor + \dots$ |
| Nombre de chiffres / de bits | $\lfloor \log_{10} n \rfloor + 1$ / $\lfloor \log_2 n \rfloor + 1$, via $10^{d-1} \le n < 10^d$ |
| Identité avec des parties entières | $x = n + t$, cas sur $t$, « entier + morceau dans $[0;1[$ », conclure sur tous les cas |
| Intégrale d'une fonction en escalier | Chasles, puis hauteur × largeur sur chaque marche, somme des entiers |
| Valeur moyenne | $\frac{1}{b-a}\int_a^b f$ |
| Vérifier une primitive | Dériver $F$ et retrouver $f$, puis $F(b) - F(a)$ |
| Primitive de forme connue | Dériver la forme générale, regrouper par degré, identifier |
| Comparer somme et intégrale | Encadrer sur $[k;k+1]$, intégrer, sommer, Chasles |
| Limite d'un quotient $\frac{\infty}{\infty}$ | Encadrer puis gendarmes |
| Convergence d'une série | Limite finie des sommes partielles ; $u_n \to 0$ ne suffit pas |

> [!tip] Rédaction
> Dans une copie, chaque inégalité qui change de sens ou se conserve doit être justifiée (« $\log$ est croissante », « la fonction inverse est décroissante », « croissance de l'intégrale », « $\ln n > 0$ pour $n \ge 2$ »). C'est là que se jouent les points.
