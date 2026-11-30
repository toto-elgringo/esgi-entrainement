# Sigmoïde et révision approfondie

La séance 6 commence par un contrôle flash de 20 minutes, puis revient sur les points les plus denses des séances 3 et 5 : une fonction nouvelle et très utilisée en IA, la **sigmoïde** ; une deuxième **étude de fonction** guidée ; un exemple chiffré de **reste de Taylor** ; et la **factorisation complète** d'un polynôme de degré 3 par division euclidienne. Rien de nouveau dans les méthodes : on les applique sur de nouveaux exemples.

## 1. La fonction sigmoïde

$$\sigma(x) = \frac{1}{1 + e^{-x}}$$

On lit « sigma de $x$ ». Elle prend n'importe quel nombre réel $x$ (un « score ») et renvoie un nombre **strictement entre $0$ et $1$**.

![Courbe en S de la sigmoïde : presque nulle à gauche, elle monte en passant par le milieu de l'axe vertical, puis se rapproche d'un plafond à droite](images/courbe-sigmoide.webp "La sigmoïde : une courbe en S coincée entre 0 et 1")

| Ce qu'il faut savoir | Pourquoi |
|---|---|
| $\sigma(0) = 0{,}5$ | $e^{0} = 1$, donc $\sigma(0) = \frac{1}{1 + 1} = \frac12$ |
| $\sigma(x) \to 1$ quand $x \to +\infty$ | $e^{-x} \to 0$, donc le dénominateur tend vers $1$ |
| $\sigma(x) \to 0$ quand $x \to -\infty$ | $e^{-x} \to +\infty$, donc le dénominateur devient énorme |
| $0 < \sigma(x) < 1$ toujours | le dénominateur $1 + e^{-x}$ est toujours plus grand que $1$ |

**Exemple résolu :** calculer $\sigma(2)$ et $\sigma(-2)$.

1. $\sigma(2) = \dfrac{1}{1 + e^{-2}}$. On peut s'arrêter là (valeur exacte), ou utiliser $e^{-2} \approx 0{,}135$ : $\sigma(2) \approx \dfrac{1}{1{,}135} \approx 0{,}881$.
2. $\sigma(-2) = \dfrac{1}{1 + e^{-(-2)}} = \dfrac{1}{1 + e^{2}}$. Attention au double signe moins : $-(-2) = +2$. Avec $e^2 \approx 7{,}389$ : $\sigma(-2) \approx \dfrac{1}{8{,}389} \approx 0{,}119$.
3. Remarque : $0{,}881 + 0{,}119 = 1$. Ce n'est pas un hasard (voir la symétrie juste après).

> [!info] Vu en IABD
> La sigmoïde transforme un score réel quelconque en une **probabilité** entre $0$ et $1$ : c'est le cœur de la **régression logistique** et l'une des premières **fonctions d'activation** des réseaux de neurones. C'est elle qui produit le $\hat p$ de la log-loss (séance 3).

**À retenir :** $\sigma(x) = \frac{1}{1 + e^{-x}}$ vaut $0{,}5$ en $0$, tend vers $1$ à droite et vers $0$ à gauche, sans jamais les atteindre.

### La symétrie $\sigma(-x) = 1 - \sigma(x)$

On part de $1 - \sigma(x)$ et on transforme pas à pas.

1. On met au même dénominateur : $1 - \dfrac{1}{1 + e^{-x}} = \dfrac{1 + e^{-x}}{1 + e^{-x}} - \dfrac{1}{1 + e^{-x}} = \dfrac{e^{-x}}{1 + e^{-x}}$.
2. On multiplie en haut **et** en bas par $e^{x}$ (ça ne change pas la fraction) : en haut $e^{-x} \times e^{x} = e^{0} = 1$ ; en bas $(1 + e^{-x}) \times e^{x} = e^{x} + 1$.
3. On obtient $\dfrac{1}{e^{x} + 1} = \dfrac{1}{1 + e^{-(-x)}} = \sigma(-x)$.

Traduction : la probabilité donnée au score $-x$ est le **complément** de celle donnée au score $x$. Si $\sigma(3) \approx 0{,}953$, alors $\sigma(-3) \approx 1 - 0{,}953 = 0{,}047$, sans rien recalculer.

