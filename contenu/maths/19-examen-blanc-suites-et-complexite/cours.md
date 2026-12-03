# Examen blanc 3 : suites et complexité

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **1 h 15** pour les exercices 11 à 15.
> 2. Fais **tous les exercices sans regarder ce cours**, au brouillon, comme le jour de l'examen (rédige les récurrences en entier).
> 3. Quand le temps est écoulé, entre tes réponses, puis lis ce cours et les corrections détaillées de chaque question.
>
> Les exemples ci-dessous utilisent **d'autres nombres** que ceux du sujet : ils montrent la méthode sans donner les réponses.

## 1. Suites définies par récurrence $u_{n+1} = f(u_n)$

Une suite est **définie par récurrence** quand on donne le premier terme $u_0$ et une règle pour passer d'un terme au suivant : $u_{n+1} = f(u_n)$. Pour connaître $u_3$, on n'a pas de formule directe : on calcule $u_1$, puis $u_2$, puis $u_3$, chacun à partir du précédent.

**Exemple résolu** : $v_0 = 2$ et $v_{n+1} = 2 + \dfrac{1}{v_n}$. Calculer $v_1$, $v_2$, $v_3$ en fractions.

1. $v_1 = 2 + \dfrac{1}{v_0} = 2 + \dfrac{1}{2} = \dfrac{4}{2} + \dfrac{1}{2} = \dfrac{5}{2}$.
2. $v_2 = 2 + \dfrac{1}{v_1} = 2 + \dfrac{1}{5/2}$. Diviser par une fraction, c'est multiplier par son inverse : $\dfrac{1}{5/2} = \dfrac{2}{5}$. Donc $v_2 = \dfrac{10}{5} + \dfrac{2}{5} = \dfrac{12}{5}$.
3. $v_3 = 2 + \dfrac{1}{12/5} = 2 + \dfrac{5}{12} = \dfrac{24}{12} + \dfrac{5}{12} = \dfrac{29}{12}$.

> [!tip] À retenir
> Pour une suite $u_{n+1} = f(u_n)$ : on remplace $u_n$ par la valeur **qu'on vient de trouver**, un terme à la fois. L'inverse d'une fraction se retourne : $\dfrac{1}{a/b} = \dfrac{b}{a}$.

> [!warning] Pièges
> - Écrire $\dfrac{1}{5/2} = \dfrac{5}{2}$ : on a oublié de retourner la fraction.
> - Décaler les indices : $v_1$ se calcule avec $v_0$, pas avec $v_1$.
> - Donner une valeur arrondie ($2{,}42$) quand on demande une **fraction**.

## 2. Le raisonnement par récurrence (simple)

On veut prouver qu'une propriété $P(n)$ est vraie **pour tout** entier $n \ge n_0$. Au lieu de tester des valeurs (ce qui ne prouve rien), on fait comme un domino :

1. **Initialisation** : on vérifie $P(n_0)$ (le premier domino tombe).
2. **Hérédité** : on suppose $P(n)$ vraie pour un $n$ quelconque (c'est l'**hypothèse de récurrence**) et on **démontre** $P(n+1)$ (chaque domino fait tomber le suivant).
3. **Conclusion** : « Par récurrence, $P(n)$ est vraie pour tout $n \ge n_0$. »

**Exemple résolu** : avec la suite $v$ du §1, montrer que $v_n \ge 2$ pour tout $n$.

- On pose $P(n)$ : « $v_n \ge 2$ ».
- **Initialisation** : $v_0 = 2 \ge 2$, donc $P(0)$ est vraie.
- **Hérédité** : soit $n \in \mathbb{N}$ tel que $v_n \ge 2$. Alors $v_n > 0$, donc $\dfrac{1}{v_n} > 0$, donc $v_{n+1} = 2 + \dfrac{1}{v_n} > 2$. En particulier $v_{n+1} \ge 2$ : $P(n+1)$ est vraie.
- **Conclusion** : par récurrence, $v_n \ge 2$ pour tout $n \in \mathbb{N}$.

