# Le recuit simulé

La descente reste coincée dans le premier minimum local. Pour en sortir, il faut accepter **de temps en temps** une solution moins bonne que la solution courante. Le recuit simulé organise ces « remontées » avec une **température** qui baisse peu à peu.

## 1. L'idée venue de la métallurgie

| En métallurgie | En optimisation |
|---|---|
| **Recuit** : chauffer un métal puis le refroidir **lentement** ; les atomes se rangent en un cristal régulier, de basse énergie | refroidir lentement laisse la recherche s'échapper des minima locaux avant de se figer |
| **Trempe** : refroidir brutalement ; le métal se fige avec des défauts | refroidir trop vite = rester bloqué dans un minimum local |
| **Énergie** | **coût** (erreur) de la solution |
| **Température** | paramètre qui règle l'acceptation des dégradations |

Méthode proposée par Kirkpatrick, Gelatt et Vecchi en **1983** (*simulated annealing*).

**Principe** : **explorer d'abord** (accepter beaucoup de dégradations), **optimiser ensuite** (n'accepter presque plus rien). Le cours donne les deux extrêmes de la probabilité $P$ d'accepter un changement qui dégrade : $P = 1$ au départ (on accepte tout) et $P = 0{,}00000001$ à la fin (on n'accepte quasiment plus rien) : la recherche est devenue une simple descente.

> [!example] L'image de la bille
> Imagine une bille dans un paysage de vallées : l'altitude, c'est l'erreur. La descente fait seulement rouler la bille vers le bas, elle reste dans la première cuvette. Le recuit **secoue** le paysage : au début très fort (la bille saute par-dessus les collines), puis de moins en moins fort (elle finit par se poser au fond d'une vallée, si possible la plus profonde).

Deux mots à bien distinguer :

- **explorer** : se promener loin dans l'espace des solutions, quitte à passer par des solutions moins bonnes, pour découvrir d'autres vallées ;
- **exploiter** : rester dans la vallée où l'on est et descendre jusqu'à son fond, comme une descente.

**À retenir :** énergie = coût, température = tolérance aux dégradations ; chaud = on explore, froid = on exploite.

## 2. La règle d'acceptation (règle de Metropolis)

Une première idée, $P = e^{-1/T}$, ne convient pas : elle est très sensible au réglage quand $T < 1$, et pour $T$ grand elle accepte presque tout **quelle que soit la taille** de la dégradation. On tient donc compte de l'écart de coût.

![Deux courbes de la probabilité P en fonction de T : à gauche, pour T entre 0 et 1, P monte de 0 à environ 0,37 ; à droite, pour T entre 10 et 100, P reste entre 0,88 et 1](images/acceptation-premiere-idee.webp "La première idée, P = exp(−1/T) : trop sensible quand T est petit, presque toujours 1 quand T est grand")

Sur l'image : à gauche, un tout petit changement de $T$ (de 0,2 à 0,4) fait passer $P$ de presque 0 à 0,1 : le réglage est très délicat. À droite (attention, l'axe vertical commence à 0,85), dès que $T$ dépasse 20, $P$ est collée à 1 : on accepte tout, petites et grosses dégradations confondues.

### Qu'est-ce que ΔE ?

On a une solution courante $s$ et on tire un voisin $s'$ (le cours l'appelle une « permutation » de $s$). **$\Delta E$ (« delta E ») est la variation de l'erreur** quand on passe de $s$ à $s'$ :