**À retenir :** $\sigma(-x) = 1 - \sigma(x)$ : on calcule un seul côté, l'autre s'en déduit.

## 2. La dérivée de la sigmoïde

> [!tip] Propriété (admise)
> $$\sigma'(x) = \sigma(x)\,\big(1 - \sigma(x)\big)$$

La dérivée se calcule **avec $\sigma$ elle-même** : pas besoin de recalculer $e^{-x}$ à part.

**Exemple résolu :** $\sigma'(0)$, $\sigma'(2)$ et $\sigma'(-2)$.

| $x$ | $\sigma(x)$ | $1 - \sigma(x)$ | $\sigma'(x) = \sigma(x)(1 - \sigma(x))$ |
|---|---|---|---|
| $0$ | $0{,}5$ | $0{,}5$ | $0{,}25$ |
| $2$ | $0{,}881$ | $0{,}119$ | $0{,}881 \times 0{,}119 \approx 0{,}105$ |
| $-2$ | $0{,}119$ | $0{,}881$ | $0{,}119 \times 0{,}881 \approx 0{,}105$ |

- $\sigma'(2) = \sigma'(-2)$ : les deux facteurs sont les mêmes, simplement échangés (symétrie).
- La dérivée est **maximale en $x = 0$** : un produit $p(1 - p)$ de deux nombres dont la somme vaut $1$ est le plus grand quand les deux valent $0{,}5$. C'est là que la sigmoïde « bascule » le plus vite de $0$ vers $1$.

Erreur fréquente : écrire $\sigma'(0) = 0{,}5$ (on a recopié $\sigma(0)$ au lieu de faire le produit).

> [!info] Vu en IABD
> Cette dérivée très simple rend le calcul du **gradient** (nécessaire pour entraîner un réseau de neurones) rapide : on a déjà $\sigma(x)$, il suffit d'une multiplication.

**À retenir :** $\sigma' = \sigma(1 - \sigma)$ ; maximum $0{,}25$ en $x = 0$ ; quand $\sigma(x)$ est proche de $0$ ou de $1$, la dérivée est presque nulle.

## 3. Lire une sortie de sigmoïde

Un modèle de classification binaire donne $\hat p = \sigma(\text{score})$, la probabilité que l'exemple soit de la classe $1$.

| Sortie $\hat p$ | Ce que « pense » le modèle |
|---|---|
| proche de $1$ (ex. $0{,}98$) | très sûr que c'est la classe $1$ |
| proche de $0{,}5$ (ex. $0{,}55$) | il hésite : incertitude maximale |
| proche de $0$ (ex. $0{,}03$) | très sûr que c'est la classe $0$ |

La **confiance** se mesure à la distance à $0{,}5$ : $0{,}98$ est à $0{,}48$ de $0{,}5$, alors que $0{,}55$ n'en est qu'à $0{,}05$.

**Lien avec la log-loss (séance 3).** La perte vaut $-\big(y \ln \hat p + (1 - y)\ln(1 - \hat p)\big)$. Si la vraie classe est $y = 0$, il ne reste que $-\ln(1 - \hat p)$.

| $\hat p$ | $1 - \hat p$ | Perte $-\ln(1 - \hat p)$ |
|---|---|---|
| $0{,}98$ | $0{,}02$ | $-\ln(0{,}02) \approx 3{,}91$ |
| $0{,}55$ | $0{,}45$ | $-\ln(0{,}45) \approx 0{,}80$ |

Le modèle qui s'est trompé **avec assurance** ($0{,}98$ alors que la réponse était $0$) est presque cinq fois plus pénalisé que celui qui hésitait.

**À retenir :** confiance = distance à $0{,}5$ ; la log-loss punit surtout les erreurs commises avec assurance.

## 4. Étude de fonction guidée : $g(x) = x\,e^{-x}$

C'est **exactement la même démarche** que pour $\frac{\ln x}{x}$ en séance 3 : dérivée, signe, tableau de variations, limites.