**Deuxième exemple** (une inégalité avec des puissances) : montrer que $2^n \ge n + 1$ pour tout $n \in \mathbb{N}$.

- Initialisation : $2^0 = 1 \ge 0 + 1$ ✓.
- Hérédité : si $2^n \ge n + 1$, alors $2^{n+1} = 2 \times 2^n \ge 2(n+1) = 2n + 2 \ge n + 2$ (car $n \ge 0$). C'est $P(n+1)$.
- Conclusion : vrai pour tout $n$.

> [!tip] À retenir
> Écris toujours les **trois** étapes avec leurs titres, et dis **où** tu utilises l'hypothèse de récurrence. Pour une suite $u_{n+1} = f(u_n)$, l'hérédité consiste à partir de l'information sur $u_n$ et à « passer à travers » $f$.

> [!warning] Pièges
> - Supposer ce qu'on veut montrer « pour tout $n$ » dans l'hérédité : on suppose $P(n)$ pour **un** $n$ fixé, pas pour tous.
> - Oublier l'initialisation : sans premier domino, rien ne tombe.
> - Diviser par $u_n$ sans avoir dit que $u_n > 0$ (ou $\ne 0$).

## 3. Point fixe : vers quoi la suite peut-elle converger ?

Si $u_n \to \ell$ et si $f$ est continue en $\ell$, alors en passant à la limite dans $u_{n+1} = f(u_n)$ on obtient $\ell = f(\ell)$ : la limite est un **point fixe** de $f$. On trouve donc les **candidats** pour la limite en résolvant $\ell = f(\ell)$.

**Exemple résolu** : pour $v_{n+1} = 2 + \dfrac{1}{v_n}$, les candidats vérifient $\ell = 2 + \dfrac{1}{\ell}$.

1. On multiplie par $\ell \ne 0$ : $\ell^2 = 2\ell + 1$, soit $\ell^2 - 2\ell - 1 = 0$.
2. Discriminant : $\Delta = 4 + 4 = 8$, donc $\ell = \dfrac{2 \pm \sqrt 8}{2} = 1 \pm \sqrt 2$.
3. Comme $v_n \ge 2$, la limite (si elle existe) est $\ge 2$ : seul $\psi = 1 + \sqrt 2 \approx 2{,}414$ convient.

**Vérifier une égalité sur un nombre avec racine** : montrons que $\psi = 1 + \sqrt 2$ vérifie $\psi^2 = 2\psi + 1$.

1. $\psi^2 = (1 + \sqrt 2)^2 = 1 + 2\sqrt 2 + (\sqrt 2)^2 = 1 + 2\sqrt 2 + 2 = 3 + 2\sqrt 2$ (identité $(a+b)^2 = a^2 + 2ab + b^2$).
2. $2\psi + 1 = 2 + 2\sqrt 2 + 1 = 3 + 2\sqrt 2$.
3. Les deux côtés sont égaux. En divisant par $\psi \ne 0$ : $\psi = 2 + \dfrac{1}{\psi}$, c'est-à-dire $\psi$ est bien un point fixe.

Le **nombre d'or** $\varphi = \dfrac{1 + \sqrt 5}{2} \approx 1{,}618$ est, de la même façon, la solution positive d'une équation du second degré : c'est le point fixe d'une suite du même type (exercice 11).

> [!tip] À retenir
> Candidats pour la limite : résoudre $\ell = f(\ell)$. Pour vérifier une égalité avec $\sqrt{\ }$, développe chaque côté séparément et compare. Diviser une égalité par un nombre non nul la transforme en une autre égalité.

> [!warning] Pièges
> - $\ell = f(\ell)$ donne des **candidats**, pas une preuve de convergence : il faut encore montrer que la suite converge (§4).
> - $(1 + \sqrt 2)^2 \ne 1 + 2$ : on n'oublie pas le double produit $2ab$.
> - Garder une solution impossible (ici $1 - \sqrt 2 < 0$ alors que $v_n \ge 2$).

## 4. Majorer l'écart $|u_n - \ell|$ par une suite géométrique