$$\Delta E = \text{erreur}(s') - \text{erreur}(s) \qquad \text{(nouveau moins ancien)}$$

Le $E$ vient de l'**énergie** de la métallurgie : ici, c'est l'erreur (le coût). Exemple : la solution courante a une erreur de 30.

| Voisin | Calcul | $\Delta E$ | Ce que ça veut dire | Décision |
|---|---|---|---|---|
| erreur 26 | $26 - 30$ | $-4$ ($< 0$) | l'erreur **baisse** : le voisin est meilleur | on accepte **toujours** |
| erreur 30 | $30 - 30$ | $0$ | même erreur | on accepte **toujours** |
| erreur 32 | $32 - 30$ | $+2$ ($> 0$) | l'erreur **monte** : le voisin est pire | on accepte **parfois**, avec une probabilité |

C'est tout le recuit en une phrase : **si c'est mieux, je prends ; si c'est pire, je peux quand même le prendre parfois, pour ne pas rester bloqué.**

### La formule de Metropolis

La probabilité d'accepter le voisin vaut :

$$P(\text{accepter } s') = e^{-\Delta E / T}$$

Le cours l'écrit aussi avec les erreurs de deux instants successifs : $P = \exp\left(\dfrac{\text{erreur}(t-1) - \text{erreur}(t)}{T}\right)$, où $t - 1$ est l'état d'avant (la courante) et $t$ l'état proposé (le voisin). C'est la même chose : $\text{erreur}(t-1) - \text{erreur}(t) = -\Delta E$ (ancien moins nouveau, donc le signe moins est déjà « dedans »).

On tire $r$ au hasard dans $[0, 1[$ et on **accepte** si $r < P$.

- Voisin **meilleur** : $\Delta E \le 0$, donc $-\Delta E / T \ge 0$ et $P \ge 1$ : comme $r < 1$, il est **toujours accepté** (pas besoin de tirage, c'est exactement la descente).
- Voisin **moins bon** ($\Delta E > 0$) : $P$ est entre 0 et 1. Il est accepté d'autant moins souvent que la dégradation est **grosse** ($\Delta E$ grand) et qu'il fait **froid** ($T$ petit).

> [!info] Rappel : l'exponentielle
> $e \approx 2{,}718$, et $e^x$ se calcule à la calculatrice (touche `exp`). Trois repères : $e^0 = 1$ ; si $x < 0$, $e^x$ est entre 0 et 1 (plus $x$ est négatif, plus c'est proche de 0) ; si $x > 0$, $e^x > 1$. Le logarithme $\ln$ fait l'inverse : $\ln(e^x) = x$, et $\ln P < 0$ dès que $P < 1$.

Pourquoi « tirer $r$ et accepter si $r < P$ » donne bien la probabilité $P$ : $r$ est tiré au hasard, de façon uniforme, entre 0 et 1. La chance qu'il tombe sous 0,3 est 30 %, sous 0,8 c'est 80 %, et ainsi de suite.

**Exemple résolu : calculer une probabilité d'acceptation.** Un voisin dégrade l'erreur de $\Delta E = 6$.

| Température | Rapport $\Delta E / T$ | $P = e^{-\Delta E/T}$ | Lecture |
|---|---|---|---|
| $T = 20$ | $6 / 20 = 0{,}3$ | $e^{-0{,}3} \approx 0{,}741$ | passe environ 3 fois sur 4 |
| $T = 6$ | $6 / 6 = 1$ | $e^{-1} \approx 0{,}368$ | passe environ 1 fois sur 3 |
| $T = 2$ | $6 / 2 = 3$ | $e^{-3} \approx 0{,}050$ | passe 1 fois sur 20 |

Méthode : (1) calculer $\Delta E$ ; (2) diviser par $T$ ; (3) mettre un signe moins et prendre l'exponentielle.

Erreurs fréquentes : donner le rapport (0,3) au lieu de la probabilité ; oublier de diviser par $T$ (calculer $e^{-6}$) ; inverser le rapport ($T / \Delta E$).

**À retenir :** $P = e^{-\Delta E/T}$ ne dépend que du rapport $\Delta E / T$ ; quand $\Delta E = T$, $P = e^{-1} \approx 0{,}368$.

**Exemple résolu : accepter ou refuser ?** Solution courante d'erreur 30, température $T = 10$.

1. **Voisin d'erreur 32, tirage $r = 0{,}70$.** $\Delta E = 32 - 30 = 2 > 0$ : dégradation. $P = e^{-2/10} = e^{-0{,}2} \approx 0{,}819$. Est-ce que $0{,}70 < 0{,}819$ ? Oui : **accepté**.
2. **Même voisin, tirage $r = 0{,}85$.** Même $P \approx 0{,}819$, mais $0{,}85 > 0{,}819$ : **refusé**. Le même voisin peut être gardé ou non : seul le hasard du tirage a changé.
3. **Voisin d'erreur 28, tirage $r = 0{,}99$.** $\Delta E = 28 - 30 = -2 \le 0$ : amélioration. $P = e^{2/10} = e^{0{,}2} \approx 1{,}22 > 1$. Tout $r$ de $[0, 1[$ est sous 1,22 : **accepté**, quel que soit le tirage.

Erreurs fréquentes : calculer $\Delta E$ à l'envers (courante − voisin) ; comparer à l'erreur de **départ** ou à la meilleure au lieu de la solution **courante** ; croire qu'un grand tirage fait refuser une amélioration.

**À retenir :** amélioration = toujours acceptée ; dégradation = acceptée seulement si $r < e^{-\Delta E/T}$ (inégalité stricte).

| $\Delta E$ \ $T$ | 100 | 50 | 10 | 5 | 1 |
|---|---|---|---|---|---|
| 1 | 99,0 % | 98,0 % | 90,5 % | 81,9 % | 36,8 % |
| 5 | 95,1 % | 90,5 % | 60,7 % | 36,8 % | 0,7 % |
| 10 | 90,5 % | 81,9 % | 36,8 % | 13,5 % | 0,005 % |
| 50 | 60,7 % | 36,8 % | 0,7 % | 0,005 % | ≈ 0 |

> [!tip] Lire le tableau
> Tout dépend du rapport $\dfrac{\Delta E}{T}$. Quand $\Delta E = T$, $P = e^{-1} \approx 36{,}8$ %. À $T = 100$ la recherche **explore** (même une dégradation de 50 passe 6 fois sur 10) ; à $T = 1$ elle **exploite** (une dégradation de 5 passe 7 fois sur 1 000).

![Courbe de la probabilité d'accepter une dégradation de 10 en fonction de la température T, de 1 à 100 : elle part de 0 %, monte vite puis s'aplatit près de 100 % ; un point rouge marque T = 30, P = 71,7 %](images/acceptation-selon-temperature.webp "La règle de Metropolis pour une dégradation de 10 : à T = 30, elle passe 71,7 % du temps")

Sur l'image : on suit le point rouge. Pour la même dégradation $\Delta E = 10$, plus $T$ est grand (vers la droite), plus on accepte : $e^{-10/30} \approx 0{,}717$. Si on fait glisser $T$ vers la gauche (on refroidit), le point descend vers 0 % : la recherche gèle.

Pour trouver la température qui donne exactement $P = e^{-1}$ à une dégradation donnée, il suffit que $\Delta E / T = 1$, donc $T = \Delta E$. Par exemple, une dégradation de 8 passe avec la probabilité $e^{-1}$ quand $T = 8$ (on prend l'**écart** de coût, pas l'erreur du voisin).

### Minimiser ou maximiser : le sens de ΔE s'inverse

Le cours **minimise une erreur**. Mais beaucoup de vidéos, de livres et d'exercices **maximisent un score** $F$ (un profit, une qualité, une fitness). On garde la même définition « nouveau moins ancien » :

$$\Delta E = F(n') - F(n)$$

($n$ = solution courante, $n'$ = voisin). Mais cette fois, un $\Delta E$ **positif est une bonne nouvelle** : le score monte. Les rôles s'inversent :

| | **Minimiser une erreur** (notre cours) | **Maximiser un score** $F$ |
|---|---|---|
| $\Delta E$ | $\text{erreur}(s') - \text{erreur}(s)$ | $F(n') - F(n)$ |
| $\Delta E < 0$ | l'erreur baisse : **amélioration**, on accepte | le score baisse : **dégradation**, probabilité |
| $\Delta E > 0$ | l'erreur monte : **dégradation**, probabilité | le score monte : **amélioration**, on accepte ($n \leftarrow n'$) |
| Probabilité d'une dégradation | $P = e^{-\Delta E / T}$ | $P = e^{\Delta E / T}$ (sans le signe moins) |

Pourquoi le signe moins disparaît en maximisation : une dégradation a alors $\Delta E < 0$, donc $\Delta E / T$ est déjà négatif et $e^{\Delta E / T}$ est bien entre 0 et 1. Dans les deux cas, on met dans l'exponentielle **moins la taille de la dégradation divisée par $T$**.

**Exemple en maximisation.** Score courant $F(n) = 50$, $T = 20$.

1. Voisin de score 60 : $\Delta E = 60 - 50 = +10 > 0$, le score monte : **accepté directement**, sans tirage.
2. Voisin de score 40 : $\Delta E = 40 - 50 = -10 < 0$, le score baisse. $P = e^{-10/20} = e^{-0{,}5} \approx 0{,}607$ : accepté environ 6 fois sur 10 (si le tirage $r < 0{,}607$).

On aurait obtenu exactement le même calcul en minimisant l'erreur $-F$ : une baisse de score de 10 est une hausse d'erreur de 10.

> [!warning] Le piège du signe
> « $\Delta E > 0$ » ne veut **pas** toujours dire « c'est pire ». Avant de calculer, demande-toi : est-ce qu'on **minimise** (une erreur, un coût, une distance) ou est-ce qu'on **maximise** (un score, un profit) ? On ne parle jamais « d'augmenter l'erreur » en maximisation : c'est le **score** qui augmente.

**À retenir :** minimiser : $\Delta E < 0$ = amélioration, dégradation acceptée avec $e^{-\Delta E/T}$ ; maximiser : $\Delta E > 0$ = amélioration, dégradation acceptée avec $e^{\Delta E/T}$.

**Pourquoi la première idée $e^{-1/T}$ ne marche pas :** à $T = 10$, elle donne $e^{-0{,}1} \approx 0{,}905$ pour **toutes** les dégradations, qu'elles valent 1 ou 1 000. Une catastrophe passerait aussi souvent qu'un petit écart. Avec $e^{-\Delta E/T}$, une dégradation de 1 passe à 90 % et une de 50 presque jamais.

**À retenir :** la règle de Metropolis tient compte de la **taille** de la dégradation et de la température.

## 3. Le refroidissement

### À quoi sert-il ?

Refroidir, c'est **faire baisser $T$ petit à petit** pendant la recherche, pour accepter de moins en moins de dégradations. On passe ainsi doucement de l'exploration à l'optimisation. Avec une dégradation $\Delta E = 10$ :

| Température | $P = e^{-10/T}$ | Comportement |
|---|---|---|
| élevée ($T = 100$) | 90,5 % | on accepte facilement les dégradations : **exploration** |
| moyenne ($T = 10$) | 36,8 % | on en accepte certaines |
| faible ($T = 2$) | 0,7 % | on en accepte très rarement |
| proche de 0 ($T = 0{,}5$) | $\approx 0{,}000\,000\,2$ % | on n'en accepte plus : c'est une **descente** (optimisation) |

Le cours propose plusieurs façons de faire baisser $T$ :

- selon le **temps** écoulé (par exemple, $T$ baisse chaque seconde de calcul) ;
- selon le **nombre maximum d'itérations** : décroissance **linéaire** de $T_0$ à 0 sur le budget, $T(k) = T_0\left(1 - \dfrac{k}{k_{\max}}\right)$ ;
- selon une **loi géométrique décroissante** (la plus courante) : $T \leftarrow \alpha \times T$, avec $\alpha$ proche de 1, en pratique $\alpha \in [0{,}95 ; 0{,}999]$.

Un **palier** est une étape à température fixe : on fait une ou plusieurs itérations (tirer un voisin, décider) avec la même $T$, puis on refroidit. Dans les formules, $k$ compte les paliers (ou les itérations si on refroidit à chaque pas).

### La loi géométrique et le coefficient α

$\alpha$ (« alpha ») est le **coefficient de refroidissement** : à chaque palier, on **multiplie** la température par $\alpha$.

$$T_{\text{nouvelle}} = \alpha \times T_{\text{actuelle}} \qquad \text{donc} \qquad T(k) = T_0 \times \alpha^k$$

($T_0$ = température de départ, $k$ = nombre de paliers déjà faits). Pas à pas, avec $T_0 = 100$ et $\alpha = 0{,}9$ :

| Palier $k$ | Calcul | Température |
|---|---|---|
| 0 | départ | 100 |
| 1 | $100 \times 0{,}9$ | 90 |
| 2 | $90 \times 0{,}9$ | 81 |
| 3 | $81 \times 0{,}9$ | 72,9 |
| 4 | $72{,}9 \times 0{,}9$ | 65,61 |
| 5 | $65{,}61 \times 0{,}9$ | 59,05 |

À chaque palier, on perd **10 % de ce qui reste** ($1 - \alpha = 0{,}1$) : la baisse est grosse au début (10 degrés), puis de plus en plus petite (6,6 degrés au 5ᵉ palier). Et $T_0 \times \alpha^k$ donne directement le résultat : $100 \times 0{,}9^5 \approx 59{,}05$.

**Comment choisir α ?** Comparons les trois valeurs du graphique du cours, en partant de $T_0 = 100$ :

| Après $k$ paliers | $\alpha = 0{,}93$ | $\alpha = 0{,}98$ | $\alpha = 0{,}995$ |
|---|---|---|---|
| 10 | 48,4 | 81,7 | 95,1 |
| 20 | 23,4 | 66,8 | 90,5 |
| 50 | 2,7 | 36,4 | 77,8 |
| 100 | 0,1 | 13,3 | 60,6 |
| 200 | ≈ 0 | 1,8 | 36,7 |
| paliers pour diviser $T$ par 2 | ≈ 10 | ≈ 34 | ≈ 138 |

- $\alpha = 0{,}93$ : refroidissement **rapide**. Après 50 paliers, il fait déjà froid : la recherche a peu exploré et risque de rester bloquée dans un minimum local.
- $\alpha = 0{,}98$ : refroidissement **intermédiaire**.
- $\alpha = 0{,}995$ : refroidissement **lent**. On explore longtemps, mais il faut beaucoup plus d'itérations pour finir.

> [!warning] Le sens de α
> Plus $\alpha$ est **proche de 1**, plus le refroidissement est **lent** (on retire un petit pourcentage à chaque fois). Plus $\alpha$ est **petit**, plus c'est **rapide**. Un $\alpha$ trop petit fait geler la recherche trop tôt : c'est la **trempe**, et on retombe sur les défauts de la descente.

**À retenir :** $T \leftarrow \alpha T$, soit $T(k) = T_0 \alpha^k$ ; $\alpha$ proche de 1 (0,95 à 0,999) = lent = on explore plus longtemps mais il faut plus d'itérations ; $\alpha$ trop petit = trempe.

![Température T en fonction des itérations k, de 0 à 200, en partant de 100 : une droite pointillée qui descend jusqu'à 0 (linéaire) et trois courbes géométriques ; avec alpha = 0,995 la température reste vers 37, avec 0,98 elle approche 0 vers 200, avec 0,93 elle tombe presque à 0 dès 50 itérations](images/refroidissement-courbes.webp "Quatre façons de refroidir depuis 100 : plus α est proche de 1, plus la courbe descend lentement")

Sur l'image : la courbe orange ($\alpha = 0{,}93$) s'écrase au sol en 50 itérations, c'est la trempe ; la bleue ($\alpha = 0{,}995$) descend doucement et laisse le temps d'explorer. La droite pointillée est la loi linéaire : elle enlève la même quantité à chaque pas et touche 0 pile à la fin.

Multiplier par $\alpha$, c'est perdre une fraction $1 - \alpha$ de la température à chaque palier : avec $\alpha = 0{,}98$, on perd 2 % de ce qui reste ; avec $\alpha = 0{,}999$, seulement 0,1 %.

**Exemple résolu : la loi géométrique.** $T_0 = 50$, $\alpha = 0{,}9$. Température après 5 paliers ?

1. Chaque palier **multiplie** par 0,9 : après 5 paliers, on a multiplié 5 fois, soit $0{,}9^5$.
2. $0{,}9^5 = 0{,}9 \times 0{,}9 \times 0{,}9 \times 0{,}9 \times 0{,}9 \approx 0{,}590$.
3. $T(5) = 50 \times 0{,}590 \approx 29{,}52$.

Erreurs fréquentes : calculer $50 \times 0{,}9 \times 5$ (on multiplie par le nombre de paliers au lieu d'élever à la puissance) ; retirer 10 % de $T_0$ à chaque fois (ça, c'est une baisse linéaire, qui donnerait 25).

**À retenir :** géométrique = $T_0 \times \alpha^k$, une **puissance**.

**Exemple résolu : linéaire ou géométrique ?** $T_0 = 80$, budget $k_{\max} = 400$ itérations. Loi linéaire $T(k) = 80\left(1 - \dfrac{k}{400}\right)$, loi géométrique $T(k) = 80 \times 0{,}995^k$.

| Itération $k$ | Linéaire | Géométrique |
|---|---|---|
| 100 | $80 \times (1 - 0{,}25) = 60$ | $80 \times 0{,}995^{100} \approx 48{,}46$ |
| 400 | $80 \times (1 - 1) = 0$ | $80 \times 0{,}995^{400} \approx 10{,}77$ |

- La linéaire enlève **la même quantité** à chaque itération ($80 / 400 = 0{,}2$) et atteint exactement 0 à la fin du budget.
- La géométrique enlève **un même pourcentage** : beaucoup au début (quand $T$ est grand), de moins en moins ensuite. Elle est plus froide au début, mais n'atteint **jamais** 0.

Erreur fréquente : donner la baisse (20 après 100 itérations) au lieu de la température restante (60).

**À retenir :** linéaire = même quantité retirée, arrive à 0 ; géométrique = même pourcentage retiré, chute vite au début puis ralentit.

> [!tip] Combien de paliers ?
> Pour descendre de $T_0$ à $T_f$ avec $T(k) = T_0 \alpha^k$ : on cherche le plus petit $k$ tel que $T_0 \alpha^k \le T_f$, soit $k \ge \dfrac{\ln(T_f / T_0)}{\ln \alpha}$.

**Exemple résolu : combien de paliers ?** De $T_0 = 50$ à $T_f = 5$ avec $\alpha = 0{,}9$.

1. On veut $50 \times 0{,}9^k \le 5$, soit $0{,}9^k \le \dfrac{5}{50} = 0{,}1$.
2. On prend le $\ln$ des deux côtés : $k \ln 0{,}9 \le \ln 0{,}1$.
3. $\ln 0{,}9 \approx -0{,}1054$ est **négatif** : diviser par un nombre négatif **retourne** l'inégalité. $k \ge \dfrac{\ln 0{,}1}{\ln 0{,}9} \approx \dfrac{-2{,}303}{-0{,}1054} \approx 21{,}85$.
4. $k$ est un entier : on arrondit **au-dessus**, $k = 22$.
5. Vérification : $50 \times 0{,}9^{21} \approx 5{,}47$ (encore au-dessus de 5) et $50 \times 0{,}9^{22} \approx 4{,}92$ (en dessous).

Erreurs fréquentes : arrondir au plus proche ou tronquer (21 ne suffit pas) ; oublier de retourner l'inégalité ; diviser $T_0$ par $T_f$ au lieu de $T_f$ par $T_0$ (le signe du résultat devient faux).

Avec un $\alpha$ plus proche de 1, $\ln \alpha$ est plus proche de 0, donc la division donne un $k$ **plus grand** : refroidir plus lentement demande plus de paliers.

**À retenir :** $k = \dfrac{\ln(T_f/T_0)}{\ln \alpha}$ arrondi **au-dessus**, puis vérifie avec $k - 1$ et $k$.

> [!info] Théorème de Hajek (1988)
> Avec un refroidissement **logarithmique** $T(k) = \dfrac{c}{\log(k+1)}$ et une constante $c$ **au moins égale à la profondeur de la plus profonde vallée à franchir** (la plus grosse « remontée » d'erreur nécessaire pour sortir d'un minimum local), le recuit converge **en probabilité** vers l'optimum global : plus on le laisse tourner, plus la chance de finir sur le meilleur optimum se rapproche de 100 %. Mais c'est beaucoup trop lent : pour diviser $T$ par 2, il faut **élever au carré** le nombre d'itérations ($k + 1$ devient $(k+1)^2$). En pratique on refroidit géométriquement, bien plus vite, et on renonce à la garantie : on s'arrête sur un très bon optimum local. C'est « le marché du recuit » (et de toutes les métaheuristiques) : la qualité contre le temps, sans preuve.

**Exemple résolu : pourquoi Hajek est trop lent.** On prend $T(k) = \dfrac{c}{\ln(k+1)}$ et on part de $k = 9$, donc $T = \dfrac{c}{\ln 10}$.

1. **Diviser $T$ par 2.** $c$ est fixe, donc il faut **doubler** le dénominateur : $\ln(k'+1) = 2 \ln 10$.
2. Règle du logarithme : $2 \ln 10 = \ln(10^2) = \ln 100$. Donc $k' + 1 = 100$ et $k' = 99$.
3. **Diviser $T$ par 3** : $\ln(k'+1) = 3 \ln 10 = \ln(10^3)$, donc $k' + 1 = 1\,000$ et $k' = 999$.

Pour diviser la température par 2, on est passé de 10 à 100 itérations (on a élevé $k + 1$ au **carré**) ; par 3, au **cube**. En partant de valeurs plus grandes, le nombre d'itérations devient vite astronomique.

Erreurs fréquentes : croire qu'il suffit de doubler $k$ ; oublier le « $+1$ » (et donc le « $-1$ » à la fin).

**À retenir :** avec Hajek, diviser $T$ par $m$ revient à élever $k + 1$ à la puissance $m$ : garantie réelle, mais inutilisable.

## 4. L'algorithme complet

```text
s ← solution initiale ;  T ← T0 ;  meilleure ← s
répéter :
    s' ← un voisin de s (une permutation)
    r  ← nombre au hasard dans [0, 1[
    si r < exp((erreur(s) − erreur(s')) / T) alors s ← s'
    si erreur(s) < erreur(meilleure) alors meilleure ← s
    mettre à jour T              (refroidissement)
jusqu'au critère d'arrêt
retourner meilleure
```

Dans la condition, $\text{erreur}(s) - \text{erreur}(s') = -\Delta E$ : c'est bien la règle $r < e^{-\Delta E/T}$.

> [!warning] Mémoriser la meilleure solution
> Pendant les phases chaudes, la solution courante peut s'éloigner beaucoup. On retourne donc la **meilleure solution rencontrée**, pas la dernière.

Par rapport à la descente, **une seule chose change** : la décision de garder ou non le voisin. L'état, l'erreur et le voisinage (par exemple le 2-opt pour le TSP) restent les mêmes.

**Exemple résolu : dérouler trois pas.** Solution courante d'erreur 30, $T = 4$, meilleure = 30. Après chaque pas, $T$ est divisée par 2 (4, puis 2, puis 1).

| Pas | $T$ | Courante avant | Voisin | $\Delta E$ | $P$ | Tirage $r$ | Décision | Courante après | Meilleure |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 4 | 30 | 34 | $+4$ | $e^{-1} \approx 0{,}368$ | 0,20 | $0{,}20 < 0{,}368$ : accepté | 34 | 30 |
| 2 | 2 | 34 | 27 | $-7$ | $> 1$ | 0,95 | amélioration : accepté | 27 | 27 |
| 3 | 1 | 27 | 29 | $+2$ | $e^{-2} \approx 0{,}135$ | 0,10 | $0{,}10 < 0{,}135$ : accepté | 29 | 27 |

On retourne la **meilleure** solution, d'erreur **27**, et pas la courante (29).

Points à surveiller à chaque ligne : $\Delta E$ se calcule par rapport à la courante **du moment** (au pas 3, $29 - 27$, pas $29 - 30$) ; la température est celle **du pas** ; la meilleure ne change que si la courante passe en dessous.

**À retenir :** à chaque pas, note la courante, $T$, $\Delta E$, $P$, la décision, puis mets à jour la meilleure ; à la fin, retourne la meilleure.

```anim
recuit
```

## 5. Bilan et réglages

| Avantages | Inconvénients |
|---|---|
| très simple : une boucle, un tirage, une exponentielle | une fois $T$ presque nulle, plus aucune échappatoire : retour aux défauts de la descente |
| générique : il suffit d'un voisinage et d'un coût | réglage délicat de $T_0$, de la loi de refroidissement et de l'arrêt |
| efficace sur de grandes instances (TSP de milliers de villes) | |

Conseils :
- choisir $T_0$ pour accepter environ **80 à 100 %** des dégradations au départ. Si une dégradation typique vaut $\Delta E$ et qu'on veut l'accepter avec la probabilité $P_0$ : $T_0 = \dfrac{-\Delta E}{\ln P_0}$ ;
- refroidissement géométrique avec $\alpha \in [0{,}95 ; 0{,}999]$, plusieurs itérations par palier ;
- mémoriser la meilleure solution ; s'arrêter quand tout est gelé.

**Exemple résolu : calibrer $T_0$.** Une dégradation typique vaut $\Delta E = 20$ et on veut l'accepter 90 fois sur 100 au départ ($P_0 = 0{,}9$).

1. On veut $e^{-\Delta E / T_0} = P_0$, soit $e^{-20/T_0} = 0{,}9$.
2. On prend le $\ln$ : $-\dfrac{20}{T_0} = \ln 0{,}9 \approx -0{,}1054$.
3. On isole $T_0$ : $T_0 = \dfrac{-20}{\ln 0{,}9} = \dfrac{-20}{-0{,}1054} \approx 189{,}8$. Les deux signes moins s'annulent, la température est bien positive.

Si on voulait seulement $P_0 = 0{,}5$ : $T_0 = \dfrac{-20}{\ln 0{,}5} \approx \dfrac{20}{0{,}693} \approx 28{,}9$. Plus on veut accepter de dégradations au départ, plus $T_0$ doit être **grande**.

Erreur fréquente : oublier le logarithme et calculer $\dfrac{20}{0{,}9}$.

**À retenir :** $T_0 = \dfrac{-\Delta E}{\ln P_0}$ ; $P_0$ proche de 1 donne une $T_0$ grande.

## À retenir

- Recuit simulé = descente + acceptation **contrôlée** des dégradations.
- $\Delta E$ = nouveau moins ancien. En minimisation, $\Delta E \le 0$ = amélioration ; en maximisation, c'est $\Delta E \ge 0$.
- Accepter si $r < e^{-\Delta E/T}$ (minimisation) ; une amélioration est toujours acceptée.
- $T$ grand : on explore ; $T$ petit : on exploite. Tout dépend de $\Delta E / T$.
- Refroidissement géométrique $T \leftarrow \alpha T$, $T(k) = T_0\alpha^k$ ; $\alpha$ proche de 1 = lent ; trop rapide = trempe.
- Hajek : garantie avec $T(k) = c / \log(k+1)$, mais inutilisable en pratique.
- Retourner la **meilleure** solution rencontrée.