**Étape 1 : la dérivée.** Règle du produit $(uv)' = u'v + uv'$ avec $u = x$ ($u' = 1$) et $v = e^{-x}$ ($v' = -e^{-x}$) :

$$g'(x) = 1 \times e^{-x} + x \times (-e^{-x}) = (1 - x)\,e^{-x}$$

Erreur fréquente : oublier le signe moins de $(e^{-x})' = -e^{-x}$ (la dérivée de $e^{u}$ est $u'e^{u}$, ici $u' = -1$).

**Étape 2 : le signe.** $e^{-x} > 0$ pour tout $x$ (une exponentielle est toujours positive). Le signe de $g'(x)$ est donc celui de $1 - x$ : positif si $x < 1$, nul en $x = 1$, négatif si $x > 1$.

**Étape 3 : le tableau de variations.**

![Tableau de variations de g : sur la ligne de g prime, plus avant 1, zéro en 1, moins après ; sur la ligne de g, une flèche qui monte jusqu'à 1 sur e puis une flèche qui descend](images/tableau-variations-x-exp-moins-x.webp "Tableau de variations de g(x) = x e^(−x) : maximum 1/e en x = 1")

$g$ croît puis décroît : **maximum en $x = 1$**, de valeur $g(1) = 1 \times e^{-1} = \frac{1}{e} \approx 0{,}368$.

**Étape 4 : les limites.**

- En $-\infty$ : $x \to -\infty$ et $e^{-x} \to +\infty$. Un nombre très négatif fois un nombre très grand positif : $g(x) \to -\infty$.
- En $+\infty$ : $x \to +\infty$ mais $e^{-x} = \frac{1}{e^{x}} \to 0$. C'est une forme « $\infty \times 0$ » : on la tranche avec les **croissances comparées** ($x \ll e^{x}$) : $g(x) = \frac{x}{e^{x}} \to 0$. L'exponentielle « écrase » $x$.

**À retenir :** dérivée → signe (l'exponentielle est toujours positive, seul l'autre facteur compte) → tableau → limites (croissances comparées pour les formes « $\infty \times 0$ »).

## 5. Le reste de Taylor sur un exemple chiffré

Rappel (séance 5) : près de $0$, $e^{x} \approx 1 + x + \frac{x^2}{2}$. Le **reste** $R_2(x)$ est l'erreur commise en coupant là.

> [!tip] Ordre de grandeur du reste (admis)
> Le reste à l'ordre 2 a l'ordre de grandeur du **terme suivant** du DL. Pour $e^{x}$, toutes les dérivées valent $e^{x} \approx 1$ près de $0$, donc $R_2(x) \approx \dfrac{x^3}{6}$.

**Exemple résolu : approcher $e^{0{,}1}$.**

1. Approximation : $1 + 0{,}1 + \dfrac{0{,}1^2}{2} = 1 + 0{,}1 + \dfrac{0{,}01}{2} = 1 + 0{,}1 + 0{,}005 = 1{,}105$.
2. Ordre de grandeur de l'erreur : $\dfrac{0{,}1^3}{6} = \dfrac{0{,}001}{6} \approx 0{,}000167$.
3. Vérification : la valeur exacte est $e^{0{,}1} \approx 1{,}105171$. L'écart réel vaut $1{,}105171 - 1{,}105 = 0{,}000171$, **le même ordre de grandeur** que $0{,}000167$ : la prédiction du reste est juste.

**Même méthode avec le cosinus.** On admet $\cos(x) \approx 1 - \dfrac{x^2}{2}$ près de $0$, avec un reste de l'ordre de $\dfrac{x^4}{24}$. Il suffit de remplacer $x$ par la valeur voulue dans l'approximation, puis dans le reste.

Erreurs fréquentes : oublier de diviser par $2$ (ou par $6$, $24$…) ; calculer $0{,}1^3$ comme $0{,}3$ (c'est $0{,}1 \times 0{,}1 \times 0{,}1 = 0{,}001$).

**À retenir :** le reste donne un ordre de grandeur **concret** de l'erreur : plus $x$ est proche de $0$, plus il est minuscule.

## 6. Factoriser complètement un polynôme de degré 3

La méthode tient en trois étapes.

1. **Trouver une racine évidente** $x_0$ : on teste des petites valeurs ($0$, $1$, $-1$, $2$, $-2$, $3$, $-3$…) jusqu'à trouver $P(x_0) = 0$.
2. **Diviser** $P$ par $(x - x_0)$ (division euclidienne) : $P(x) = (x - x_0)\,Q(x)$ avec $Q$ de degré $2$.
3. **Factoriser $Q$** avec le discriminant (méthode connue).

**Exemple résolu :** $P(x) = x^3 - 2x^2 - 5x + 6$.

**Étape 1.** $P(1) = 1 - 2 - 5 + 6 = 0$ : $x_0 = 1$ est racine.

**Étape 2.** On pose la division de $x^3 - 2x^2 - 5x + 6$ par $x - 1$, comme une division de nombres :

| On divise | Terme du quotient | On retire | Il reste |
|---|---|---|---|
| $x^3$ par $x$ | $x^2$ | $x^2(x - 1) = x^3 - x^2$ | $-x^2 - 5x + 6$ |
| $-x^2$ par $x$ | $-x$ | $-x(x - 1) = -x^2 + x$ | $-6x + 6$ |
| $-6x$ par $x$ | $-6$ | $-6(x - 1) = -6x + 6$ | $0$ |

Quotient $Q(x) = x^2 - x - 6$, reste $0$ (normal : $1$ est racine). Donc $P(x) = (x - 1)(x^2 - x - 6)$.

On peut aussi **identifier les coefficients** : $(x - 1)(ax^2 + bx + c) = ax^3 + (b - a)x^2 + (c - b)x - c$, et on compare avec $P$ : $a = 1$, $b - 1 = -2$ donc $b = -1$, $-c = 6$ donc $c = -6$.

**Étape 3.** $x^2 - x - 6$ : $\Delta = 1 + 24 = 25$, racines $\dfrac{1 \pm 5}{2}$, soit $3$ et $-2$. Donc $x^2 - x - 6 = (x - 3)(x + 2)$.

**Résultat :** $P(x) = (x - 1)(x - 3)(x + 2)$. Contrôle : $P(3) = 27 - 18 - 15 + 6 = 0$ ✓.

> [!warning] Attention aux signes
> La racine $-2$ donne le facteur $(x + 2)$, pas $(x - 2)$ : un facteur $(x - r)$ s'annule en $x = r$.

### Racine double

Si le quotient $Q$ s'annule **encore** en $x_0$, alors $(x - x_0)$ apparaît deux fois : $x_0$ est une **racine double**.

Exemple : $P(x) = x^3 - 3x + 2$. $P(1) = 1 - 3 + 2 = 0$. Division par $(x - 1)$ : $Q(x) = x^2 + x - 2$, et $Q(1) = 1 + 1 - 2 = 0$ : $1$ est encore racine. $Q(x) = (x - 1)(x + 2)$, donc $P(x) = (x - 1)^2(x + 2)$. L'ensemble des racines est $\{-2, 1\}$ : deux valeurs seulement, mais $1$ compte double (degré $3$ = $3$ racines comptées avec leur multiplicité).

**À retenir :** une racine connue fait baisser le degré ; on recommence jusqu'au degré 2, puis le discriminant finit le travail.

## À retenir

> [!tip] L'essentiel
> - Sigmoïde : $\sigma(x) = \frac{1}{1 + e^{-x}}$, valeurs dans $]0, 1[$, $\sigma(0) = 0{,}5$, $\sigma(-x) = 1 - \sigma(x)$.
> - $\sigma' = \sigma(1 - \sigma)$, maximale en $0$ où elle vaut $0{,}25$.
> - Étude de fonction : dérivée → signe → tableau de variations → limites (croissances comparées).
> - Reste de Taylor : l'ordre de grandeur de l'erreur est le terme suivant du DL ($\frac{x^3}{6}$ pour $e^x$, $\frac{x^4}{24}$ pour $\cos$).
> - Degré 3 : racine évidente → division par $(x - x_0)$ → discriminant du quotient.

> [!warning] Les pièges
> - $\sigma(-2) = \frac{1}{1 + e^{2}}$ : le moins de l'exposant se retourne.
> - $(e^{-x})' = -e^{-x}$ : ne pas perdre le signe.
> - Une racine $r$ donne le facteur $(x - r)$ : la racine $-3$ donne $(x + 3)$.