Pour **prouver** que $u_n \to \ell$, une méthode très courante :

1. Calculer $u_{n+1} - \ell$ en fonction de $u_n - \ell$ (en utilisant $\ell = f(\ell)$).
2. Obtenir une inégalité $|u_{n+1} - \ell| \le q\,|u_n - \ell|$ avec un nombre fixe $0 \le q < 1$.
3. En déduire par récurrence $|u_n - \ell| \le q^n\,|u_0 - \ell|$.
4. Comme $q^n \to 0$ (car $0 \le q < 1$), l'écart tend vers 0 : $u_n \to \ell$.

**Exemple résolu** : $v_0 = 2$, $v_{n+1} = 2 + \dfrac{1}{v_n}$, $\psi = 1 + \sqrt 2$ (donc $\psi = 2 + \dfrac{1}{\psi}$).

1. $v_{n+1} - \psi = \left(2 + \dfrac{1}{v_n}\right) - \left(2 + \dfrac{1}{\psi}\right) = \dfrac{1}{v_n} - \dfrac{1}{\psi} = \dfrac{\psi - v_n}{v_n\,\psi}$ (même dénominateur $v_n\psi$).
2. En valeur absolue ($v_n > 0$, $\psi > 0$) : $|v_{n+1} - \psi| = \dfrac{|v_n - \psi|}{v_n\,\psi}$. Comme $v_n \ge 2$ (§2), $v_n\psi \ge 2\psi$, donc $\dfrac{1}{v_n \psi} \le \dfrac{1}{2\psi}$ et $|v_{n+1} - \psi| \le \dfrac{|v_n - \psi|}{2\psi}$.
3. Récurrence : $P(n)$ : « $|v_n - \psi| \le \dfrac{|v_0 - \psi|}{(2\psi)^n}$ ».
   - $n = 0$ : $(2\psi)^0 = 1$, on a l'égalité.
   - Si $P(n)$ est vraie : $|v_{n+1} - \psi| \le \dfrac{|v_n - \psi|}{2\psi} \le \dfrac{1}{2\psi} \cdot \dfrac{|v_0 - \psi|}{(2\psi)^n} = \dfrac{|v_0 - \psi|}{(2\psi)^{n+1}}$.
4. $2\psi \approx 4{,}83 > 1$, donc $(2\psi)^n \to +\infty$ et $\dfrac{1}{(2\psi)^n} \to 0$ : l'écart tend vers 0, donc $v_n \to \psi$.

Vérification numérique : $v_3 = \dfrac{29}{12} \approx 2{,}4167$ et $\psi \approx 2{,}4142$ : déjà très proches.

> [!tip] À retenir
> « Écart du suivant $\le$ écart actuel divisé par un nombre $> 1$ » ⟹ l'écart est majoré par une suite géométrique qui tend vers 0 ⟹ convergence. C'est le même enchaînement à chaque fois : différence, valeur absolue, minoration du dénominateur, récurrence, limite.

> [!warning] Pièges
> - Majorer $\dfrac{1}{v_n\psi}$ demande une **minoration** de $v_n$ (plus le dénominateur est grand, plus la fraction est petite).
> - Une suite géométrique $q^n$ ne tend vers 0 que si $|q| < 1$ ; $\dfrac{1}{a^n} \to 0$ seulement si $a > 1$.

## 5. Récurrence double

Quand chaque terme dépend des **deux** précédents ($u_{n+2} = a\,u_{n+1} + b\,u_n$), une récurrence simple ne suffit pas : pour prouver $P(n+2)$ on a besoin de $P(n)$ **et** de $P(n+1)$.

> [!info] Récurrence double
> Si $P(0)$ et $P(1)$ sont vraies, et si pour tout $n$, « $P(n)$ et $P(n+1)$ » implique $P(n+2)$, alors $P(n)$ est vraie pour tout $n \in \mathbb{N}$.

**Exemple résolu** : $w_0 = w_1 = 1$ et $w_{n+2} = w_{n+1} + w_n$ (suite de Fibonacci). Montrer que $\left(\tfrac32\right)^{n-1} \le w_n \le 2^n$ pour tout $n$.

1. Premiers termes : $w_2 = 1 + 1 = 2$, $w_3 = 2 + 1 = 3$, $w_4 = 3 + 2 = 5$, $w_5 = 8$.
2. **Initialisation** (deux cas !) :
   - $P(0)$ : $\left(\tfrac32\right)^{-1} = \tfrac23 \le 1 \le 2^0 = 1$ ✓.
   - $P(1)$ : $\left(\tfrac32\right)^0 = 1 \le 1 \le 2$ ✓.
3. **Hérédité** : on suppose $P(n)$ et $P(n+1)$ vraies.
   - Majoration : $w_{n+2} = w_{n+1} + w_n \le 2^{n+1} + 2^n = 2^n(2 + 1) = 3 \cdot 2^n \le 4 \cdot 2^n = 2^{n+2}$.
   - Minoration : $w_{n+2} \ge \left(\tfrac32\right)^{n} + \left(\tfrac32\right)^{n-1} = \left(\tfrac32\right)^{n-1}\left(\tfrac32 + 1\right) = \tfrac52\left(\tfrac32\right)^{n-1} \ge \tfrac94\left(\tfrac32\right)^{n-1} = \left(\tfrac32\right)^{n+1}$.
   - Donc $P(n+2)$ est vraie.
4. **Conclusion** : par récurrence double, l'encadrement est vrai pour tout $n$.

> [!tip] À retenir
> Récurrence double = **deux** initialisations + hérédité qui utilise **deux** hypothèses. Pour les puissances, factorise par la plus petite : $2^{n+1} + 2^n = 2^n(2 + 1) = 3 \cdot 2^n$.

> [!warning] Pièges
> - Ne vérifier que $P(0)$ : l'hérédité part de $P(0)$ **et** $P(1)$, il faut les deux.
> - Se tromper de puissance : $2 \cdot 2^n = 2^{n+1}$, pas $4^n$ ni $2^{2n}$.
> - Une puissance négative n'est pas négative : $2^{-1} = \tfrac12$.

## 6. Encadrement, logarithme et théorème des gendarmes

**Théorème des gendarmes** : si $a_n \le b_n \le c_n$ pour tout $n$ et si $a_n$ et $c_n$ ont **la même limite** $L$, alors $b_n \to L$.

**Passer au logarithme** : $\ln$ est croissante sur $]0, +\infty[$, donc on peut l'appliquer à un encadrement de nombres **strictement positifs** sans changer le sens des inégalités. Et $\ln(a^n) = n \ln a$.

**Exemple résolu** : on sait que $3^{n-1} \le t_n \le 3^n$ pour tout $n \ge 1$. Limite de $\dfrac{\ln t_n}{n}$ ?

1. $t_n \ge 3^{n-1} > 0$, on peut prendre le $\ln$ : $(n-1)\ln 3 \le \ln t_n \le n \ln 3$.
2. On divise par $n > 0$ : $\dfrac{n-1}{n}\ln 3 \le \dfrac{\ln t_n}{n} \le \ln 3$.
3. $\dfrac{n-1}{n} = 1 - \dfrac1n \to 1$, donc la borne de gauche tend vers $\ln 3$ ; la borne de droite vaut $\ln 3$.
4. Gendarmes : $\dfrac{\ln t_n}{n} \to \ln 3$. On dit que $t_n$ croît « comme $3^n$ ».

Contre-exemple utile : pour Fibonacci (§5), l'encadrement $\left(\tfrac32\right)^{n-1} \le w_n \le 2^n$ donne $\ln\tfrac32$ à gauche et $\ln 2$ à droite : les gendarmes n'ont **pas** la même limite, on ne peut rien conclure de plus précis qu'un encadrement.

> [!tip] À retenir
> Encadrement → $\ln$ (si tout est $> 0$) → diviser par $n$ → les deux bornes ont la même limite → gendarmes.

> [!warning] Pièges
> - Prendre le $\ln$ d'un nombre qui peut être nul ou négatif : justifie d'abord $t_n > 0$.
> - Conclure avec deux bornes de limites différentes.
> - $\ln(3^{n-1}) = (n-1)\ln 3$, pas $n \ln 3 - 1$.

## 7. Suites arithmético-géométriques : $x_{n+1} = a\,x_n + b$

Ce n'est ni arithmétique (pas seulement $+b$) ni géométrique (pas seulement $\times a$). L'astuce : **décaler** la suite d'une constante $c$ bien choisie pour la rendre géométrique.

1. On cherche le point fixe $c = a c + b$, donc $c = \dfrac{b}{1 - a}$ (si $a \ne 1$).
2. On pose $y_n = x_n - c$. Alors $y_{n+1} = a\,x_n + b - c = a\,x_n - a c = a\,y_n$ : $(y_n)$ est **géométrique** de raison $a$.
3. Donc $y_n = y_0\,a^n$ et $x_n = y_n + c$.

**Exemple résolu** : $x_0 = 0$ et $x_{n+1} = 3x_n + 2$.

1. Point fixe : $c = 3c + 2$ donne $c = -1$. On pose donc $y_n = x_n - (-1) = x_n + 1$.
2. $y_{n+1} = x_{n+1} + 1 = 3x_n + 2 + 1 = 3x_n + 3 = 3(x_n + 1) = 3y_n$ : géométrique de raison 3.
3. $y_0 = x_0 + 1 = 1$, donc $y_n = 3^n$ et $x_n = 3^n - 1$.
4. Vérification : $x_1 = 3 \times 0 + 2 = 2 = 3^1 - 1$ ✓ ; $x_2 = 3 \times 2 + 2 = 8 = 3^2 - 1$ ✓.

> [!tip] À retenir
> $x_{n+1} = a x_n + b$ : cherche $c$ avec $c = ac + b$, pose $y_n = x_n - c$, montre $y_{n+1} = a y_n$, puis reviens à $x_n$. **Vérifie toujours** sur les deux premiers termes.

> [!warning] Pièges
> - Si la suite commence à $n = 1$, la formule est $y_n = y_1\,a^{n-1}$ (on part du premier terme connu).
> - Oublier de revenir à $x_n$ à la fin ($y_n$ n'est qu'un outil).

## 8. Compter des coups : le raisonnement des tours de Hanoï

Le principe des tours de Hanoï : une tour de disques de tailles décroissantes, trois piquets, on déplace un disque à la fois, jamais un grand sur un petit. Pour compter le **nombre minimal** de déplacements, on raisonne sur le **plus grand disque** : il ne peut bouger que si **tous les autres** sont rangés ailleurs, sur un seul piquet. On obtient une relation entre le coût pour $n$ disques et le coût pour $n-1$ disques.

**Exemple résolu** (variante « piquets voisins ») : les piquets sont alignés A, B, C et on ne peut déplacer un disque **qu'entre deux piquets voisins** (A↔B ou B↔C, jamais A↔C directement). On veut aller de A à C. Soit $t(n)$ le nombre minimal de coups.

1. $t(1) = 2$ : A → B → C.
2. Avec $n$ disques, le grand disque doit aller de A à B puis de B à C. Avant qu'il passe en B, les $n - 1$ petits doivent être en C (ni en A ni en B) ; avant qu'il passe en C, ils doivent être en A. D'où :
   - $n-1$ petits de A vers C : $t(n-1)$ coups ;
   - grand disque A → B : 1 coup ;
   - $n-1$ petits de C vers A : $t(n-1)$ coups ;
   - grand disque B → C : 1 coup ;
   - $n-1$ petits de A vers C : $t(n-1)$ coups.
3. Donc $t(n) = 3\,t(n-1) + 2$ : arithmético-géométrique (§7). Point fixe $c = 3c + 2$, $c = -1$ : on pose $s(n) = t(n) + 1$, alors $s(n) = 3\,s(n-1)$ et $s(1) = 3$, donc $s(n) = 3^n$ et $t(n) = 3^n - 1$.
4. Vérification : $t(1) = 3 - 1 = 2$ ✓, $t(2) = 3 \times 2 + 2 = 8 = 9 - 1$ ✓.

La version classique (déplacements libres entre les trois piquets) se traite **exactement** de la même façon : c'est l'exercice 13.

> [!tip] À retenir
> Pour un problème récursif : « que faut-il faire **avant** et **après** que le plus gros élément bouge ? » donne la relation de récurrence. Le « on ne peut pas faire mieux » se justifie en disant que ces étapes sont **obligatoires**.

## 9. Ordres de grandeur : $2^{10} \approx 10^3$

$2^{10} = 1024$, très proche de $1000 = 10^3$. Donc $2^{10k} \approx 10^{3k}$ : on transforme vite une puissance de 2 en puissance de 10.

| Puissance de 2 | Valeur approchée |
|---|---|
| $2^{10}$ | $10^3$ (mille) |
| $2^{20}$ | $10^6$ (million) |
| $2^{30}$ | $10^9$ (milliard) |
| $2^{40}$ | $10^{12}$ |

Autres repères : **1 an** $\approx 3 \times 10^7$ secondes ($365 \times 24 \times 3600 \approx 3{,}15 \times 10^7$), l'âge de l'Univers $\approx 1{,}4 \times 10^{10}$ ans.

**Exemple résolu** : un ordinateur fait $10^6$ opérations par seconde ; combien de temps pour $2^{50}$ opérations ?

1. $2^{50} = (2^{10})^5 \approx (10^3)^5 = 10^{15}$ opérations.
2. Temps : $\dfrac{10^{15}}{10^6} = 10^9$ secondes.
3. En années : $\dfrac{10^9}{3 \times 10^7} = \dfrac{100}{3} \approx 33$ ans.

S'il reste un petit exposant, on le sépare : $2^{43} = 2^3 \times (2^{10})^4 \approx 8 \times 10^{12}$.

> [!tip] À retenir
> Écris l'exposant comme $10k + r$, puis $2^{10k + r} = 2^r \times (2^{10})^k \approx 2^r \times 10^{3k}$. Pour convertir des secondes en années, divise par $3 \times 10^7$.

> [!warning] Pièges
> - $(10^3)^5 = 10^{15}$ (on **multiplie** les exposants), pas $10^8$.
> - $\dfrac{10^{15}}{3 \times 10^7} = \dfrac{1}{3} \times 10^{8}$ : on **soustrait** les exposants.

## 10. Exponentiation rapide et nombre de multiplications

Méthode naïve : $a^n = a \times a \times \dots \times a$ demande $n - 1$ multiplications. L'**exponentiation rapide** réutilise les carrés :

$$a^n = \left(a^{n/2}\right)^2 \text{ si } n \text{ est pair}, \qquad a^n = a \cdot \left(a^{\lfloor n/2 \rfloor}\right)^2 \text{ si } n \text{ est impair}, \qquad a^1 = a.$$

$\lfloor x \rfloor$ est la **partie entière** de $x$ (le plus grand entier $\le x$) : $\lfloor 25/2 \rfloor = \lfloor 12{,}5 \rfloor = 12$.

**Exemple résolu** : calculer $a^{25}$ et compter les multiplications.

On descend d'abord ($25 \to 12 \to 6 \to 3 \to 1$), puis on remonte :

| Étape | Calcul | Multiplications |
|---|---|---|
| $a^3$ | $a \cdot (a^1)^2$ : un carré + un « fois $a$ » ($3$ impair) | 2 |
| $a^6$ | $(a^3)^2$ ($6$ pair) | 1 |
| $a^{12}$ | $(a^6)^2$ ($12$ pair) | 1 |
| $a^{25}$ | $a \cdot (a^{12})^2$ ($25$ impair) | 2 |
| **Total** | | **6** (contre $24$ en naïf) |

**Le nombre de multiplications** $m(n)$ : pour $n \ge 2$, on calcule $a^{\lfloor n/2 \rfloor}$ ($m(\lfloor n/2 \rfloor)$ multiplications), on l'élève au carré (1), et on multiplie par $a$ si $n$ est impair (0 ou 1). Donc $m(n) \le m(\lfloor n/2 \rfloor) + 2$, et $m(1) = 0$.

**Logarithme en base 2** : $\log_2 n = \dfrac{\ln n}{\ln 2}$, et $\lfloor \log_2 n \rfloor = k$ veut dire exactement $2^k \le n < 2^{k+1}$ (on cherche la plus grande puissance de 2 qui ne dépasse pas $n$).

**Exemple** : $n = 1000$. $2^9 = 512 \le 1000 < 1024 = 2^{10}$, donc $\lfloor \log_2 1000 \rfloor = 9$.

**Encadrer $\lfloor n/2 \rfloor$** : si $2^k \le n < 2^{k+1}$, on divise par 2 : $2^{k-1} \le \dfrac n2 < 2^k$. Comme $2^{k-1}$ est un **entier** $\le \dfrac n2$, il est aussi $\le \lfloor n/2 \rfloor$ (la partie entière est le plus grand entier $\le \frac n2$) ; et $\lfloor n/2 \rfloor \le \dfrac n2 < 2^k$. Exemple avec $k = 3$ : pour $8 \le n < 16$, $\lfloor n/2 \rfloor$ va de 4 à 7, donc reste dans $[2^2, 2^3[$.

**Récurrence sur $k$ (la taille du bloc)** : on prouve $P(k)$ : « pour tout $n$ avec $2^k \le n < 2^{k+1}$, $m(n) \le 2k$ ». Le bloc $k = 0$ ne contient que $n = 1$. Pour passer du bloc $k$ au bloc $k+1$, on utilise que $\lfloor n/2 \rfloor$ tombe dans le bloc $k$, puis $m(n) \le m(\lfloor n/2 \rfloor) + 2$. Chaque division par 2 coûte au plus 2 multiplications, et on divise par 2 environ $\log_2 n$ fois : $m(n) \le 2\lfloor \log_2 n \rfloor$.

Pour $n = 1000$ : au plus $2 \times 9 = 18$ multiplications au lieu de $999$.

> [!tip] À retenir
> Exponentiation rapide : $m(n) \le 2\lfloor \log_2 n \rfloor$, contre $n - 1$ en naïf. Pour $\lfloor \log_2 n \rfloor$, encadre $n$ entre deux puissances de 2 consécutives. (Le nombre **exact** vaut (nombre de chiffres de $n$ en binaire $- 1$) + (nombre de 1 en binaire $- 1$).)

> [!warning] Pièges
> - Compter 1 seule multiplication pour un exposant **impair** : il y a le carré **et** le « fois $a$ ».
> - Méthode naïve pour $a^n$ : $n - 1$ multiplications, pas $n$.
> - $\lfloor \log_2 n \rfloor$ est un **entier** : on ne garde pas la virgule.

## 11. Polynomial contre exponentiel

Un algorithme est **polynomial** s'il fait de l'ordre de $n^p$ opérations ($p$ fixe), **exponentiel** s'il en fait de l'ordre de $b^n$ ($b > 1$).

**Croissances comparées** : pour tout $p > 0$ et tout $b > 1$, $\displaystyle\lim_{n \to +\infty} \frac{n^p}{b^n} = 0$. On l'écrit $b^n = e^{n \ln b}$ : « l'exponentielle l'emporte sur toute puissance ». Un exponentiel finit **toujours** par être plus lent qu'un polynomial, même de degré élevé, mais pour de petites tailles ce peut être l'inverse.

**Comparer $2^n$ et $n^p$ en passant au logarithme** : comme $\ln$ est croissante et que tout est positif,

$$2^n > n^p \iff n \ln 2 > p \ln n \iff \frac{n}{\ln n} > \frac{p}{\ln 2} \quad (\text{pour } n \ge 2, \text{ car alors } \ln n > 0).$$

**Exemple résolu** : à partir de quand $2^n > n^5$ ?

1. Seuil : $\dfrac{5}{\ln 2} \approx 7{,}21$.
2. La fonction $g(x) = \dfrac{x}{\ln x}$ a pour dérivée $g'(x) = \dfrac{\ln x - 1}{(\ln x)^2}$, positive pour $x \ge e$ : $g$ est **croissante** sur $[3, +\infty[$.
3. Tableau de valeurs :

| $n$ | 20 | 21 | 22 | 23 | 24 |
|---|---|---|---|---|---|
| $n / \ln n$ | 6,68 | 6,90 | 7,12 | 7,34 | 7,55 |

4. On passe au-dessus de $7{,}21$ entre $n = 22$ et $n = 23$. Par croissance, $\dfrac{n}{\ln n} > 7{,}21$ pour tout $n \ge 23$ : $2^n > n^5$ dès $n = 23$. Vérification : $2^{23} = 8\,388\,608 > 23^5 = 6\,436\,343$, alors que $2^{22} = 4\,194\,304 < 22^5 = 5\,153\,632$.

> [!tip] À retenir
> Pour comparer $b^n$ et $n^p$ : prends le $\ln$ des deux côtés, isole $\dfrac{n}{\ln n}$, calcule le seuil $\dfrac{p}{\ln b}$, et lis le tableau. La **croissance** de $n / \ln n$ permet de conclure pour **tous** les $n$ suivants.

> [!warning] Pièges
> - Diviser par $\ln n$ sans dire que $\ln n > 0$ (vrai seulement pour $n \ge 2$).
> - Croire que $n^{10}$ est « plus gros » que $2^n$ parce que c'est vrai pour $n = 10$ : la limite dit le contraire.
> - Répondre la dernière valeur **sous** le seuil au lieu de la première **au-dessus**.

## 12. Fiche méthode : ce qu'il faut savoir faire à l'examen

| On te demande… | Méthode |
|---|---|
| Calculer $u_1, u_2, u_3$ « sous forme de fractions » | Remplacer un terme à la fois, retourner les fractions, simplifier. Pas d'arrondi. |
| « Montrer par récurrence que… » | Poser $P(n)$, initialisation, hérédité (dire où sert l'hypothèse), conclusion. |
| Récurrence double | **Deux** initialisations $P(0)$, $P(1)$ ; hérédité « $P(n)$ et $P(n+1)$ ⟹ $P(n+2)$ ». |
| Vérifier $x^2 = \dots$ avec une racine | Développer $(a + b\sqrt c)^2$ sans oublier $2ab$, comparer les deux côtés. |
| Montrer que $u_n \to \ell$ | $u_{n+1} - \ell$ en fonction de $u_n - \ell$, majorer par $q\,\lvert u_n - \ell \rvert$ avec $q < 1$, récurrence, $q^n \to 0$. |
| Limite de $\dfrac{\ln u_n}{n}$ | Encadrement, $\ln$ (tout $> 0$), diviser par $n$, gendarmes. |
| $h(n) = a\,h(n-1) + b$ | Point fixe $c$, poser $k(n) = h(n) - c$, géométrique, revenir à $h(n)$, vérifier. |
| Temps pour $2^{N}$ opérations | $2^{10} \approx 10^3$, puis diviser par $3 \times 10^7$ pour avoir des années. |
| Exponentiation rapide | Descendre en divisant par 2, remonter : 1 multiplication si pair, 2 si impair. |
| $\lfloor \log_2 n \rfloor$ | Encadrer $n$ entre $2^k$ et $2^{k+1}$. |
| Polynomial contre exponentiel | Croissances comparées pour la limite ; $\ln$ et $\dfrac{n}{\ln n}$ pour le seuil exact. |

> [!tip] À retenir
> À l'examen, une récurrence mal rédigée perd des points même si l'idée est bonne : écris les mots « Initialisation », « Hérédité », « Conclusion », et donne toujours une **phrase de conclusion** à chaque question.
